import { expect, test } from "bun:test";
import { cutsOf, offsetOf, placeOf, stopsOf, viewOf } from "./carousel-stops";

const frame = { count: 8, itemWidth: 200, gap: 12, peek: 32 };

test("as many items stand side by side as there is room for", () => {
  expect(viewOf({ ...frame, room: 340 }).perView).toBe(1);
  expect(viewOf({ ...frame, room: 760 }).perView).toBe(3);
  expect(viewOf({ ...frame, room: 760, itemWidth: undefined }).perView).toBe(1);
});

test("nothing peeks where all items are in view", () => {
  expect(viewOf({ ...frame, room: 760, count: 3 }).peek).toBe(0);
});

test("the last stop ends with the last item, and the place goes evenly to it", () => {
  const way = { step: 200, most: 960, stops: stopsOf(8, 3) };
  expect(way.stops).toBe(6);
  expect(offsetOf(5, way)).toBe(960);
  expect(placeOf(300, way)).toBe(1.5);
  expect(placeOf(960, way)).toBe(5);
  for (let index = 0; index < way.stops; index++)
    expect(placeOf(offsetOf(index, way), way)).toBeCloseTo(index);
});

test("only an edge that cuts an item says so", () => {
  const row = { step: 212, gap: 12, room: 668, count: 6 };
  expect(cutsOf(0, row)).toEqual([0, 44]);
  expect(cutsOf(212, row)).toEqual([0, 44]);
  expect(cutsOf(100, row)).toEqual([100, 68]);
  expect(cutsOf(592, row)).toEqual([44, 0]);
  expect(cutsOf(-30, row)).toEqual([0, 44]);
  expect(cutsOf(424, { ...row, room: 200 })).toEqual([0, 0]);
  expect(cutsOf(0, { ...row, count: 2 })).toEqual([0, 0]);
});
