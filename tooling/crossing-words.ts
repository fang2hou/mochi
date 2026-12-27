// Runs in the page: words that pass over the edge of the button, badge, chip, tile or field they stand in,
// and of whatever else is given.
export function crossingWords(others = ""): string[] {
  const boxes = `button, .ui-badge, .ui-chip, .ui-stat-tile, .ui-agent-field${others && `, ${others}`}`;
  const seen = { opacityProperty: true, visibilityProperty: true };
  const isCut = (from: Element, box: Element) => {
    for (let each: Element | null = from; each; each = each.parentElement) {
      if (getComputedStyle(each).overflowX !== "visible") return true;
      if (each === box) return false;
    }
    return false;
  };
  const crossing = new Set<string>();
  const range = document.createRange();
  for (const box of document.querySelectorAll(boxes)) {
    const edge = box.getBoundingClientRect();
    if (edge.width === 0 || box.closest("[data-mochi-ok]") !== null) continue;
    const words = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    while (words.nextNode()) {
      const text = words.currentNode;
      const parent = text.parentElement;
      if (!parent || !text.textContent?.trim()) continue;
      range.selectNodeContents(text);
      const { left, right } = range.getBoundingClientRect();
      if (left >= edge.left - 1 && right <= edge.right + 1) continue;
      if (parent.closest(".ui-spoken") || !parent.checkVisibility(seen))
        continue;
      if (isCut(parent, box)) continue;
      crossing.add(
        `“${text.textContent.trim().slice(0, 30)}” passes over the edge of .${box.classList[0] ?? box.localName}`,
      );
    }
  }
  return [...crossing];
}
