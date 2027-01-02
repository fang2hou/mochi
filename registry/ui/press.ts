// Every control gives way by the same few pixels: a share of its size would be too little for a small button and too
// much for a wide row.
const givePx = 3;
const leastScale = 0.9;

export const pressScale = (width: number, height: number): number =>
  Math.max(leastScale, 1 - givePx / Math.max(width, height, 1));

// For `className` of a control that can be pressed; the rule is in `base.css`. A sheet that changes more of it under a
// press asks for `:is(:active, [data-held])`, for `:active` alone is over before a short tap is seen.
export const pressClass = "ui-press";

// For a label that answers for the control in it: a press anywhere on it, by mouse, finger or space bar, marks both of
// them with `data-held`, and one that is disabled or read only marks neither.
export const pressWholeClass = "ui-press-whole";

// For a part of a pressed body that answers to no press itself, such as the slip under a card.
export const pressApartClass = "ui-press-apart";

// For a link whose area is the whole body around it, and for that body, which gives way in its place.
export const pressCoverClass = "ui-press-cover";
export const pressBodyClass = "ui-press-body";

const toggles = ':is([role="radio"], [role="checkbox"], [role="switch"])';
const locked = ":is([data-disabled], [data-readonly])";

// All that gives way or changes its shade under this press.
function pressedAt(target: Pick<Element, "closest">): readonly HTMLElement[] {
  const whole = target.closest<HTMLElement>(`.${pressWholeClass}`);
  if (whole === null) {
    const control = target.closest<HTMLElement>(
      `.${pressClass}, .${pressApartClass}, .${pressCoverClass}`,
    );
    if (control?.classList.contains(pressCoverClass)) {
      const body = control.closest<HTMLElement>(`.${pressBodyClass}`);
      return body === null ? [] : [body];
    }
    return control === null ||
      control.matches(`.${pressApartClass}, :disabled, ${locked}`)
      ? []
      : [control];
  }
  // A button or a link in the text of the label is pressed for itself.
  const inner = target.closest<HTMLElement>(`.${pressClass}, button, a`);
  if (inner !== null && inner !== whole && !inner.matches(toggles))
    return inner.classList.contains(pressClass) ? [inner] : [];
  if (whole.querySelector(locked) !== null) return [];
  return [whole, ...whole.querySelectorAll<HTMLElement>(toggles)];
}

// What is placed beside the control, such as its menu, asks for its box at any moment of the press. It gets the one
// the control has at rest, or the menu would move along.
function reportRestingBox(control: HTMLElement) {
  control.getBoundingClientRect = () => {
    const box = Element.prototype.getBoundingClientRect.call(control);
    const scale = Number.parseFloat(getComputedStyle(control).scale) || 1;
    const width = box.width / scale;
    const height = box.height / scale;
    return new DOMRect(
      box.x - (width - box.width) / 2,
      box.y - (height - box.height) / 2,
      width,
      height,
    );
  };
}

const beforeHoldMs = 50;
const leastHeldMs = 60;
const longestFrameMs = 34;
const scrollPx = 8;

// A sheet cannot read the size of an element, so it is measured when the press begins.
function measure(controls: readonly HTMLElement[]) {
  for (const control of controls) {
    const { classList } = control;
    if (!classList.contains(pressClass) && !classList.contains(pressBodyClass))
      continue;
    const scale = pressScale(control.offsetWidth, control.offsetHeight);
    control.style.setProperty("--press-scale", scale.toFixed(4));
    reportRestingBox(control);
  }
}

// Puts the controls to rest at once instead of letting them spring back.
function settle(controls: readonly HTMLElement[]) {
  for (const control of controls)
    for (const motion of control.getAnimations({ subtree: true }))
      if (motion instanceof CSSTransition) motion.finish();
}

type Holdable = Pick<Element, "setAttribute" | "removeAttribute">;

// The latest press of each control: the end of an earlier one must not let go of it.
const holders = new WeakMap<Holdable, object>();

// Marks the controls and returns how to let them go, which waits until the press could be seen. A tap of a touchpad is
// over before the first frame, and its click may hold up the next ones, so only the time of painted frames counts. What
// is left of a press after the hand has gone is `data-held="after"`, which also a control shows that its own click has
// disabled.
export function hold(controls: readonly Holdable[]) {
  const holder = {};
  let shownMs = 0;
  let isOver = false;
  const mark = (value: string) => {
    for (const control of controls)
      if (holders.get(control) === holder)
        control.setAttribute("data-held", value);
  };
  const release = () => {
    for (const control of controls) {
      if (holders.get(control) !== holder) continue;
      holders.delete(control);
      control.removeAttribute("data-held");
    }
  };
  const show = (before: number) => {
    requestAnimationFrame((now) => {
      shownMs += Math.min(now - before, longestFrameMs);
      if (shownMs < leastHeldMs) show(now);
      else if (isOver) release();
    });
  };
  for (const control of controls) holders.set(control, holder);
  mark("");
  requestAnimationFrame(show);
  const releaseOnceSeen = () => {
    isOver = true;
    if (shownMs < leastHeldMs) mark("after");
    else release();
  };
  return { release, releaseOnceSeen };
}

// The browser drops `:active` as soon as a menu opens under the press and takes the focus; the hand is still down.
function holdUnderMouse(controls: readonly HTMLElement[], page: Document) {
  const ends = ["pointerup", "pointercancel", "dragend"];
  const { release, releaseOnceSeen } = hold(controls);
  const end = ({ type }: Event) => {
    if (type === "pointerup") releaseOnceSeen();
    else release();
    for (const type of ends) page.removeEventListener(type, end, true);
  };
  for (const type of ends) page.addEventListener(type, end, true);
}

// No browser matches `:active` on a toggle that is not a button of HTML while the space bar is down.
function holdUnderKey(controls: readonly HTMLElement[], page: Document) {
  const listening = new AbortController();
  const options = { signal: listening.signal, capture: true, passive: true };
  const { releaseOnceSeen } = hold(controls);
  const end = () => {
    listening.abort();
    releaseOnceSeen();
  };
  page.addEventListener(
    "keyup",
    ({ key }) => {
      if (key === " ") end();
    },
    options,
  );
  page.addEventListener("focusout", end, options);
  page.defaultView?.addEventListener("blur", end, options);
}

// A finger may be about to scroll: the control gives way once it has rested for a moment, and a tap shorter than that
// is still seen. Nothing of the press goes on while a list glides, for Safari on a phone may stop the list.
function holdUnderFinger(
  controls: readonly HTMLElement[],
  page: Document,
  down: PointerEvent,
) {
  const listening = new AbortController();
  const options = { signal: listening.signal, capture: true, passive: true };
  let held: ReturnType<typeof hold> | undefined;
  let hasMoved = false;
  const give = () => {
    measure(controls);
    held = hold(controls);
  };
  const waiting = setTimeout(give, beforeHoldMs);
  const end = ({ pointerId, type }: PointerEvent) => {
    if (pointerId !== down.pointerId) return;
    clearTimeout(waiting);
    listening.abort();
    if (!hasMoved && type === "pointerup") {
      if (held === undefined) give();
      held?.releaseOnceSeen();
    } else if (held !== undefined) {
      held.release();
      settle(controls);
    }
  };
  const move = ({ pointerId, clientX, clientY }: PointerEvent) => {
    if (pointerId !== down.pointerId || hasMoved) return;
    hasMoved =
      Math.hypot(clientX - down.clientX, clientY - down.clientY) > scrollPx;
    if (!hasMoved) return;
    clearTimeout(waiting);
    held?.release();
  };
  page.addEventListener("pointerup", end, options);
  page.addEventListener("pointercancel", end, options);
  page.addEventListener("pointermove", move, options);
}

function begin(event: PointerEvent | KeyboardEvent) {
  if ("key" in event && event.key !== " ") return;
  const target = event.composedPath()[0] as Partial<Element> | undefined;
  if (target?.closest === undefined) return;
  const controls = pressedAt(target as Element);
  const [first] = controls;
  if (first === undefined) return;
  const page = first.ownerDocument;
  if ("key" in event) {
    measure(controls);
    if (!event.repeat && target.matches?.(toggles))
      holdUnderKey(controls, page);
    return;
  }
  if (event.pointerType !== "mouse") {
    if (event.button === 0) holdUnderFinger(controls, page, event);
    return;
  }
  measure(controls);
  if (event.button === 0) holdUnderMouse(controls, page);
}

const field =
  'input, textarea, [contenteditable]:not([contenteditable="false"])';

// Words one presses although they are content, which a drag marks and no press does.
const pressedWords = 'a[href], button, [role="button"]';

const isInterface = (element: Element) =>
  getComputedStyle(element).getPropertyValue("-webkit-user-select") === "none";

// Whether this press would select a text nearby although the row of quick presses it belongs to is about a control. The
// control may have moved away since, or be disabled, so that the press meets a text: the first of the row counts too.
export function strayRepeats() {
  let beganOnInterface = false;
  return (count: number, onInterface: boolean): boolean => {
    if (count <= 1) beganOnInterface = onInterface;
    return count > 1 && (beganOnInterface || onInterface);
  };
}

function keepRepeatsFromSelecting(page: Document) {
  const strays = strayRepeats();
  page.addEventListener(
    "mousedown",
    (event) => {
      const target = event.composedPath()[0];
      if (event.button !== 0 || !(target instanceof Element)) return;
      const isPressed =
        isInterface(target) || target.closest(pressedWords) !== null;
      if (strays(event.detail, isPressed) && !target.closest(field))
        event.preventDefault();
    },
    { capture: true },
  );
}

// A finger that rests on a word selects it. A link keeps the menu that a long press opens, a button has nothing to offer
// there. A drag by a pen has begun to select before this takes effect, and goes on.
function keepHoldFromSelecting(page: Document) {
  page.addEventListener(
    "pointerdown",
    (event) => {
      const target = event.composedPath()[0];
      if (event.pointerType === "mouse" || !(target instanceof Element)) return;
      const words = target.closest<HTMLElement>('button, [role="button"]');
      if (words === null || isInterface(target) || target.closest(field))
        return;
      const listening = new AbortController();
      const options = {
        signal: listening.signal,
        capture: true,
        passive: true,
      };
      const waiting = setTimeout(
        () => words.setAttribute("data-finger-rests", ""),
        beforeHoldMs,
      );
      const end = ({ pointerId }: PointerEvent) => {
        if (pointerId !== event.pointerId) return;
        clearTimeout(waiting);
        words.removeAttribute("data-finger-rests");
        listening.abort();
      };
      const move = (now: PointerEvent) => {
        const { clientX, clientY } = event;
        if (Math.hypot(now.clientX - clientX, now.clientY - clientY) > scrollPx)
          end(now);
      };
      page.addEventListener("pointerup", end, options);
      page.addEventListener("pointercancel", end, options);
      page.addEventListener("pointermove", move, options);
    },
    { capture: true, passive: true },
  );
}

export function watchPresses(page: Document): void {
  keepRepeatsFromSelecting(page);
  keepHoldFromSelecting(page);
  for (const type of ["pointerdown", "keydown"] as const)
    page.addEventListener(type, begin, { capture: true, passive: true });
  // Safari on a phone matches `:active` only on a page that listens to touches.
  page.addEventListener("touchstart", () => undefined, { passive: true });
}

if (typeof document !== "undefined") watchPresses(document);
