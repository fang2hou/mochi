// Runs in the page: names the words and signs on a drawn card that reach into one of its round corners.
export function cutCorners(): string[] {
  // As a share of the width. Closer than this to the curve, they touch it for the eye.
  const room = 0.015;
  // A picture this wide and high is the ground of the card, and what runs over the edge is cut on purpose.
  const groundShare = 0.6;
  const shown = { opacityProperty: true, visibilityProperty: true };
  const found = new Set<string>();

  for (const card of document.querySelectorAll<HTMLElement>(
    ".ui-card-face__side",
  )) {
    const box = card.getBoundingClientRect();
    if (box.width === 0 || !card.checkVisibility(shown)) continue;
    const style = getComputedStyle(card);
    const scale = box.width / card.offsetWidth;
    const radius = Number.parseFloat(style.borderTopLeftRadius) * scale;
    const isSquircle = /squircle|superellipse\(2\)/.test(
      style.getPropertyValue("corner-top-left-shape"),
    );
    const power = isSquircle ? 4 : 2;
    const reach = (distance: number) =>
      Math.max(0, radius - distance + room * box.width) / radius;
    const look = (piece: DOMRect, name: string) => {
      const isGround =
        piece.width > box.width * groundShare &&
        piece.height > box.height * groundShare;
      if (isGround || piece.width < 2 || piece.height < 2) return;
      const isCut = [piece.left - box.left, box.right - piece.right].some((x) =>
        [piece.top - box.top, box.bottom - piece.bottom].some(
          (y) =>
            Math.min(x, y) >= 0 &&
            Math.min(reach(x), reach(y)) > 0 &&
            reach(x) ** power + reach(y) ** power > 1,
        ),
      );
      if (isCut) found.add(`"${name}" reaches into a round corner of its card`);
    };

    for (const element of card.querySelectorAll("*")) {
      if (!element.checkVisibility(shown)) continue;
      if (element.matches("svg, img"))
        look(element.getBoundingClientRect(), element.classList.value);
      for (const node of element.childNodes) {
        const text = node.textContent?.trim() ?? "";
        if (node.nodeType !== Node.TEXT_NODE || text === "") continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const { x, y, width, height } of range.getClientRects())
          // The letters leave about a quarter of their line free above and below.
          look(new DOMRect(x, y + height / 4, width, height / 2), text);
      }
    }
  }
  return [...found];
}
