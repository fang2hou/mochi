// What scrolls around an element, or the page.
export function scrollerOf(element: HTMLElement): HTMLElement {
  const page = element.ownerDocument.documentElement;
  for (
    let around = element.parentElement;
    around !== null && around !== page;
    around = around.parentElement
  ) {
    const { overflowY } = getComputedStyle(around);
    if (overflowY === "auto" || overflowY === "scroll") return around;
  }
  return page;
}
