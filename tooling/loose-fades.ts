// Runs in the page: names the scroll areas whose fades do not begin at the edge where their content is cut off.
export function looseFades(): string[] {
  const allowed = 0.1;
  return [...document.querySelectorAll(".ui-scroll-area")].flatMap((area) => {
    const edges = (["top", "bottom"] as const).flatMap((side) => {
      const fade = area.querySelector(
        `:scope > .ui-scroll-area__fade--${side}`,
      );
      const view = area.querySelector(
        ":scope > .ui-scroll-area__viewport, :scope > .ui-scroll-area__lane > .ui-scroll-area__viewport",
      );
      if (!fade?.getClientRects().length || !view) return [];
      const off =
        fade.getBoundingClientRect()[side] - view.getBoundingClientRect()[side];
      return Math.abs(off) > allowed ? [`${side} ${off.toFixed(2)} px`] : [];
    });
    return edges.length > 0
      ? [
          `${area.className}: fades off the edge of the content, ${edges.join(", ")}`,
        ]
      : [];
  });
}
