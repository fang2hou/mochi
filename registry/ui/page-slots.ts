// A page by its number, or a gap that stands for the pages between its neighbours.
export type PageSlot = number | "back" | "forward";

const range = (from: number, to: number): readonly number[] =>
  Array.from(
    { length: Math.max(0, to - from + 1) },
    (_, index) => from + index,
  );

// The first and the last page, the current one with its neighbours, and a gap on either side. There are as many slots on
// every page, so the row is as wide on the first page as in the middle.
export function pageSlots(
  page: number,
  count: number,
  siblings = 1,
): readonly PageSlot[] {
  const slots = 2 * siblings + 5;
  if (count <= slots) return range(1, count);
  // At either end the numbers take the place of the gap that is not needed.
  const run = slots - 2;
  if (page <= run - siblings) return [...range(1, run), "forward", count];
  if (page > count - run + siblings)
    return [1, "back", ...range(count - run + 1, count)];
  return [
    1,
    "back",
    ...range(page - siblings, page + siblings),
    "forward",
    count,
  ];
}

export const clampPage = (page: number, count: number): number =>
  Math.min(Math.max(1, page), Math.max(1, count));
