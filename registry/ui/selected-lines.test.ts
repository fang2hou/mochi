import { expect, test } from "bun:test";
import { linesOf, roundCornersOf } from "./selected-lines";

const line = (left: number, right: number, top: number) => ({
  left,
  right,
  top,
  bottom: top + 24,
});

test("pieces of one line become one, a smaller word in it too", () => {
  const small = { left: 40, right: 60, top: 5, bottom: 21 };
  expect(linesOf([line(0, 40, 0), small, line(0, 30, 24)])).toEqual([
    line(0, 60, 0),
    line(0, 30, 24),
  ]);
});

test("a corner is round only where the next line leaves the edge", () => {
  const first = line(50, 200, 0);
  const second = line(0, 200, 24);
  expect(roundCornersOf(first, undefined, second)).toEqual([
    true,
    true,
    false,
    false,
  ]);
  expect(roundCornersOf(second, first)).toEqual([true, false, true, true]);
});

test("lines that only meet beside each other or stand apart keep all corners", () => {
  const all = [true, true, true, true];
  expect(roundCornersOf(line(150, 200, 0), undefined, line(0, 60, 24))).toEqual(
    all,
  );
  expect(roundCornersOf(line(0, 60, 0), undefined, line(0, 60, 40))).toEqual(
    all,
  );
});
