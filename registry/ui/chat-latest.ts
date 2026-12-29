export type LatestPlace = "center" | "end" | "start";

export interface LatestOptions {
  readonly view: HTMLElement;
  readonly column: HTMLElement;
  readonly button: () => HTMLElement | null | undefined;
  readonly onPlace: (place: LatestPlace | undefined) => void;
}

const places = ["center", "end", "start"] as const;
const settledMs = 120;
const sides = 16;
// Nothing one can press is smaller than this.
const step = 12;
const margin = 4;
const controls =
  'a[href], button, input, textarea, select, summary, label, [role="slider"], [role="radio"], [role="checkbox"], [contenteditable="true"]';
const quietCursors = new Set(["auto", "default", "text"]);

export function leftOf(
  place: LatestPlace,
  column: { readonly left: number; readonly right: number },
  width: number,
): number {
  if (place === "start") return column.left;
  if (place === "end") return column.right - width;
  return (column.left + column.right - width) / 2;
}

// Where the button back to the latest message may stand. It keeps away while somebody works in the thread, and never
// lies over something one can press.
export function watchLatestPlace({
  view,
  column,
  button,
  onPlace,
}: LatestOptions): () => void {
  const page = view.ownerDocument;
  let timer = 0;

  // The foot of a work that stays in view holds its sum and its button, and what stands between them is no room either.
  const isHeld = (element: Element) => {
    for (
      let each: Element | null = element;
      each !== null && each !== column;
      each = each.parentElement
    )
      if (getComputedStyle(each).position === "sticky") return true;
    return false;
  };
  const isControl = (element: Element) =>
    column.contains(element) &&
    element !== column &&
    (element.closest(controls) !== null ||
      !quietCursors.has(getComputedStyle(element).cursor) ||
      isHeld(element));
  const isFree = (left: number, top: number, width: number, height: number) => {
    for (let y = top; y <= top + height; y += step)
      for (let x = left; x <= left + width; x += step)
        if (page.elementsFromPoint(x, y).some(isControl)) return false;
    return true;
  };
  const isWorking = () => {
    const { activeElement } = page;
    if (activeElement === null || !column.contains(activeElement)) return false;
    // Whoever scrolls a wide code or table is reading.
    if (activeElement.matches("[data-scrolls-sideways]")) return false;
    const box = activeElement.getBoundingClientRect();
    const seen = view.getBoundingClientRect();
    return box.bottom > seen.top && box.top < seen.bottom;
  };
  const look = () => {
    const own = button();
    if (!own || own === page.activeElement) return;
    if (isWorking()) {
      onPlace(undefined);
      return;
    }
    const { top } = own.getBoundingClientRect();
    const [width, height] = [own.offsetWidth, own.offsetHeight];
    const box = column.getBoundingClientRect();
    // The room at the start of the column is its own; at its end there is the bar.
    const inner = { left: box.left + sides, right: box.right };
    onPlace(
      places.find((place) =>
        isFree(
          leftOf(place, inner, width) - margin,
          top - margin,
          width + margin * 2,
          height + margin * 2,
        ),
      ),
    );
  };
  const lookOnceSettled = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(look, settledMs);
  };

  const listening = new AbortController();
  const options = { signal: listening.signal, passive: true };
  view.addEventListener("scroll", lookOnceSettled, options);
  for (const type of ["focusin", "focusout"])
    column.addEventListener(type, lookOnceSettled, options);
  const sizes = new ResizeObserver(lookOnceSettled);
  sizes.observe(column);
  sizes.observe(view);
  look();
  return () => {
    window.clearTimeout(timer);
    listening.abort();
    sizes.disconnect();
  };
}
