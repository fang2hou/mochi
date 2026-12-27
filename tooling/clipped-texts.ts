// Runs in the page: names the words that a control or a label cuts off without an ellipsis, and what makes the page
// wider than the window. What moves or measures itself passes over edges, so only what is found twice counts.
export async function clippedTexts(): Promise<string[]> {
  const slack = 1;
  // Higher than this it is a card or a picture that is pressed as a whole, and draws its edge itself.
  const highest = 72;
  const labels =
    "button, a, label, summary, th, [role='button'], [role='tab'], [role='radio'], [role='option'], [role='menuitem'], .ui-badge, .ui-chip";
  const nameOf = (element: Element) =>
    element.classList[0] === undefined
      ? element.localName
      : `.${element.classList[0]}`;
  const look = () => {
    const found = new Set<string>();
    const range = document.createRange();
    for (const label of document.querySelectorAll(labels)) {
      if (label.closest("[data-mochi-ok]") !== null) continue;
      // A panel folded to a rail covers the words beside its marks.
      if (label.closest("[data-collapsed]") !== null) continue;
      if (label.getBoundingClientRect().height > highest) continue;
      const texts = document.createTreeWalker(label, NodeFilter.SHOW_TEXT);
      while (texts.nextNode()) {
        const text = texts.currentNode.nodeValue?.trim() ?? "";
        const parent = texts.currentNode.parentElement;
        if (text === "" || parent === null) continue;
        // A word on its way to another is longer than its box for a moment.
        if (
          parent.closest(".ui-spoken, .ui-text-morph") !== null ||
          !parent.checkVisibility({
            opacityProperty: true,
            visibilityProperty: true,
          })
        )
          continue;
        let clip: Element | null = parent;
        while (
          clip !== label &&
          clip !== null &&
          getComputedStyle(clip).overflowX === "visible"
        )
          clip = clip.parentElement;
        if (clip === null) continue;
        const { overflowX, textOverflow } = getComputedStyle(clip);
        if (!/^(?:hidden|clip)$/.test(overflowX) || textOverflow === "ellipsis")
          continue;
        const edge = clip.getBoundingClientRect();
        range.selectNodeContents(texts.currentNode);
        const { left, right, width } = range.getBoundingClientRect();
        // What is there for a screen reader alone is a pixel wide.
        if (edge.width < 4 || width === 0) continue;
        if (left < edge.left - slack || right > edge.right + slack)
          found.add(`${nameOf(label)}: "${text.slice(0, 30)}" is cut off`);
      }
    }
    const page = document.scrollingElement;
    // `innerWidth` grows with the content on a phone.
    const room = document.documentElement.clientWidth;
    if (page !== null && page.scrollWidth > room + 1) {
      const canScroll = [document.documentElement, document.body].every(
        (each) => !/hidden|clip/.test(getComputedStyle(each).overflowX),
      );
      const widest = [...document.querySelectorAll("body *")]
        .filter((each) => each.closest("[data-mochi-ok]") === null)
        .map((each) => [each, each.getBoundingClientRect().right] as const)
        .filter(([, right]) => right > room + 1)
        .sort((a, b) => b[1] - a[1])[0];
      if (canScroll && widest !== undefined)
        found.add(
          `${nameOf(widest[0])} makes the page ${(widest[1] - room).toFixed(0)} px wider than the window`,
        );
    }
    return found;
  };

  const first = look();
  if (first.size === 0) return [];
  await new Promise((done) => setTimeout(done, 400));
  const second = look();
  return [...first].filter((each) => second.has(each));
}
