// Runs in the page: names the buttons whose tooltip would lie below the line of a surface around them, for a box in
// between keeps its layers to itself.
export function buriedTooltips(): string[] {
  // One that fades in does so for a moment only.
  const isMoving = (element: Element) =>
    element
      .getAnimations()
      .some(
        ({ playState }) => playState === "running" || playState === "paused",
      );
  const keepsLayers = (element: Element) => {
    const style = getComputedStyle(element);
    return (
      Number(style.zIndex) <= 0 ||
      (style.zIndex === "auto" &&
        (style.isolation === "isolate" ||
          style.position === "fixed" ||
          style.position === "sticky" ||
          style.opacity !== "1" ||
          style.transform !== "none" ||
          style.scale !== "none" ||
          style.translate !== "none" ||
          style.filter !== "none" ||
          style.mixBlendMode !== "normal" ||
          /transform|opacity|scale|translate/.test(style.willChange)))
    );
  };
  // It cuts the tooltip off before it comes to the line.
  const cuts = (element: Element) =>
    getComputedStyle(element).overflowY !== "visible";
  const found = new Set<string>();
  for (const button of document.querySelectorAll(
    "[data-tooltip]:not([inert] *)",
  )) {
    let box: Element | undefined;
    for (
      let each = button.parentElement;
      each !== null && !cuts(each);
      each = each.parentElement
    ) {
      if (box !== undefined && each.classList.contains("ui-lined")) {
        found.add(
          `The tooltip of .${button.classList[0]} "${button.getAttribute("data-tooltip")}" lies below the line of .${each.classList[0]}: .${box.classList[0] ?? box.tagName} keeps its layers to itself`,
        );
        break;
      }
      if (keepsLayers(each) && !isMoving(each)) box ??= each;
    }
  }
  return [...found];
}
