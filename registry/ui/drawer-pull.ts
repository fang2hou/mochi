export type PullSide = "right" | "left" | "bottom" | "top";

const mostPx = 96;
const mostShare = 0.16;

// How far a drawer can be pulled at most: less in a low window, and its free edge never leaves the window.
export const mostPull = (extent: number, room: number): number =>
  Math.max(0, Math.min(mostPx, extent * mostShare, room));

// It leaves with the finger and gives less with every pixel.
export const stretched = (way: number, most: number): number => {
  if (way <= 0) return way;
  return most > 0 ? most * (1 - Math.exp(-way / most)) : 0;
};

// The way of the finger that leads to this place.
export const wayTo = (place: number, most: number): number => {
  if (place <= 0) return place;
  return most > 0 ? -most * Math.log(1 - Math.min(place / most, 0.999)) : 0;
};

// Where the drawer is, in pixels further than open or, below zero, towards shut. It was taken hold of at `start`, which
// is not zero while it still springs back. Base UI passes on only the root of a movement away from shut.
export const pulledTo = (start: number, moved: number, most: number): number =>
  stretched(wayTo(start, most) + (moved > 0 ? moved ** 2 : moved), most);

const towards = {
  right: { axis: "x", sign: -1 },
  left: { axis: "x", sign: 1 },
  bottom: { axis: "y", sign: -1 },
  top: { axis: "y", sign: 1 },
} as const;

function measureMost(popup: HTMLElement, side: PullSide, start: number) {
  const box = popup.getBoundingClientRect();
  const around = (popup.parentElement ?? popup).getBoundingClientRect();
  const room = {
    right: box.left - around.left,
    left: around.right - box.right,
    bottom: box.top - around.top,
    top: around.bottom - box.bottom,
  }[side];
  const extent = towards[side].axis === "x" ? around.width : around.height;
  return mostPull(extent, room + start);
}

// Base UI writes where the finger is into the style of the popup, whatever the pointer; this turns it into the pull
// before the frame is painted. `anchored` are the pieces that stay at the edge of the window meanwhile.
export function followPull(
  popup: HTMLElement,
  side: PullSide,
  anchored: readonly HTMLElement[],
): () => void {
  const { axis, sign } = towards[side];
  const place = (px: number) =>
    axis === "x" ? `translate3d(${px}px, 0, 0)` : `translate3d(0, ${px}px, 0)`;
  let written = "";
  let most = 0;

  const follow = () => {
    const given = popup.style.transform;
    if (given === written) return;
    if (given === "") {
      written = "";
      for (const piece of anchored) piece.removeAttribute("style");
      return;
    }
    const matrix = new DOMMatrixReadOnly(given);
    const moved =
      sign *
      (Number.parseFloat(
        popup.style.getPropertyValue(`--drawer-swipe-movement-${axis}`),
      ) || 0);
    const start = sign * (axis === "x" ? matrix.m41 : matrix.m42) - moved;
    if (written === "") most = measureMost(popup, side, start);
    // On whole pixels of the screen, or a seam would show between what moves and what stays.
    const density = window.devicePixelRatio;
    const pulled = Math.round(pulledTo(start, moved, most) * density) / density;
    popup.style.transform = place(sign * pulled);
    written = popup.style.transform;
    popup.toggleAttribute("data-pulled", pulled > 0);
    for (const piece of anchored) {
      piece.style.transition = "none";
      piece.style.transform = place(-sign * Math.max(0, pulled));
    }
  };

  const watcher = new MutationObserver(follow);
  watcher.observe(popup, { attributeFilter: ["style"] });
  return () => watcher.disconnect();
}

const touchSlop = 6;

// Whose a touch over a list in a drawer at the side is, once that is clear. A thumb begins a flick in an arc, so the
// drawer takes only what goes at least twice as far to the side as along the list.
export function touchOwner(
  aside: number,
  along: number,
): "drawer" | "list" | undefined {
  const [side, way] = [Math.abs(aside), Math.abs(along)];
  if (side >= touchSlop && side >= 2 * way) return "drawer";
  if (way >= touchSlop && way > side + 2) return "list";
  return undefined;
}

const ownTouch = "input[type=range], [data-base-ui-swipe-ignore]";

function scrollsIn(popup: HTMLElement, target: Element): boolean {
  for (
    let part: Element | null = target;
    part !== null && part !== popup;
    part = part.parentElement
  )
    if (
      part.scrollHeight > part.clientHeight &&
      /auto|scroll/.test(getComputedStyle(part).overflowY)
    )
      return true;
  return false;
}

// Base UI takes a touch for a swipe from about 45 degrees on, and then the list stands still until the finger is lifted. What
// is not clear yet is kept from it, and the browser begins to scroll.
export function leaveToList(popup: HTMLElement): () => void {
  const view = popup.ownerDocument.defaultView;
  const listening = new AbortController();
  const options = { signal: listening.signal, capture: true, passive: true };
  let start: Touch | undefined;
  popup.addEventListener(
    "touchstart",
    ({ target, touches }) => {
      const isOverList =
        touches.length === 1 &&
        target instanceof Element &&
        target.closest(ownTouch) === null &&
        scrollsIn(popup, target);
      start = isOverList ? touches[0] : undefined;
    },
    options,
  );
  // On the window, to hear of it before Base UI does on the document.
  view?.addEventListener(
    "touchmove",
    (event) => {
      const [touch] = event.touches;
      if (start === undefined || touch === undefined) return;
      const aside = touch.clientX - start.clientX;
      const along = touch.clientY - start.clientY;
      if (
        !event.cancelable ||
        event.touches.length > 1 ||
        touchOwner(aside, along) !== undefined
      )
        start = undefined;
      else if (Math.abs(aside) >= touchSlop) event.stopPropagation();
    },
    options,
  );
  return () => listening.abort();
}
