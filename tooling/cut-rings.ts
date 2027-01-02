// Runs in the page after a key was pressed, so every focus counts as one by keyboard: gives the focus to each control in
// turn and names a ring that something cuts, or that lies on the edge of the box around it.
export function cutRings(within: string): string[] {
  const focusable =
    "a[href], button, input, select, textarea, [tabindex], [contenteditable='true']";
  const shown = { opacityProperty: true, visibilityProperty: true };
  // Closer than this to an edge, the ring lies on it for the eye.
  const clear = 0.75;
  const found = new Set<string>();
  type Sides = readonly [
    left: number,
    top: number,
    right: number,
    bottom: number,
  ];
  const names = ["left", "top", "right", "bottom"] as const;
  const px = (value: string) => Number.parseFloat(value) || 0;
  const nameOf = (element: Element) =>
    element.classList[0] === undefined
      ? element.localName
      : `.${element.classList[0]}`;
  const sidesOf = (element: Element): Sides => {
    const { left, top, right, bottom } = element.getBoundingClientRect();
    return [left, top, right, bottom];
  };
  // How far each side of `inner` lies inside `outer`.
  const gapsOf = (inner: Sides, outer: Sides) =>
    names.map((_, side) =>
      side < 2
        ? (inner[side] ?? 0) - (outer[side] ?? 0)
        : (outer[side] ?? 0) - (inner[side] ?? 0),
    );
  const isSeen = (colour: string) =>
    colour !== "transparent" && !/^rgba.*, 0\)$|\/ 0\)$/.test(colour);

  const ringOf = (element: Element, pseudo?: "::before" | "::after") => {
    const style = getComputedStyle(element, pseudo);
    const width = px(style.outlineWidth);
    if (
      style.outlineStyle === "none" ||
      width === 0 ||
      !isSeen(style.outlineColor) ||
      (pseudo !== undefined && /^(?:none|normal)$/.test(style.content))
    )
      return undefined;
    let box = sidesOf(element);
    if (pseudo !== undefined && style.position === "absolute") {
      const own = getComputedStyle(element);
      if (own.position === "static") return undefined;
      const left = box[0] + px(own.borderLeftWidth) + px(style.left);
      const top = box[1] + px(own.borderTopWidth) + px(style.top);
      box = [left, top, left + px(style.width), top + px(style.height)];
    }
    const reach = width + px(style.outlineOffset);
    return [
      box[0] - reach,
      box[1] - reach,
      box[2] + reach,
      box[3] + reach,
    ] as const;
  };
  // Of `48px` or `min(48px, 20%)`; `auto` is nothing.
  const least = (length: string, whole: number) => {
    const all = [...length.matchAll(/([\d.]+)(px|%)/g)].map(
      ([, amount, unit]) => Number(amount) * (unit === "%" ? whole / 100 : 1),
    );
    return all.length === 0 ? 0 : Math.min(...all);
  };
  const ringAround = (control: Element) => {
    const near = [control, ...control.querySelectorAll("*")];
    for (let at = control; near.length < 200 && at.parentElement;) {
      at = at.parentElement;
      near.push(at, ...at.children);
      if (at.matches("[data-example], form, .ui-card")) break;
    }
    for (const each of near)
      for (const pseudo of [undefined, "::before", "::after"] as const) {
        const ring = ringOf(each, pseudo);
        if (ring !== undefined) return { ring, drawn: each };
      }
    return undefined;
  };
  // A tinted ground, a line or a shadow: what the eye takes for the edge of a box.
  const isDrawn = (element: Element) => {
    const style = getComputedStyle(element);
    if (style.boxShadow !== "none") return true;
    if (px(style.borderTopWidth) > 0 && px(style.borderLeftWidth) > 0)
      return isSeen(style.borderTopColor);
    if (!isSeen(style.backgroundColor)) return false;
    for (let at = element.parentElement; at; at = at.parentElement) {
      const behind = getComputedStyle(at).backgroundColor;
      if (isSeen(behind)) return behind !== style.backgroundColor;
    }
    return true;
  };

  // A ring that fades in would be measured on its way.
  const still = document.createElement("style");
  still.textContent =
    "*, ::before, ::after { transition: none !important; scroll-behavior: auto !important; }";
  document.head.append(still);
  for (const control of document.querySelectorAll<HTMLElement>(within)) {
    if (
      !control.matches(focusable) ||
      !control.isConnected ||
      control.tabIndex < 0 ||
      control.closest("[data-mochi-ok], [inert]") !== null ||
      !control.checkVisibility(shown)
    )
      continue;
    control.focus();
    if (document.activeElement !== control) continue;
    const around = ringAround(control);
    if (around === undefined) continue;
    const { ring, drawn } = around;
    const say = (how: string, side: number, by: number) =>
      found.add(
        `${nameOf(control)}: its focus ring ${how} ${names[side] ?? ""} (${by.toFixed(0)} px)`,
      );
    const own = sidesOf(drawn);
    // What scrolls goes up to the edges of its box and has its ring inside itself.
    const scrolls = /auto|scroll/.test(getComputedStyle(drawn).overflow);
    // Beyond the first box that cuts it along an axis, nothing of the ring is seen there.
    const isOpen = [true, true];
    let isBoxed = false;
    let placed = getComputedStyle(drawn).position;
    for (let at = drawn.parentElement; at; at = at.parentElement) {
      const style = getComputedStyle(at);
      // Cards of a wallet lie behind each other, and their rings with them.
      if (placed === "fixed" || style.clipPath !== "none") break;
      // What is out of the flow passes over the edges of boxes it is not placed by.
      if (placed === "absolute" && style.position === "static") continue;
      placed = style.position;
      const box = sidesOf(at);
      if (!isBoxed && isDrawn(at)) {
        const sides = gapsOf(own, box).map((gap) => Math.abs(gap) <= 1.5);
        // One that fills its box, or is a whole row of it, has the edge of the box for its own.
        const isWhole =
          (sides[0] === true && sides[2] === true) ||
          (sides[1] === true && sides[3] === true);
        isBoxed = !sides.every(Boolean);
        if (!isWhole && !scrolls)
          gapsOf(ring, box).forEach((gap, side) => {
            if (isOpen[side % 2] === true && gap < clear)
              say(`lies on the edge of ${nameOf(at)} at the`, side, gap);
          });
      }
      const inside: Sides = [
        box[0] + px(style.borderLeftWidth),
        box[1] + px(style.borderTopWidth),
        box[2] - px(style.borderRightWidth),
        box[3] - px(style.borderBottomWidth),
      ];
      const isPaint = /paint|strict|content/.test(style.contain);
      const gaps = gapsOf(ring, inside);
      for (const axis of [0, 1]) {
        const clips =
          isPaint ||
          (axis === 0 ? style.overflowX : style.overflowY) !== "visible";
        if (isOpen[axis] !== true || !clips) continue;
        isOpen[axis] = false;
        // One larger than what it is seen in, clear of the fades, is never there as a whole.
        const kept =
          axis === 0
            ? 0
            : least(style.scrollPaddingTop, at.clientHeight) +
              least(style.scrollPaddingBottom, at.clientHeight);
        const room = (inside[axis + 2] ?? 0) - (inside[axis] ?? 0) - kept;
        if ((own[axis + 2] ?? 0) - (own[axis] ?? 0) > room + 1) continue;
        for (const side of [axis, axis + 2])
          if ((gaps[side] ?? 0) < -0.5)
            say(`is cut by ${nameOf(at)} at the`, side, -(gaps[side] ?? 0));
      }
    }
    gapsOf(ring, [0, 0, innerWidth, innerHeight]).forEach((gap, side) => {
      if (isOpen[side % 2] === true && gap < -0.5)
        say("is cut by the window at the", side, -gap);
    });
  }
  still.remove();
  if (document.activeElement instanceof HTMLElement)
    document.activeElement.blur();
  return [...found];
}
