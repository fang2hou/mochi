import { expect, test } from "bun:test";
import { besideOf } from "./beside";

const box = (left: number, width: number, top: number) => ({
  left,
  right: left + width,
  top,
});

const boxes = [
  box(0, 60, 0),
  box(62, 60, 0),
  box(124, 80, 0),
  box(0, 100, 36),
  box(102, 60, 36),
];

test("the arrows go through names that wrap into rows", () => {
  expect(besideOf(boxes, undefined, "down")).toBe(0);
  expect(besideOf(boxes, undefined, "up")).toBe(4);
  expect(besideOf(boxes, 2, "right")).toBe(3);
  expect(besideOf(boxes, 2, "down")).toBe(4);
  expect(besideOf(boxes, 3, "up")).toBe(0);
  expect(besideOf(boxes, 4, "down")).toBe(4);
  expect(besideOf([], undefined, "down")).toBeUndefined();
});
