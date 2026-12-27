// Runs in the page: names the icons of a list that stand for a thing beside two lines and lack the ground of a sign, and
// those that are far too small or too large for the line beside them.
export function bareSigns(): string[] {
  const least = 0.75;
  const most = 2.3;
  const menus =
    "[role='menu'], [role='listbox'], [role='menubar'], [role='toolbar'], [role='tablist']";
  const isClear = (colour: string) =>
    /^(?:transparent|.*[,/] ?0\))$/.test(colour);
  const nameOf = (element: Element) =>
    element.classList[0] === undefined
      ? element.localName
      : `.${element.classList[0]}`;
  const linesOf = (box: Element) => {
    const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    const lines: {
      top: number;
      bottom: number;
      size: number;
      readonly parent: Element;
    }[] = [];
    while (walker.nextNode()) {
      const parent = walker.currentNode.parentElement;
      if (parent === null || walker.currentNode.nodeValue?.trim() === "")
        continue;
      if (
        parent.closest(".ui-spoken") !== null ||
        !parent.checkVisibility({ opacityProperty: true })
      )
        continue;
      const size = Number.parseFloat(getComputedStyle(parent).fontSize);
      range.selectNodeContents(walker.currentNode);
      for (const { top, bottom, width } of range.getClientRects()) {
        if (width < 2) continue;
        const same = lines.find(
          (line) => top < line.bottom - 4 && bottom > line.top + 4,
        );
        if (same === undefined) lines.push({ top, bottom, size, parent });
        else {
          same.top = Math.min(same.top, top);
          same.bottom = Math.max(same.bottom, bottom);
          same.size = Math.max(same.size, size);
        }
      }
    }
    return lines;
  };

  // A card that turns over is drawn narrower on its way than it is.
  const moving = document
    .getAnimations()
    .flatMap(({ effect, playState }) =>
      playState === "running" &&
      effect instanceof KeyframeEffect &&
      effect.getComputedTiming().endTime !== Infinity &&
      effect
        .getKeyframes()
        .some((frame) =>
          ["transform", "scale", "rotate", "translate"].some(
            (property) => property in frame,
          ),
        )
        ? [effect.target]
        : [],
    );
  const found = new Set<string>();
  for (const icon of document.querySelectorAll("svg.ui-icon")) {
    if (icon.closest(`${menus}, [data-mochi-ok]`) !== null) continue;
    if (!icon.checkVisibility({ opacityProperty: true })) continue;
    if (moving.some((element) => element?.contains(icon))) continue;
    const row = icon.parentElement;
    const words = icon.nextElementSibling;
    if (row === null || words === null) continue;
    if (!/flex$/.test(getComputedStyle(row).display)) continue;
    const box = icon.getBoundingClientRect();
    if (words.getBoundingClientRect().left < box.right) continue;
    const lines = linesOf(words);
    const [first] = lines;
    if (first === undefined || box.height === 0) continue;
    const isBare = isClear(getComputedStyle(icon).backgroundColor);
    const about = `${nameOf(row)} "${words.textContent?.trim().slice(0, 24)}"`;
    if (lines.length === 1) {
      const share = box.height / first.size;
      if (isBare && (share < least || share > most))
        found.add(
          `${about}: an icon of ${box.height.toFixed(0)} px beside letters of ${first.size.toFixed(0)} px`,
        );
      continue;
    }
    // A name that needs more room is still one line of the list.
    if (new Set(lines.map(({ parent }) => parent)).size < 2) continue;
    // On the first line it is a tick, a bullet or the sign of a message.
    const middle =
      (Math.min(...lines.map(({ top }) => top)) +
        Math.max(...lines.map(({ bottom }) => bottom))) /
      2;
    const isWhole = Math.abs((box.top + box.bottom) / 2 - middle) < 3;
    if (isBare && isWhole && icon.closest("li, [role='listitem']") !== null)
      found.add(
        `${about}: a bare icon beside ${lines.length} lines; in a list of things it takes sign`,
      );
  }
  return [...found];
}
