// Runs in the page, after every tile of the opening page has loaded. No text and no ground reaches out of the box it
// lies in, and no text stands with one letter below the other. What a scene lets run out over the edge of its tile is
// left alone.
export function brokenTiles(): readonly string[] {
  const slack = 1.5;
  const problems = new Set<string>();
  const isPainted = (style: CSSStyleDeclaration) =>
    !/^(?:rgba\(.*, 0\)|transparent)$/.test(style.backgroundColor) ||
    (Number.parseFloat(style.borderInlineStartWidth) > 0 &&
      Number.parseFloat(style.borderInlineEndWidth) > 0);

  for (const scene of document.querySelectorAll(".pv-tile .pv-scene")) {
    const name = scene.className.replace(/^.*pv-scene--(\S+).*$/, "$1");
    const say = (what: string, element: Element) =>
      problems.add(
        `The tile ${name}: ${what}, "${element.textContent?.trim().slice(0, 24)}"`,
      );
    const tile = scene.getBoundingClientRect();
    const leaves = (inner: DOMRect, outer: DOMRect) =>
      (inner.left < outer.left - slack && outer.left > tile.left) ||
      (inner.right > outer.right + slack && outer.right < tile.right);
    // In the order in which they are painted, so the last one below a word is the one it lies on.
    const frames: { readonly element: Element; readonly box: DOMRect }[] = [];

    for (const element of scene.querySelectorAll("*")) {
      const style = getComputedStyle(element);
      const box = element.getBoundingClientRect();
      if (box.width < 2 || !element.checkVisibility({ opacityProperty: true }))
        continue;
      const parent = frames.find(
        (each) => each.element === element.parentElement,
      );
      // A ground in a line goes along with its words and is no box, whatever lies around both its lines.
      if (
        isPainted(style) &&
        style.display !== "inline" &&
        box.width > 40 &&
        box.height > 18
      ) {
        if (parent !== undefined && leaves(box, parent.box))
          say("a ground reaches out of its box", element);
        if (Number(style.zIndex) < 0) continue;
        frames.push({ element, box });
      }
      const ground = getComputedStyle(element, "::before");
      if (
        parent !== undefined &&
        ground.content !== "none" &&
        ground.position === "absolute" &&
        ground.opacity !== "0" &&
        isPainted(ground)
      ) {
        const left = Math.max(0, -Number.parseFloat(ground.left));
        const right = Math.max(0, -Number.parseFloat(ground.right));
        if (
          leaves(
            new DOMRect(box.x - left, box.y, box.width + left + right, 1),
            parent.box,
          )
        )
          say("a ground reaches out of its box", element);
      }

      for (const node of element.childNodes) {
        const text = node.textContent?.trim() ?? "";
        if (node.nodeType !== Node.TEXT_NODE || text === "") continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        const lines = [...range.getClientRects()].filter(
          (line) => line.width > 0,
        );
        const [first] = lines;
        if (first === undefined) continue;
        const rows = new Set(lines.map((line) => Math.round(line.top))).size;
        if (rows > 2 && text.length < rows * 2)
          say("one letter stands below the other", element);
        const x = first.left + 2;
        const y = first.top + first.height / 2;
        const below = frames.findLast(
          (each) =>
            x > each.box.left &&
            x < each.box.right &&
            y > each.box.top &&
            y < each.box.bottom,
        );
        if (style.textOverflow === "ellipsis" && style.overflowX !== "visible")
          continue;
        if (
          below !== undefined &&
          lines.some((line) => leaves(line, below.box))
        )
          say("a text runs out of its box", element);
      }
    }
  }
  return [...problems];
}
