import {
  alongWith,
  askingAt,
  changeOfTurns,
  endOf,
  followsAfter,
  goalOf,
  isEndHidden,
  keptAt,
  mayMove,
  quietMs,
  roomBelow,
  type ThreadSizes,
  withinReach,
} from "./chat-follow";
import {
  calmPace,
  type Flow,
  flowAt,
  flowOn,
  type Growth,
  grownBy,
  paceFor,
} from "./chat-flow";
import { still } from "./glide";

export type ChatThreadStart = "last-turn" | "end" | "start";

export interface ChatScroll {
  readonly toEnd: () => void;
  // False when there is no such message in the thread.
  readonly toMessage: (id: string) => boolean;
  readonly currentAmong: (ids: readonly string[]) => string | undefined;
  readonly stay: () => void;
  // The agent has begun to work.
  readonly begin: () => void;
  readonly stop: () => void;
}

export interface ChatScrollOptions {
  readonly view: HTMLElement;
  // Holds the items as its children.
  readonly column: HTMLElement;
  // The empty element below the column.
  readonly room: HTMLElement;
  readonly openAt: ChatThreadStart;
  readonly follows: () => boolean;
  readonly onAway: (away: boolean) => void;
}

// How much of the turn before stays in sight above a question.
const peek = 56;
const ownMove = 1.5;
const foundMs = 1600;
const maxDepth = 8;
const pressable = "button, a, summary, label, [role]";
// Opens or closes something, and stays where it is meanwhile. Any other button may be gone after the press.
const opener = "[aria-expanded], summary";
// What a press opens has begun by then, and it is over when nothing has changed its size for the second time.
const pressStartMs = 300;
const pressQuietMs = 150;
const pressMostMs = 1200;
// What the agent begins so soon after a press has been asked for by it.
const askedMs = 5000;
// What grows again within this time grows from frame to frame.
const steadyMs = 60;
const leastLine = 8;
const lookMs = 300;
const layerMs = 800;
// A view on its way comes to rest in this time where the way has become shorter.
const brakeMs = 110;
const roomAbove = 24;

const upwards = new Set(["ArrowUp", "PageUp", "Home"]);

interface Mark {
  readonly element: Element;
  // From the beginning of the content, so it does not change while the view moves.
  readonly place: number;
}

// Moves the view of a conversation. Nothing here goes through React, so a long thread is not rendered while it scrolls.
export function followChat({
  view,
  column,
  room,
  openAt,
  follows,
  onAway,
}: ChatScrollOptions): ChatScroll {
  let following = false;
  let held = false;
  // From the first touch to the end of the glide after it. Until then the reader alone moves the view.
  let moving = false;
  const fingers = new Set<number>();
  let dragged = false;
  let scrolled = false;
  let ended = false;
  let lastMove = 0;
  let lastTop = 0;
  let restTimer = 0;
  // What has changed above the lines being read meanwhile, taken back by a margin until the view may move.
  let pushed = 0;
  // The end this movement has reached. The answer may have grown since, while the view still springs back to there.
  let reached = Infinity;
  let afterwards: (() => void) | undefined;
  let away = false;
  let turn: HTMLElement | undefined;
  let turnIds: readonly string[] = [];
  // Where we put the view last. Any other place is one the reader has chosen.
  let at = 0;
  // What has to stay where it is while heights change around it.
  let mark: Mark | undefined;
  // From a press in the text until what it changes has its size.
  let pressedAt: number | undefined;
  let pressTimer = 0;
  // The reader has opened something at the end. The view goes on with the next thing that comes.
  let waits = false;
  // A message has come since the press.
  let isAnswered = false;
  let kept: number | undefined;
  let lastContent = 0;
  let lastWidth = 0;
  let flow: Flow = flowAt(0);
  let growth: Growth | undefined;
  // How much was added in each of the last frames, one after another.
  let steps: number[] = [];
  let lastStep = 0;
  // How far down the text has come.
  let front = 0;
  let lastWritten: Element | undefined;
  // A browser scrolls by whole pixels only, and a slow view would tremble: the rest is made up by moving the column.
  let seat = 0;
  let fraction = 0;
  // Bars that stay at an edge of the view do not go along with that.
  let staying: readonly HTMLElement[] = [];
  let lastLook = 0;
  let layerTimer = 0;
  // When something other than an opener was pressed last. The reader has not scrolled since.
  let askedAt = -Infinity;
  // The last message that asks for something, and the place in it.
  let asking: { readonly item: Element; readonly place: Element } | undefined;
  let ids = new Set<string>();
  let goal: (() => number) | undefined;
  let arrived: (() => void) | undefined;
  let frame = 0;
  let lastFrame = 0;
  let foundTimer = 0;
  // Where the view came to rest at a message. Near the end it cannot bring every one of them to the top.
  let found: { readonly id: string; readonly at: number } | undefined;

  const items = () => column.querySelectorAll<HTMLElement>("[data-message]");
  const turns = () => [
    ...column.querySelectorAll<HTMLElement>("[data-starts-turn]"),
  ];
  const idsOf = (elements: readonly HTMLElement[]) =>
    elements.map((element) => element.dataset["message"] ?? "");
  const topOf = (item: HTMLElement, above = peek) =>
    Math.max(0, item.offsetTop + pushed - above);
  // What floats above the thread says its height by the `scroll-margin-top` of the items.
  const clearTopOf = (item: HTMLElement) => {
    const margin = Number.parseFloat(getComputedStyle(item).scrollMarginTop);
    return topOf(item, Math.max(peek, margin || 0));
  };
  const lowest = () => view.scrollHeight - view.clientHeight;
  const place = () => withinReach(view.scrollTop, lowest());
  const sizes = (): ThreadSizes => ({
    view: view.clientHeight,
    content: column.offsetHeight + pushed,
    turnTop: turn === undefined ? undefined : topOf(turn),
    kept,
  });
  const offsetOf = (element: Element) =>
    element.getBoundingClientRect().top - view.getBoundingClientRect().top;

  // Nobody has scrolled: the browser has pulled the view back, because the content was shorter for a moment or still is.
  const isCutShort = (top: number) =>
    top < seat - 0.5 &&
    (top >= lowest() - 1 || (following && lastContent !== column.offsetHeight));

  const shift = (by: number) => {
    const next = by < 0.005 ? 0 : by;
    if (next === fraction) return;
    fraction = next;
    column.style.translate = next === 0 ? "" : `0 ${-next}px`;
    for (const bar of staying)
      bar.style.translate = next === 0 ? "" : `0 ${next}px`;
  };
  const moveTo = (top: number) => {
    at = top;
    flow = { ...flow, at };
    seat = Math.floor(top + 0.001);
    if (view.scrollTop !== seat) view.scrollTop = seat;
    shift(top - seat);
  };
  // The reader has moved the view to this place.
  const take = (top: number) => {
    at = top;
    seat = top;
    flow = flowAt(top);
    shift(0);
  };
  const barAt = (y: number): HTMLElement | undefined => {
    const { left, width } = column.getBoundingClientRect();
    let bar: HTMLElement | undefined;
    let each = view.ownerDocument.elementFromPoint(left + width / 2, y);
    if (each === null || !column.contains(each)) return undefined;
    for (; each !== null && each !== column; each = each.parentElement) {
      const { position, overflowY } = getComputedStyle(each);
      if (overflowY === "auto" || overflowY === "scroll") bar = undefined;
      else if (position === "sticky" && each instanceof HTMLElement) bar = each;
    }
    return bar;
  };
  const lookForBars = (now: number) => {
    if (now - lastLook < lookMs) return;
    lastLook = now;
    const { top, bottom } = view.getBoundingClientRect();
    const found = [barAt(top + 8), barAt(bottom - 40)].filter(
      (bar) => bar !== undefined,
    );
    for (const bar of staying)
      if (!found.includes(bar)) bar.style.translate = "";
    staying = found;
  };
  // A layer of its own while the view flows, and none at rest.
  const lift = (flows: boolean) => {
    window.clearTimeout(layerTimer);
    if (flows) column.style.willChange = "translate";
    else
      layerTimer = window.setTimeout(() => {
        column.style.willChange = "";
        staying = [];
      }, layerMs);
  };
  const push = (by: number) => {
    pushed = by;
    column.style.marginBlockStart = by === 0 ? "" : `${by}px`;
  };
  const makeRoom = () => {
    // On its way the view may still be above the place where it comes to rest.
    kept = keptAt(sizes(), goal === undefined ? at : Math.max(at, kept ?? 0));
    room.style.height = `${roomBelow(sizes())}px`;
  };
  const report = () => {
    const next =
      (!following || waits) && goal === undefined && isEndHidden(sizes(), at);
    if (next === away) return;
    away = next;
    onAway(next);
  };

  const hold = (element: Element | null | undefined) => {
    mark = element
      ? { element, place: offsetOf(element) + view.scrollTop + fraction }
      : undefined;
  };
  // The smallest block at the upper edge: a step that closes above the lines being read must not move them.
  const holdPlace = () => {
    if (pressedAt !== undefined && mark?.element.matches(opener)) return;
    const edge = view.getBoundingClientRect().top;
    const isBelow = (element: Element) =>
      element.getBoundingClientRect().bottom > edge + 1;
    const all = items();
    let low = 0;
    let high = all.length;
    while (low < high) {
      const middle = (low + high) >> 1;
      const item = all[middle];
      if (item !== undefined && isBelow(item)) high = middle;
      else low = middle + 1;
    }
    let block: Element | undefined = all[low];
    for (let depth = 0; block !== undefined && depth < maxDepth; depth++) {
      if (offsetOf(block) >= 0) break;
      const inner: Element | undefined = [...block.children].find(isBelow);
      if (inner === undefined || inner.matches("svg")) break;
      block = inner;
    }
    hold(block);
  };
  const keepPlace = () => {
    if (mark === undefined || mark.element.getClientRects().length === 0)
      return;
    const grown =
      offsetOf(mark.element) + view.scrollTop + fraction - mark.place;
    if (Math.abs(grown) <= 0.5) return;
    if (moving) {
      push(pushed - grown);
      return;
    }
    mark = { ...mark, place: mark.place + grown };
    moveTo(Math.max(0, view.scrollTop + fraction + grown));
    if (kept === undefined) return;
    kept = Math.max(0, kept + grown);
    makeRoom();
  };

  // The first place that says so in the last message: a part marks where it writes, or what is still to be written.
  const written = () =>
    [...items()].at(-1)?.querySelector("[data-writing]") ?? undefined;
  const lowerEdge = (element: Element) =>
    element.getBoundingClientRect().bottom -
    column.getBoundingClientRect().top +
    pushed;
  const lookForAsking = () => {
    const item = [...items()].at(-1);
    if (item === undefined || item === asking?.item) return;
    const place = item.querySelector("[data-asking]");
    asking = place === null ? undefined : { item, place };
  };
  const goalNow = () => {
    // What the person does there moves nothing: the next message does.
    if (asking !== undefined) {
      const { place } = asking;
      if (!place.isConnected || !place.hasAttribute("data-asking")) return at;
      const { scrollMarginTop } = getComputedStyle(place);
      const top = lowerEdge(place) - place.getBoundingClientRect().height;
      const room = Number.parseFloat(scrollMarginTop) || roomAbove;
      return Math.max(at, askingAt(sizes(), { top, room }));
    }
    const place = written();
    return Math.max(
      Math.min(Math.ceil(at), endOf(sizes())),
      goalOf(sizes(), place && lowerEdge(place)),
    );
  };

  const halt = () => {
    goal = undefined;
    arrived = undefined;
    lastFrame = 0;
    flow = flowAt(at);
    lift(false);
  };
  const arrive = () => {
    const done = arrived;
    halt();
    holdPlace();
    done?.();
    report();
  };
  const step = (now: number) => {
    frame = 0;
    if (goal === undefined || held || moving) {
      lastFrame = 0;
      return;
    }
    // Before `settle` hears of it. Counted from there, what has become shorter would count twice.
    if (isCutShort(place())) {
      makeRoom();
      moveTo(at);
    }
    keepPlace();
    lookForBars(now);
    const to = goal();
    const passed = lastFrame === 0 ? 16 : Math.min(100, now - lastFrame);
    lastFrame = now;
    const pace =
      goal === goalNow
        ? paceFor(growth, flow, to - at, performance.now())
        : calmPace;
    flow = flowOn(flow, to, pace, passed);
    moveTo(flow.at);
    if (at === to && flow.speed === 0) {
      arrive();
      return;
    }
    holdPlace();
    frame = requestAnimationFrame(step);
  };
  // The goal is asked anew in every frame, because an answer grows meanwhile.
  const glide = (to: () => number, done?: () => void) => {
    goal = to;
    arrived = done;
    if (still()) {
      moveTo(to());
      arrive();
      return;
    }
    lift(true);
    if (frame === 0) frame = requestAnimationFrame(step);
    report();
  };
  // Asked for by the reader. Only the last stretch of a long way is shown.
  const glideFar = (to: () => number, done?: () => void) => {
    const way = to() - at;
    if (Math.abs(way) > view.clientHeight * 1.5)
      moveTo(to() - Math.sign(way) * view.clientHeight);
    glide(to, done);
  };

  const endPress = () => {
    window.clearTimeout(pressTimer);
    if (pressedAt === undefined) return;
    pressedAt = undefined;
    holdPlace();
    waits = following && !isAnswered && endOf(sizes()) - at > 0.5;
    follow();
    report();
  };

  const letGo = () => {
    if (at <= 0) return;
    following = false;
    askedAt = -Infinity;
    halt();
    take(place());
    holdPlace();
    report();
  };

  // Takes over where the reader has moved the view.
  const catchUp = () => {
    const top = place();
    if (moving && top >= lowest() - 1) reached = Math.min(reached, top);
    if (Math.abs(top - seat) <= ownMove) return;
    const isCut = isCutShort(top);
    // `settle` answers that before it is seen.
    if (isCut && !(moving && scrolled)) return;
    if (moving && !isCut) keepPlace();
    if (!isCut) {
      const end = endOf({ ...sizes(), kept: undefined });
      following =
        follows() && followsAfter(following, at, top, Math.min(end, reached));
      if (!following) askedAt = -Infinity;
    }
    if (!following) halt();
    take(top);
    if (kept !== undefined && !moving) makeRoom();
    holdPlace();
    report();
  };

  const follow = () => {
    if (!following || waits || pressedAt !== undefined) return;
    const way = goalNow() - at;
    const brake = flow.speed * brakeMs;
    if (goal === goalNow && brake > 1 && way < brake * 0.7) {
      kept = Math.ceil(at + brake);
      makeRoom();
      return;
    }
    if (way <= 0.5) return;
    const along = still() ? 0 : Math.min(alongWith(steps), way);
    if (along > 0) {
      moveTo(at + along);
      holdPlace();
    }
    if (goal === undefined) glide(goalNow);
  };
  // How fast text comes is known before it fills the view.
  const watchGrowth = () => {
    lookForAsking();
    const place = written();
    const now = performance.now();
    const next = place ? lowerEdge(place) : column.offsetHeight + pushed;
    const more = next - front;
    const isElsewhere = (place === undefined) !== (lastWritten === undefined);
    // Below the last place that was written there may be more that has stood there all the time.
    if (isElsewhere && place === undefined)
      waits = endOf(sizes()) - at > view.clientHeight * 0.6;
    front = next;
    lastWritten = place;
    if (isElsewhere || more <= 0) return;
    const isSteady = now - lastStep < steadyMs;
    lastStep = now;
    steps = isSteady ? [...steps, more] : [more];
    if (!isSteady && more >= leastLine) growth = grownBy(growth, more, now);
  };

  const settle = () => {
    if (turn?.isConnected === false) turn = undefined;
    const isCut = isCutShort(place());
    // Lines that break anew have other heights, and no place from before means anything.
    const isNewWidth = lastWidth !== view.clientWidth;
    const isNewContent = lastContent !== column.offsetHeight;
    lastWidth = view.clientWidth;
    lastContent = column.offsetHeight;
    if (isNewWidth) {
      kept = undefined;
      at = Math.min(at, endOf(sizes()));
    }
    makeRoom();
    if (moving && scrolled) {
      if (!isCut) keepPlace();
      catchUp();
      report();
      return;
    }
    if (isCut) moveTo(at);
    else catchUp();
    if (moving) keepPlace();
    if (held || moving) {
      report();
      return;
    }
    keepPlace();
    if (pressedAt === undefined) {
      if (isNewContent) waits = false;
    } else if (performance.now() - pressedAt < pressMostMs) {
      window.clearTimeout(pressTimer);
      pressTimer = window.setTimeout(
        endPress,
        Math.max(pressQuietMs, pressedAt + pressStartMs - performance.now()),
      );
    } else endPress();
    watchGrowth();
    follow();
    report();
  };

  const open = () => {
    turn = undefined;
    kept = undefined;
    growth = undefined;
    askedAt = -Infinity;
    asking = undefined;
    waits = false;
    pressedAt = undefined;
    room.style.height = "0px";
    push(0);
    const last = turns().at(-1);
    const end = endOf(sizes());
    const startsAtTurn = openAt === "last-turn" && last !== undefined;
    moveTo(
      openAt === "start" ? 0 : startsAtTurn ? Math.min(topOf(last), end) : end,
    );
    take(view.scrollTop);
    following = follows() && openAt !== "start" && at >= end - ownMove;
    if (startsAtTurn && !following) hold(last);
    else holdPlace();
    lastWritten = written();
    front = lastWritten ? lowerEdge(lastWritten) : column.offsetHeight;
    lastContent = column.offsetHeight;
    lastWidth = view.clientWidth;
    report();
  };

  // What the reader has asked for by a press waits for the end of the glide as well.
  const whenStill = (act: () => void) => {
    if (moving) afterwards = act;
    else act();
  };

  // Whoever has set the agent to work wants to see what it does, wherever the view has been.
  const begin = () => {
    if (performance.now() - askedAt > askedMs) return;
    askedAt = -Infinity;
    isAnswered = true;
    following = follows();
    waits = false;
    endPress();
    whenStill(settle);
  };

  const takeTurns = () => {
    const all = turns();
    const names = idsOf(all);
    const change = changeOfTurns(turnIds, names);
    turnIds = names;
    const before = ids;
    ids = new Set(idsOf([...items()]));
    const last = [...ids].at(-1);
    const isNew = last !== undefined && !before.has(last);
    if (change === "opened") {
      // Another text altogether: it shows its own place at once, even in the middle of a glide.
      halt();
      afterwards = undefined;
      open();
      return;
    }
    isAnswered = true;
    if (change === "asked") {
      endPress();
      turn = all.at(-1);
      if (moving) settle();
      whenStill(() => {
        following = follows();
        settle();
        glideFar(goalNow);
      });
      return;
    }
    if (isNew) begin();
    settle();
  };

  const onWheel = (event: WheelEvent) => {
    if (event.deltaY < 0 && !event.ctrlKey) letGo();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const isTyping =
      event.target instanceof Element &&
      event.target.closest("input, textarea, [contenteditable]") !== null;
    if (isTyping || event.defaultPrevented) return;
    if (upwards.has(event.key) || (event.key === " " && event.shiftKey))
      letGo();
  };
  const release = () => {
    const selection = document.getSelection();
    if (
      selection !== null &&
      !selection.isCollapsed &&
      column.contains(selection.anchorNode)
    )
      letGo();
    catchUp();
    settle();
    if (goal !== undefined && frame === 0) frame = requestAnimationFrame(step);
  };
  // A selection being drawn: the text stands still until it is over.
  const onPress = (event: PointerEvent) => {
    if (event.pointerType !== "touch" && event.button === 0) held = true;
  };
  const onRelease = (event: PointerEvent) => {
    // The pointer of a finger that scrolls ends at once; its touch goes on.
    if (!held || event.pointerType === "touch") return;
    // After the click, which says what has been pressed.
    window.setTimeout(() => {
      held = false;
      release();
    });
  };
  const onClick = ({ target }: MouseEvent) => {
    const pressed =
      target instanceof Element ? target.closest(pressable) : null;
    if (pressed === null || !column.contains(pressed)) return;
    endPress();
    catchUp();
    if (fraction !== 0) moveTo(Math.round(at));
    halt();
    askedAt = pressed.matches(opener) ? -Infinity : performance.now();
    if (pressed.matches(opener)) hold(pressed);
    waits = false;
    isAnswered = false;
    pressedAt = performance.now();
    pressTimer = window.setTimeout(endPress, pressStartMs);
  };

  // The margin and the place change in one frame, so nothing is seen of it.
  const rest = () => {
    catchUp();
    keepPlace();
    window.clearTimeout(restTimer);
    moving = false;
    reached = Infinity;
    if (pushed !== 0) {
      const top = view.scrollTop - pushed;
      push(0);
      moveTo(top);
    }
    take(place());
    holdPlace();
    release();
    const act = afterwards;
    afterwards = undefined;
    act?.();
  };
  const restIfStill = () => {
    if (!moving) return;
    window.clearTimeout(restTimer);
    // Read here as well: on a busy page this can run before the event of a scroll that has happened.
    if (view.scrollTop !== lastTop) {
      lastTop = view.scrollTop;
      lastMove = performance.now();
    }
    const isStill = mayMove({
      fingers: fingers.size,
      dragged,
      scrolled,
      ended,
      tellsEnd: "onscrollend" in window,
      quiet: performance.now() - lastMove,
      top: view.scrollTop,
      lowest: lowest(),
    });
    if (isStill) rest();
    else if (fingers.size === 0)
      restTimer = window.setTimeout(restIfStill, quietMs);
  };
  const onScroll = () => {
    if (moving) {
      scrolled = true;
      ended = false;
    }
    catchUp();
    restIfStill();
  };
  const onScrollEnd = () => {
    ended = true;
    restIfStill();
  };
  const onTouchMove = () => {
    dragged = true;
  };
  const onTouchEnd = (event: TouchEvent) => {
    for (const { identifier } of event.changedTouches)
      fingers.delete(identifier);
    lastMove = performance.now();
    restIfStill();
  };
  const onTouchStart = (event: TouchEvent) => {
    // An answer being written may replace the element under the finger, and then only that element hears the end.
    for (const type of ["touchend", "touchcancel"] as const)
      event.target?.addEventListener(type, onTouchEnd as EventListener, {
        once: true,
      });
    for (const { identifier } of event.changedTouches) fingers.add(identifier);
    window.clearTimeout(restTimer);
    if (!moving) {
      catchUp();
      take(place());
      holdPlace();
    }
    moving = true;
    dragged = false;
    scrolled = false;
    ended = false;
    lastTop = view.scrollTop;
    reached = Infinity;
    catchUp();
    afterwards = undefined;
  };

  const sized = new ResizeObserver(settle);
  const changed = new MutationObserver(takeTurns);
  // Another place may be written now, in something that keeps its height.
  const marked = new MutationObserver(() => {
    if (written() !== lastWritten) settle();
  });
  turnIds = idsOf(turns());
  ids = new Set(idsOf([...items()]));
  open();
  sized.observe(column);
  sized.observe(view);
  changed.observe(column, { childList: true });
  marked.observe(column, {
    childList: true,
    subtree: true,
    attributeFilter: ["data-writing"],
  });
  view.addEventListener("scroll", onScroll, { passive: true });
  view.addEventListener("scrollend", onScrollEnd);
  view.addEventListener("wheel", onWheel, { passive: true });
  view.addEventListener("keydown", onKeyDown);
  column.addEventListener("pointerdown", onPress);
  column.addEventListener("click", onClick, { capture: true });
  window.addEventListener("pointerup", onRelease);
  window.addEventListener("pointercancel", onRelease);
  view.addEventListener("touchstart", onTouchStart, { passive: true });
  view.addEventListener("touchmove", onTouchMove, { passive: true });

  return {
    toEnd: () =>
      whenStill(() => {
        following = follows();
        waits = false;
        // Asked for, it is the end of what is there, without the room kept where something has folded.
        glideFar(() => endOf({ ...sizes(), kept: undefined }));
      }),
    toMessage: (id) => {
      const item = [...items()].find((each) => each.dataset["message"] === id);
      if (item === undefined) return false;
      const showFound = () => {
        hold(item);
        found = { id, at };
        item.tabIndex = -1;
        item.focus({ preventScroll: true });
        item.setAttribute("data-found", "");
        window.clearTimeout(foundTimer);
        foundTimer = window.setTimeout(
          () => item.removeAttribute("data-found"),
          foundMs,
        );
      };
      whenStill(() => {
        following = false;
        glideFar(() => Math.min(clearTopOf(item), endOf(sizes())), showFound);
      });
      return true;
    },
    currentAmong: (ids) => {
      if (found && ids.includes(found.id) && Math.abs(found.at - at) <= ownMove)
        return found.id;
      const own = [...items()].filter((item) =>
        ids.includes(item.dataset["message"] ?? ""),
      );
      const isAtEnd = at >= endOf(sizes()) - ownMove;
      const current = isAtEnd
        ? own.at(-1)
        : (own.findLast((item) => clearTopOf(item) <= at + ownMove) ?? own[0]);
      return current?.dataset["message"];
    },
    begin,
    stay: () => {
      following = false;
      halt();
      take(place());
      holdPlace();
      report();
    },
    stop: () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(foundTimer);
      window.clearTimeout(restTimer);
      window.clearTimeout(pressTimer);
      window.clearTimeout(layerTimer);
      moving = false;
      sized.disconnect();
      marked.disconnect();
      changed.disconnect();
      view.removeEventListener("scroll", onScroll);
      view.removeEventListener("scrollend", onScrollEnd);
      view.removeEventListener("wheel", onWheel);
      view.removeEventListener("keydown", onKeyDown);
      column.removeEventListener("pointerdown", onPress);
      column.removeEventListener("click", onClick, { capture: true });
      window.removeEventListener("pointerup", onRelease);
      window.removeEventListener("pointercancel", onRelease);
      view.removeEventListener("touchstart", onTouchStart);
      view.removeEventListener("touchmove", onTouchMove);
    },
  };
}
