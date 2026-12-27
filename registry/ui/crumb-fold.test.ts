import { expect, test } from "bun:test";
import { foldCrumbs, noFold } from "./crumb-fold";

const path = (room: number, widths = [60, 80, 80, 80, 100]) =>
  foldCrumbs({ widths, more: 30, gap: 0, room, leastLast: 60 });

test("a path that fits stays whole", () => {
  expect(path(400)).toEqual(noFold);
});

test("as few pieces fold as it takes, from the second on", () => {
  expect(path(399)).toEqual({ from: 1, to: 2 });
  expect(path(300)).toEqual({ from: 1, to: 3 });
  expect(path(160)).toEqual({ from: 1, to: 4 });
});

test("the first one folds last, and the last one never", () => {
  expect(path(140)).toEqual({ from: 0, to: 4 });
});

test("a path of two cuts its last name before its first one folds", () => {
  expect(path(130, [60, 200])).toEqual(noFold);
  expect(path(100, [60, 200])).toEqual({ from: 0, to: 1 });
});
