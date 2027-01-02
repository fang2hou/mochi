// What scrolls around an element: a box of the page, or the page itself.
export function scrollerOf(element: Element): HTMLElement {
  const page = element.ownerDocument;
  const root = (page.scrollingElement ?? page.documentElement) as HTMLElement;
  for (
    let around = element.parentElement;
    around;
    around = around.parentElement
  ) {
    if (around === root || around === page.body) break;
    if (/auto|scroll/.test(getComputedStyle(around).overflowY)) return around;
  }
  return root;
}
