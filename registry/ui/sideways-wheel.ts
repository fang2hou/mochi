import { still } from "./glide";

// Wheel events that follow one another this closely are one movement, and whoever had its beginning has all of it.
const pauseMs = 250;
// A strip that was led by a trackpad looks for its place to rest once nothing has come for so long.
const settleMs = 120;
const glideMs = 70;
const longestGlideMs = 800;
const linePx = 20;

let leftAt = Number.NEGATIVE_INFINITY;
let pageMovedAt = Number.NEGATIVE_INFINITY;
let watchers = 0;

const noteLeft = (event: WheelEvent) => {
  if (event.defaultPrevented) return;
  leftAt = event.timeStamp;
  pageMovedAt = leftAt;
};
// A page glides on after the last turn of a wheel, and is still under way until it stands.
const noteGlide = ({ target, timeStamp }: Event) => {
  if (
    timeStamp - pageMovedAt >= pauseMs ||
    timeStamp - leftAt >= longestGlideMs
  )
    return;
  if (
    target === document ||
    (target instanceof Element && target.scrollHeight > target.clientHeight)
  )
    pageMovedAt = timeStamp;
};

function watchPage(): () => void {
  if (watchers++ === 0) {
    window.addEventListener("wheel", noteLeft, { passive: true });
    window.addEventListener("scroll", noteGlide, {
      capture: true,
      passive: true,
    });
  }
  return () => {
    if (--watchers > 0) return;
    window.removeEventListener("wheel", noteLeft);
    window.removeEventListener("scroll", noteGlide, { capture: true });
  };
}

const scrollsDown = (element: Element) =>
  element.scrollHeight - element.clientHeight > 1 &&
  /auto|scroll/.test(getComputedStyle(element).overflowY);

// Whether something from what lies under the pointer up to the strip itself goes up and down.
function hasDownwards(target: EventTarget | null, view: HTMLElement): boolean {
  let element = target instanceof Element ? target : view;
  while (element !== view && element.parentElement !== null) {
    if (scrollsDown(element)) return true;
    element = element.parentElement;
  }
  return scrollsDown(view);
}

// A notch counts 120 in the old measure of the wheel, a trackpad begins with a few pixels.
const isNotch = (event: WheelEvent) => {
  const { wheelDeltaY = 0 } = event as { readonly wheelDeltaY?: number };
  return (
    event.deltaMode !== WheelEvent.DOM_DELTA_PIXEL ||
    (wheelDeltaY !== 0 && wheelDeltaY % 120 === 0)
  );
};

interface Range {
  readonly least: number;
  readonly most: number;
}

const within = (place: number, { least, most }: Range) =>
  Math.min(Math.max(place, least), most);

function restsOf(view: HTMLElement, isRtl: boolean, range: Range): number[] {
  const style = getComputedStyle(view);
  if (style.scrollSnapType === "none") return [];
  const box = view.getBoundingClientRect();
  const left = box.left + (Number.parseFloat(style.scrollPaddingLeft) || 0);
  const right = box.right - (Number.parseFloat(style.scrollPaddingRight) || 0);
  return [...view.children].flatMap((item) => {
    const align = getComputedStyle(item).scrollSnapAlign.split(" ").at(-1);
    if (align === undefined || align === "none") return [];
    const edge = item.getBoundingClientRect();
    const away =
      align === "center"
        ? (edge.left + edge.right - left - right) / 2
        : (align === "start") === isRtl
          ? edge.right - right
          : edge.left - left;
    return within(view.scrollLeft + away, range);
  });
}

const nearest = (places: readonly number[], to: number) =>
  places.reduce(
    (best, each) => (Math.abs(each - to) < Math.abs(best - to) ? each : best),
    places[0] ?? to,
  );

// An ordinary wheel moves what scrolls sideways only. What belongs to the page stays with it: a movement that began
// there, and the next one at either end.
export function turnWheel(view: HTMLElement): () => void {
  let place = 0;
  let goal = 0;
  // How far the wheel has gone, which may lie short of the item it goes to.
  let turned = 0;
  let movedAt = Number.NEGATIVE_INFINITY;
  let notched = false;
  let rests: number[] = [];
  let frame = 0;
  let settling = 0;
  let isHeld = false;
  let snapping = "";

  // Snapping would pull back every step on the way, so it waits until the strip stands.
  const hold = (holds: boolean) => {
    if (holds === isHeld) return;
    isHeld = holds;
    if (holds) snapping = view.style.scrollSnapType;
    view.style.scrollSnapType = holds ? "none" : snapping;
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    window.clearTimeout(settling);
    frame = 0;
    hold(false);
  };
  // Somebody else may have moved it: a button, the focus, a finger, the thumb.
  const isLeftAlone = () => Math.abs(view.scrollLeft - place) < 2;
  const moveTo = (next: number) => {
    place = next;
    view.scrollLeft = next;
  };
  const glide = () => {
    if (still()) {
      moveTo(goal);
      stop();
      return;
    }
    if (frame !== 0) return;
    let before = performance.now();
    const step = (now: number) => {
      if (!isLeftAlone()) {
        stop();
        return;
      }
      const share = 1 - Math.exp(-Math.max(now - before, 0) / glideMs);
      before = now;
      const next = place + (goal - place) * share;
      const isThere = Math.abs(goal - next) < 0.5;
      moveTo(isThere ? goal : next);
      if (isThere) stop();
      else frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  };
  const settle = () => {
    if (!isLeftAlone()) {
      stop();
      return;
    }
    goal = nearest(rests, place);
    glide();
  };

  const onWheel = (event: WheelEvent) => {
    const { deltaX, deltaY, deltaMode, timeStamp } = event;
    if (event.defaultPrevented || !event.cancelable) return;
    if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey)
      return;
    const isSideways = Math.abs(deltaX) >= Math.abs(deltaY);
    const isSame = timeStamp - movedAt < pauseMs;
    if (!isSame && (isSideways || timeStamp - pageMovedAt < pauseMs)) return;
    const hidden = view.scrollWidth - view.clientWidth;
    if (hidden <= 1 || hasDownwards(event.target, view)) return;

    const isRtl = getComputedStyle(view).direction === "rtl";
    const range = { least: isRtl ? -hidden : 0, most: isRtl ? 0 : hidden };
    const unit =
      deltaMode === WheelEvent.DOM_DELTA_LINE
        ? linePx
        : deltaMode === WheelEvent.DOM_DELTA_PAGE
          ? view.clientWidth
          : 1;
    const way = (isSideways ? deltaX : isRtl ? -deltaY : deltaY) * unit;
    if (!(isSame || frame !== 0) || !isLeftAlone()) {
      stop();
      place = view.scrollLeft;
      goal = place;
      turned = place;
      rests = restsOf(view, isRtl, range);
    }
    if (!isSame) {
      notched = isNotch(event);
    }
    // A trackpad goes on from where the strip is, a notch from where the last one sends it.
    if (notched ? !isSame : frame !== 0 || !isSame)
      turned = notched ? goal : place;
    const first = rests.length > 0 ? Math.min(...rests) : range.least;
    const last = rests.length > 0 ? Math.max(...rests) : range.most;
    if (way > 0 ? goal >= last - 1 : way < 0 && goal <= first + 1) {
      movedAt = Number.NEGATIVE_INFINITY;
      return;
    }

    event.preventDefault();
    movedAt = timeStamp;
    if (rests.length > 0) hold(true);
    turned = within(turned + way, { least: first, most: last });
    if (notched) {
      const ahead = rests.filter((each) =>
        way > 0 ? each >= turned - 1 : each <= turned + 1,
      );
      goal = nearest(ahead, turned);
      glide();
      return;
    }
    cancelAnimationFrame(frame);
    frame = 0;
    goal = turned;
    moveTo(turned);
    window.clearTimeout(settling);
    if (rests.length > 0) settling = window.setTimeout(settle, settleMs);
  };

  const forgetPage = watchPage();
  view.addEventListener("wheel", onWheel, { passive: false });
  return () => {
    stop();
    forgetPage();
    view.removeEventListener("wheel", onWheel);
  };
}
