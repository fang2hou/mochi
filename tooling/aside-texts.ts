// Runs in the page: names a control or a badge whose only word stands a little to one side. Further out it is laid out
// from that side, and everybody sees it.
export function asideTexts(): string[] {
  const allowed = 1.25;
  const almost = 6;
  const found = new Set<string>();
  const range = document.createRange();
  for (const box of document.querySelectorAll(
    "button, [role='button'], .ui-badge, .ui-chip",
  )) {
    if (box.closest("[data-mochi-ok]") !== null) continue;
    if (!box.checkVisibility({ opacityProperty: true })) continue;
    if (
      box.querySelector("svg, img, canvas, input, .ui-spoken, .ui-text-morph")
    )
      continue;
    const elements = [box, ...box.querySelectorAll("*")];
    const isDrawnOn = elements.some((each) =>
      ["::before", "::after"].some((pseudo) => {
        const { content, position } = getComputedStyle(each, pseudo);
        return !/^(?:none|normal)$/.test(content) && position !== "absolute";
      }),
    );
    if (isDrawnOn) continue;
    const texts = elements.flatMap((each) =>
      [...each.childNodes].filter(
        (node) =>
          node.nodeType === Node.TEXT_NODE && node.nodeValue?.trim() !== "",
      ),
    );
    const [text] = texts;
    if (text === undefined || texts.length !== 1) continue;
    range.selectNodeContents(text);
    const lines = [...range.getClientRects()].filter(({ width }) => width > 0);
    const [line] = lines;
    if (line === undefined || lines.length !== 1) continue;
    const edge = box.getBoundingClientRect();
    // Cut off or folded, which is not for this check.
    if (line.width > edge.width) continue;
    // Laid out from one side the word may end near the other by chance.
    const style = getComputedStyle(box);
    const isMeant = /flex$/.test(style.display)
      ? style.justifyContent === "center"
      : style.textAlign === "center";
    const px = (value: string) => Number.parseFloat(value);
    const isFull =
      line.left - edge.left - px(style.paddingLeft) < 2 &&
      edge.right - line.right - px(style.paddingRight) < 2;
    if (!isMeant && !isFull) continue;
    const off = (line.left + line.right - edge.left - edge.right) / 2;
    if (Math.abs(off) > allowed && Math.abs(off) < almost)
      found.add(
        `${box.classList[0] === undefined ? box.localName : `.${box.classList[0]}`}: "${text.nodeValue?.trim().slice(0, 24)}" stands ${Math.abs(off).toFixed(1)} px ${off < 0 ? "left" : "right"} of its middle`,
      );
  }
  return [...found];
}
