const edgePx = 56;
const fastestPxPerSecond = 900;

// What can scroll up and down around an element, from the inside out.
function scrollersAround(element: HTMLElement): readonly HTMLElement[] {
  const page = element.ownerDocument.scrollingElement as HTMLElement | null;
  const found: HTMLElement[] = [];
  for (let at = element.parentElement; at !== null; at = at.parentElement) {
    if (at === page || at.scrollHeight <= at.clientHeight) continue;
    if (/auto|scroll/.test(getComputedStyle(at).overflowY)) found.push(at);
  }
  return page === null ? found : [...found, page];
}

// The part of it one sees, without what floats over its lower edge.
function seenIn(view: HTMLElement) {
  const window = view.ownerDocument.documentElement.clientHeight;
  if (view === view.ownerDocument.scrollingElement)
    return { top: 0, bottom: window };
  const { top, bottom } = view.getBoundingClientRect();
  const covered = Number.parseFloat(
    getComputedStyle(view).scrollPaddingBlockEnd,
  );
  return {
    top: Math.max(0, top),
    bottom: Math.min(window, bottom - (covered || 0)),
  };
}

const roomIn = (view: HTMLElement, way: number) =>
  way < 0
    ? view.scrollTop
    : view.scrollHeight - view.clientHeight - view.scrollTop;

// Scrolls on while a hand that drags is near an edge, faster the nearer it is, and only while more of the list lies
// behind that edge.
export function scrollAtEdge(
  list: HTMLElement,
  y: number,
  seconds: number,
): void {
  const box = list.getBoundingClientRect();
  for (const view of scrollersAround(list)) {
    const { top, bottom } = seenIn(view);
    const above = box.top < top ? top + edgePx - y : 0;
    const below = box.bottom > bottom ? y - bottom + edgePx : 0;
    const way = above > 0 ? -1 : 1;
    const depth = Math.min(1, Math.max(above, below) / edgePx);
    if (depth <= 0 || roomIn(view, way) < 1) continue;
    view.scrollTop +=
      way * Math.max(1, depth * fastestPxPerSecond * Math.min(seconds, 0.05));
    return;
  }
}

// Brings a stretch of the window into view, for a row that moves there by a key.
export function scrollIntoReach(
  list: HTMLElement,
  from: number,
  to: number,
  behavior: ScrollBehavior,
): void {
  for (const view of scrollersAround(list)) {
    const { top, bottom } = seenIn(view);
    const by =
      from < top + 8
        ? Math.max(from - top - 8, -roomIn(view, -1))
        : to > bottom - 8
          ? Math.min(to - bottom + 8, roomIn(view, 1))
          : 0;
    if (Math.abs(by) < 1) continue;
    view.scrollBy({ top: by, behavior });
    return;
  }
}
