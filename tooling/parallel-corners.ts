// Runs in the page: names the controls close to a round corner whose own corner is not parallel to it. On wish any button
// counts, also one that is not of ours.
export function unparallelCorners(isAnyButton: boolean): string[] {
  const allowed = 2.5;
  // Further in than any control of a holder, a corner belongs to the control alone.
  const near = 8;
  // A button or a field in the corner of a card shows it from further away.
  const nearInCard = 12;
  const inCard = ":is(.ui-button, .ui-icon-button, .ui-field-box)";
  // It is a row of 36 px that grows, and keeps the corners of the row.
  const growing = ".ui-agent-field";
  const own =
    ".ui-press, .ui-touch, .ui-holder, .ui-badge, .ui-selection-indicator";
  const pieces = `:is(${own}${isAnyButton ? ", button, [role='button']" : ""}):not([role='radio'], [role='checkbox'], [role='switch'])`;
  const corners = [
    ["left", "top", "borderTopLeftRadius"],
    ["right", "top", "borderTopRightRadius"],
    ["right", "bottom", "borderBottomRightRadius"],
    ["left", "bottom", "borderBottomLeftRadius"],
  ] as const;
  const shown = { opacityProperty: true, visibilityProperty: true };
  const growthOfSquircles = Number.parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue(
      "--squircle-offset",
    ),
  );
  const isSquircle = (element: Element) =>
    /squircle|superellipse\(2\)/.test(
      getComputedStyle(element).getPropertyValue("corner-top-left-shape"),
    );

  const isSeen = (colour: string) =>
    colour !== "transparent" && !/[,/] 0\)$/.test(colour);
  const measured = (element: Element) => {
    const style = getComputedStyle(element);
    const box = element.getBoundingClientRect();
    const most = Math.min(box.width, box.height) / 2;
    const scene = element.closest<HTMLElement>(".pv-scene");
    const scale =
      scene === null
        ? 1
        : scene.getBoundingClientRect().width / scene.offsetWidth;
    return {
      box,
      most,
      radii: corners.map(([, , name]) =>
        Math.min(Number.parseFloat(style[name]) * scale, most),
      ),
      pressed: style.cursor === "pointer",
      painted:
        isSeen(style.backgroundColor) ||
        style.boxShadow !== "none" ||
        (Number.parseFloat(style.borderTopWidth) > 0 &&
          isSeen(style.borderTopColor)),
    };
  };
  const known = new Map<Element, ReturnType<typeof measured>>();
  const measure = (element: Element) => {
    const drawn = known.get(element) ?? measured(element);
    known.set(element, drawn);
    return drawn;
  };
  const holderOf = (element: Element) => {
    for (let at = element.parentElement; at; at = at.parentElement) {
      const drawn = measure(at);
      if (drawn.painted && drawn.radii.some((radius) => radius > 0))
        return { at, ...drawn };
    }
    return undefined;
  };

  const found = [...document.querySelectorAll(pieces)].flatMap((piece) => {
    // What is not shown yet may be drawn smaller than it will be.
    if (!piece.checkVisibility(shown)) return [];
    if (piece.closest("[data-mochi-ok]") !== null) return [];
    const inner = measure(piece);
    const outer = holderOf(piece);
    if (outer === undefined || !(inner.painted || inner.pressed)) return [];
    // Two circles grow by the distance itself, and a circle around a squircle has no parallel at all.
    const isDrawnSo = isSquircle(piece);
    if (isDrawnSo !== isSquircle(outer.at)) return [];
    const growth = isDrawnSo ? growthOfSquircles : 1;
    const gap = (side: "left" | "right" | "top" | "bottom") =>
      Math.abs(inner.box[side] - outer.box[side]);
    // In the middle of a row it stands in no corner.
    const isInCorner =
      inner.painted &&
      piece.matches(inCard) &&
      !outer.at.matches(growing) &&
      Math.abs(gap("top") - gap("bottom")) > 1;
    const reach = isInCorner ? nearInCard : near;
    const isWide = isInCorner && Math.abs(gap("left") - gap("right")) <= 1;
    return corners.flatMap(([side, edge], index) => {
      const radius = inner.radii[index] ?? 0;
      const around = outer.radii[index] ?? 0;
      const across = gap(side);
      const along = gap(edge);
      if (radius === 0 || around === 0) return [];
      if (Math.max(across, along) > reach) return [];
      if (Math.abs(across - along) > 1)
        return isWide
          ? [
              `.${piece.classList.value} in .${outer.at.classList.value}: ${across.toFixed(1)} px to the side, ${along.toFixed(1)} px to the ${edge}`,
            ]
          : [];
      const distance = (across + along) / 2;
      const parallel = Math.max(0, around - distance * growth);
      // No corner is rounder than half the height of its box.
      const wanted = Math.min(parallel, inner.most);
      return Math.abs(radius - wanted) > allowed
        ? [
            `.${piece.classList.value} in .${outer.at.classList.value}: a corner of ${radius.toFixed(1)} px, parallel is ${wanted.toFixed(1)} px`,
          ]
        : [];
    });
  });
  return [...new Set(found)];
}
