// Runs in the page: names a sign or a control beside two lines or more that stands a little off their middle. Further
// away it goes with the first line, and everybody sees it. `.ui-ink-box` has a finer check of its own (`offCentre`).
export function unevenLines(): string[] {
  const allowed = 1.75;
  const almost = 5;
  const pen = document.createElement("canvas").getContext("2d");
  if (pen === null) return [];
  const small =
    "svg, img, button, input, [role='checkbox'], [role='switch'], [role='radio'], .ui-badge, .ui-avatar";
  const nameOf = (element: Element) =>
    element.classList[0] === undefined
      ? element.localName
      : `.${element.classList[0]}`;

  // From the capitals of the first line to the baseline of the last one.
  const inkOf = (box: Element) => {
    const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    const lines: { readonly top: number; readonly base: number }[] = [];
    while (walker.nextNode()) {
      const parent = walker.currentNode.parentElement;
      if (parent === null || walker.currentNode.nodeValue?.trim() === "")
        continue;
      if (
        parent.closest(".ui-spoken") !== null ||
        !parent.checkVisibility({ opacityProperty: true })
      )
        continue;
      const { fontWeight, fontSize, fontFamily } = getComputedStyle(parent);
      pen.font = `${fontWeight} ${fontSize} ${fontFamily}`;
      const { fontBoundingBoxAscent, actualBoundingBoxAscent } =
        pen.measureText("H");
      range.selectNodeContents(walker.currentNode);
      for (const { top, width } of range.getClientRects())
        if (width > 1)
          lines.push({
            top: top + fontBoundingBoxAscent - actualBoundingBoxAscent,
            base: top + fontBoundingBoxAscent,
          });
    }
    if (lines.length === 0) return undefined;
    const top = Math.min(...lines.map((line) => line.top));
    const base = Math.max(...lines.map((line) => line.base));
    const first = Math.min(...lines.map((line) => line.base));
    return base - first > 8 ? { top, base } : undefined;
  };

  const found = new Set<string>();
  for (const row of document.querySelectorAll("body *")) {
    if (row.closest("svg, [data-mochi-ok], .ui-ink-box") !== null) continue;
    const style = getComputedStyle(row);
    if (!/flex$/.test(style.display) || style.flexDirection !== "row") continue;
    if (style.flexWrap !== "nowrap") continue;
    const pieces = [...row.children].filter(
      (each) =>
        !/absolute|fixed/.test(getComputedStyle(each).position) &&
        each.getBoundingClientRect().height > 0,
    );
    const lines = pieces.filter(
      (each) => !each.matches(small) && !each.matches(".ui-ink-box"),
    );
    const [box] = lines;
    if (lines.length !== 1 || box === undefined || pieces.length < 2) continue;
    // A field or a picture among the words is no text.
    if (box.querySelector("input, textarea, svg, img, button, canvas") !== null)
      continue;
    const ink = inkOf(box);
    if (ink === undefined) continue;
    for (const each of pieces) {
      if (each === box) continue;
      const { top, bottom, height } = each.getBoundingClientRect();
      if (height > (ink.base - ink.top) * 1.6) continue;
      const off = (top + bottom - ink.top - ink.base) / 2;
      if (Math.abs(off) > allowed && Math.abs(off) < almost)
        found.add(
          `${nameOf(row)}: ${nameOf(each)} stands ${Math.abs(off).toFixed(1)} px ${off < 0 ? "above" : "below"} the middle of the lines beside it, "${box.textContent?.trim().slice(0, 24)}"`,
        );
    }
  }
  return [...found];
}
