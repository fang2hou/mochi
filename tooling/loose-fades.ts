// Runs in the page: names the scroll areas whose fades do not begin at the edge where their content is cut off, and those
// with nothing to scroll whose fades keep a layer, for which Safari loses the words of a field.
export async function looseFades(): Promise<string[]> {
  const allowed = 0.1;
  const areas = [...document.querySelectorAll(".ui-scroll-area")];
  // Reduced motion makes every change a very short transition, and the fades may be there before the content is. One in a
  // tile out of view may stand still for good, so the wait has an end.
  const isMoving = () =>
    areas.some((area) =>
      area
        .getAnimations({ subtree: true })
        .some((each) => each instanceof CSSTransition),
    );
  for (let frame = 0; frame < 60 && isMoving(); frame += 1)
    await new Promise(requestAnimationFrame);
  const layered = areas
    .filter(
      (area) =>
        !area.matches("[data-scrollable], [data-scrollable-x]") &&
        [...area.querySelectorAll(":scope > .ui-scroll-area__fade")].some(
          (fade) => getComputedStyle(fade).willChange === "opacity",
        ),
    )
    .map((area) => `${area.className}: a fade with nothing behind it`);
  const loose = areas.flatMap((area) => {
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
  return [...layered, ...loose];
}
