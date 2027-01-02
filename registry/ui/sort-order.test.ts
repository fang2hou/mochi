import { expect, test } from "bun:test";
import { orderAfter, placeNear, topsIn } from "./sort-order";

const free = [false, false, false, false];

test("a row goes to its new place and a fixed one keeps its own", () => {
  expect(orderAfter(free, 0, 2)).toEqual([1, 2, 0, 3]);
  expect(orderAfter(free, 3, 1)).toEqual([0, 3, 1, 2]);
  expect(orderAfter([false, true, false, false], 0, 2)).toEqual([2, 1, 0, 3]);
});

test("rows of different heights close up around the moved one", () => {
  expect(topsIn([1, 2, 0], [40, 60, 100], 8)).toEqual([176, 0, 68]);
});

test("a row takes a place once it is nearer to it than to its own", () => {
  const heights = [40, 100, 40];
  const fixed = [false, false, false];
  expect(placeNear(53, 0, fixed, heights, 8)).toBe(0);
  expect(placeNear(55, 0, fixed, heights, 8)).toBe(1);
  expect(placeNear(900, 0, fixed, heights, 8)).toBe(2);
});
