// In the page: what has no room in the open sidebar. The switch between its two sides, and rows that are higher than one
// line, cut, or without the English name that others have.
export function unevenSideRows(): readonly string[] {
  const rows = [
    ...document.querySelectorAll<HTMLElement>(
      ".ui-sidebar :is(.ui-sidebar__item, .pv-side-group__button)",
    ),
  ].filter((row) => row.closest(".pv-picture") === null);
  const [first] = rows;
  const sides = [
    ...document.querySelectorAll(".pv-side-switch .ui-segmented__item"),
  ];
  if (first === undefined) return ["The sidebar has no rows"];
  const seen = rows.flatMap((row) => {
    const code = row.querySelector("code");
    if (code === null) return [];
    const words = row.querySelector(".ui-sidebar__words");
    const isCut =
      code.getBoundingClientRect().top >=
      (words ?? row).getBoundingClientRect().bottom;
    return [{ row, isShown: getComputedStyle(code).opacity !== "0", isCut }];
  });
  const areShown = seen.some(({ isShown }) => isShown);
  return [
    ...(sides.length !== 2 ||
    sides.some((side) => {
      const words = side.querySelector(".ui-bold-room");
      return words === null || words.scrollWidth > side.clientWidth - 8;
    })
      ? ["The sidebar has no room for the names of its two sides"]
      : []),
    ...rows.flatMap((row) => {
      const label = row.querySelector(
        ".ui-sidebar__label, .pv-side-group__label",
      );
      return row.offsetHeight !== first.offsetHeight ||
        (label !== null && label.scrollWidth > label.clientWidth)
        ? [`The sidebar has no room for "${row.textContent}"`]
        : [];
    }),
    ...seen.flatMap(({ row, isShown, isCut }) =>
      isShown !== areShown || (isShown && isCut)
        ? [`The sidebar leaves out the English name of "${row.textContent}"`]
        : [],
    ),
  ];
}
