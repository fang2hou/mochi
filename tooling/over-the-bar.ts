// Runs in the page: names what stays in view while its page scrolls and stands on the bar of the page, or passes over it
// instead of below it, and a fade that stays where the bar was.
export async function overTheBar(selector: string): Promise<string[]> {
  const bar = document.querySelector(selector);
  if (bar === null) return [];
  const scrollerOf = (element: Element) => {
    let each = element.parentElement;
    while (
      each !== null &&
      /^(?:visible|clip)$/.test(getComputedStyle(each).overflowY)
    )
      each = each.parentElement;
    return each;
  };
  const scroller = scrollerOf(bar);
  if (scroller === null) return [];
  const settled = () =>
    new Promise((done) =>
      requestAnimationFrame(() => requestAnimationFrame(done)),
    );
  // A bar without a height of its own is as high as what it holds.
  const boxOf = (element: Element) => {
    const own = element.getBoundingClientRect();
    return own.height > 1
      ? own
      : (element.firstElementChild ?? element).getBoundingClientRect();
  };
  const found: string[] = [];
  const before = scroller.scrollTop;
  for (const part of scroller.querySelectorAll("*")) {
    if (
      part === bar ||
      getComputedStyle(part).position !== "sticky" ||
      part.closest("[data-mochi-ok]") !== null
    )
      continue;
    // It would lie behind the bar, if it did not stay below.
    scroller.scrollTop = 0;
    scroller.scrollTop = boxOf(part).top - bar.getBoundingClientRect().top;
    await settled();
    const above = bar.getBoundingClientRect();
    const below = boxOf(part);
    const left = Math.max(above.left, below.left);
    const right = Math.min(above.right, below.right);
    const overlap = above.bottom - below.top;
    if (overlap <= 1 || right - left <= 1 || below.bottom <= above.top)
      continue;
    const hit = document.elementFromPoint(
      (left + right) / 2,
      above.bottom - overlap / 2,
    );
    // One whose box ends goes along with it, below the bar.
    const place =
      scroller.getBoundingClientRect().top +
      Number.parseFloat(getComputedStyle(part).top);
    const stays =
      scrollerOf(part) === scroller &&
      Math.abs(part.getBoundingClientRect().top - place) <= 1;
    if (stays || (hit !== null && part.contains(hit)))
      found.push(
        `.${part.classList[0] ?? part.localName}: ${stays ? "stays" : "passes"} over the bar of the page, ${overlap.toFixed(0)} px`,
      );
  }
  // The bar may have gone with what it belongs to, and a fade that made room for it would lie over what comes after.
  scroller.scrollTop = scroller.scrollHeight;
  await settled();
  const fade = scroller.parentElement?.querySelector(
    ":scope > .ui-scroll-area__fade--top",
  );
  if (fade && fade.closest("[data-mochi-ok]") === null) {
    const begins =
      fade.getBoundingClientRect().top +
      Number.parseFloat(getComputedStyle(fade).paddingTop);
    const gap =
      begins -
      Math.max(
        scroller.getBoundingClientRect().top,
        bar.getBoundingClientRect().bottom,
      );
    if (gap > 1)
      found.push(
        `.${fade.classList[0]}: begins ${gap.toFixed(0)} px below the bar at the end of the page`,
      );
  }
  scroller.scrollTop = before;
  return found;
}
