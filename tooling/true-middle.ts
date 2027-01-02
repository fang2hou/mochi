// Runs in the page: every ground that comes under the pointer is there at once, and on wish the text has the sizes it has
// under a finger.
export function showHoverGrounds(isTouched: boolean) {
  const pass = (rules: CSSRuleList) => {
    for (const rule of rules) {
      if (
        rule instanceof CSSMediaRule &&
        (rule.media.mediaText.includes("hover: hover") ||
          (isTouched && rule.media.mediaText.includes("pointer: coarse")))
      )
        rule.media.mediaText = "all";
      if (rule instanceof CSSStyleRule && rule.selectorText.includes(":hover"))
        rule.selectorText = rule.selectorText.replaceAll(
          ":hover",
          ":not(.is-left)",
        );
      if ("cssRules" in rule) pass(rule.cssRules as CSSRuleList);
    }
  };
  for (const sheet of document.styleSheets) {
    if (sheet.ownerNode instanceof HTMLElement) {
      if (sheet.ownerNode.dataset["hovered"] !== undefined) continue;
      sheet.ownerNode.dataset["hovered"] = "";
    }
    pass(sheet.cssRules);
  }
}

// Runs in the page: turns every switch and folds or unfolds what stands in the page itself.
export function turnParts() {
  const turned = document.querySelectorAll<HTMLElement>(
    ':is(.pv-example, .pv-section, .ui-chat-thread) :is([role="switch"], [aria-expanded]:not([aria-haspopup], [role="combobox"]))',
  );
  for (const each of turned) each.click();
}

// Runs in the page: names the grounds, painted or outlined, whose one row of content is not in their middle.
export async function almostCentred(allowed: number): Promise<string[]> {
  // Further away it is laid out from an edge, and everybody sees it.
  const almost = 9;
  // In the scene of a tile, drawn in a size of its own, and in an avatar under a finger the browser rounds every line by itself, and the middle of small letters in code is a matter
  // of a pixel.
  const allowedLoose = Math.max(allowed, 1.25);
  const highest = 120;
  await new Promise(requestAnimationFrame);
  for (const animation of document.getAnimations())
    if (animation.effect?.getComputedTiming().endTime !== Infinity)
      animation.finish();
  await new Promise(requestAnimationFrame);
  const pen = document.createElement("canvas").getContext("2d");
  if (pen === null) return [];

  interface Item {
    readonly name: string;
    readonly top: number;
    readonly bottom: number;
    readonly baseline?: number;
    readonly isCode?: boolean;
  }
  const isClear = (colour: string) =>
    /^(?:transparent|.*[,/] ?0\))$/.test(colour);
  const hasLine = (style: CSSStyleDeclaration) =>
    Number.parseFloat(style.borderTopWidth) > 0 &&
    Number.parseFloat(style.borderBottomWidth) > 0 &&
    !isClear(style.borderTopColor);
  const styles = new Map<Element, CSSStyleDeclaration>();
  const styleOf = (element: Element) => {
    const style = styles.get(element) ?? getComputedStyle(element);
    styles.set(element, style);
    return style;
  };
  const isPainted = (element: Element) => {
    const style = styleOf(element);
    return (
      !isClear(style.backgroundColor) ||
      hasLine(style) ||
      element.classList.contains("ui-lined")
    );
  };
  const nameOf = (element: Element) =>
    element.classList[0] === undefined
      ? element.localName
      : `.${element.classList[0]}`;
  const edgesOf = ({ top, bottom }: DOMRect) => ({ top, bottom });
  const capitals = new Map<
    string,
    readonly [ascent: number, over: number, under: number, isCode: boolean]
  >();
  // The browser rounds the height of a font at the size it is drawn in.
  const measured = (
    { fontWeight, fontSize, fontFamily }: CSSStyleDeclaration,
    zoom: number,
  ) => {
    const font = `${fontWeight} ${Number.parseFloat(fontSize) * zoom}px ${fontFamily}`;
    const known = capitals.get(font);
    if (known !== undefined) return known;
    pen.font = font;
    const isCode = fontFamily.includes("monospace");
    const {
      fontBoundingBoxAscent,
      actualBoundingBoxAscent,
      actualBoundingBoxDescent,
    } = pen.measureText(
      // Commands are small letters, which reach as far below the baseline as above their middle.
      isCode ? "dg" : "H",
    );
    const found = [
      fontBoundingBoxAscent,
      actualBoundingBoxAscent,
      isCode ? actualBoundingBoxDescent : 0,
      isCode,
    ] as const;
    capitals.set(font, found);
    return found;
  };

  // A tile draws its scene smaller, and the letters with it.
  const itemsOf = (
    ground: Element,
    room: DOMRect,
    scale: number,
  ): Item[] | undefined => {
    const items: Item[] = [];
    const take = (parent: Element): boolean => {
      for (const node of parent.childNodes) {
        if (node instanceof Text) {
          if (node.data.trim() === "") continue;
          const range = document.createRange();
          range.selectNodeContents(node);
          const [ascent, over, under, isCode] = measured(
            styleOf(parent),
            parent.currentCSSZoom,
          );
          for (const line of range.getClientRects()) {
            if (line.width < 1) continue;
            const baseline = line.top + ascent * scale;
            items.push({
              name: `"${node.data.trim().slice(0, 24)}"`,
              top: baseline - over * scale,
              bottom: baseline + under * scale,
              baseline,
              isCode,
            });
          }
          continue;
        }
        if (
          !(node instanceof Element) ||
          node.matches(".ui-spoken, script, style")
        )
          continue;
        const style = styleOf(node);
        if (
          style.display === "none" ||
          style.visibility === "hidden" ||
          style.opacity === "0"
        )
          continue;
        if (style.position === "absolute" || style.position === "fixed")
          continue;
        const box = node.getBoundingClientRect();
        if (
          style.display !== "contents" &&
          style.overflowY !== "visible" &&
          box.height < 2
        )
          continue;
        const isPicture = node.matches(
          "svg, img, canvas, video, input, textarea",
        );
        if (isPicture || (isPainted(node) && box.width < room.width * 0.6)) {
          if (box.width < 1 || box.height < 1) continue;
          items.push({ name: nameOf(node), ...edgesOf(box) });
          continue;
        }
        const before = items.length;
        if (!take(node)) return false;
        // A bar or a chart is a line of its own.
        if (items.length === before && isPainted(node) && box.height >= 1)
          items.push({ name: nameOf(node), ...edgesOf(box) });
      }
      return items.length < 40;
    };
    return take(ground) ? items : undefined;
  };

  const found = new Set<string>();
  for (const ground of document.querySelectorAll("body *")) {
    // A panel folded to nothing shows none of it.
    if (
      ground.closest(
        "svg, .ui-spoken, [data-mochi-ok], [data-collapsed][inert]",
      ) !== null
    )
      continue;
    const room = ground.getBoundingClientRect();
    // An inline ground over several lines, and what lays out from its upper edge: a stage, and a stretch of time.
    if (
      ground.getClientRects().length !== 1 ||
      ground.matches(".pv-example__stage, .ui-trip-timeline__band")
    )
      continue;
    if (room.height < 16 || room.height > highest || room.width < 24) continue;
    if (
      !isPainted(ground) ||
      ground.matches("mark, ins, del") ||
      !ground.checkVisibility({ opacityProperty: true })
    )
      continue;
    const height = ground instanceof HTMLElement ? ground.offsetHeight : 0;
    const scale =
      height > 0 ? room.height / (height * ground.currentCSSZoom) : 1;
    const items = itemsOf(ground, room, scale);
    if (items === undefined || items.length === 0) continue;
    const top = Math.max(...items.map((item) => item.top));
    const bottom = Math.min(...items.map((item) => item.bottom));
    // Several lines are laid out from the top.
    if (top >= bottom) continue;
    const { borderTopWidth, borderBottomWidth } = styleOf(ground);
    const middle =
      (room.top +
        Number.parseFloat(borderTopWidth) +
        room.bottom -
        Number.parseFloat(borderBottomWidth)) /
      2;
    for (const item of items) {
      // What stands on one baseline is one text, and its largest letters are its ink.
      const mates = items.filter(
        ({ baseline }) =>
          baseline !== undefined &&
          item.baseline !== undefined &&
          Math.abs(baseline - item.baseline) < 0.6,
      );
      const row = mates.length > 0 ? mates : [item];
      const centre =
        (Math.min(...row.map((each) => each.top)) +
          Math.max(...row.map((each) => each.bottom))) /
        2;
      const off = (centre - middle) / scale;
      const isLoose =
        ground.closest(".pv-scene, .ui-avatar") !== null ||
        row.some(({ isCode }) => isCode);
      if (
        Math.abs(off) > (isLoose ? allowedLoose : allowed) &&
        Math.abs(off) < almost
      )
        found.add(
          `${nameOf(ground)}: ${item.name} stands ${Math.abs(off).toFixed(2)} px ${off < 0 ? "above" : "below"} its middle`,
        );
    }
  }
  return [...found];
}
