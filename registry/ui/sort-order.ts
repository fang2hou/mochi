// The rows of a list by the place each of them had before one was moved. A fixed one keeps its place, and the others
// take the places between.
export function orderAfter(
  fixed: readonly boolean[],
  from: number,
  to: number,
): readonly number[] {
  const free = freePlaces(fixed);
  const moving = free.filter((place) => place !== from);
  moving.splice(free.indexOf(to), 0, from);
  return fixed.map((isFixed, place) =>
    isFixed ? place : (moving.shift() ?? place),
  );
}

export const freePlaces = (fixed: readonly boolean[]): readonly number[] =>
  fixed.flatMap((isFixed, place) => (isFixed ? [] : [place]));

// How far from the top each row stands in this order, by the place it had before.
export function topsIn(
  order: readonly number[],
  heights: readonly number[],
  gap: number,
): readonly number[] {
  const tops: number[] = [];
  let top = 0;
  for (const row of order) {
    tops[row] = top;
    top += (heights[row] ?? 0) + gap;
  }
  return tops;
}

// The place whose row would stand nearest to where the held one is. Asked from the old order each time, so rows of
// different heights never change places to and fro under a hand that rests.
export function placeNear(
  top: number,
  from: number,
  fixed: readonly boolean[],
  heights: readonly number[],
  gap: number,
): number {
  let nearest = from;
  let least = Number.POSITIVE_INFINITY;
  for (const to of freePlaces(fixed)) {
    const there = topsIn(orderAfter(fixed, from, to), heights, gap)[from] ?? 0;
    const distance = Math.abs(there - top);
    if (distance < least) {
      least = distance;
      nearest = to;
    }
  }
  return nearest;
}
