import { expect, test } from "bun:test";
import {
  commonTimes,
  drawnIn,
  hourElsewhere,
  isNightHour,
  missingAt,
  placedIn,
  stretchesOf,
} from "./availability-times";

const at = (hour: number, minute = 0) =>
  new Date(2027, 0, 26, hour, minute).getTime();
const range = (from: number, to: number) => ({ start: at(from), end: at(to) });
const day = range(9, 19);
const people = [
  { id: "a", name: "A", busy: [range(9, 11), range(13, 14)] },
  { id: "b", name: "B", busy: [range(10, 12)] },
  { id: "c", name: "C", busy: [range(14, 19)], loading: true },
];

test("a day falls into stretches in which the same people are missing", () => {
  expect(stretchesOf(people, day)).toEqual([
    { ...range(9, 10), missing: ["a"] },
    { ...range(10, 11), missing: ["a", "b"] },
    { ...range(11, 12), missing: ["b"] },
    { ...range(12, 13), missing: [] },
    { ...range(13, 14), missing: ["a"] },
    { ...range(14, 19), missing: [] },
  ]);
});

test("only what is long enough is a time for all", () => {
  expect(commonTimes(people, day, 60)).toEqual([range(12, 13), range(14, 19)]);
  expect(commonTimes(people, day, 90)).toEqual([range(14, 19)]);
});

test("whoever is busy for a part of the time is missing", () => {
  expect(missingAt(people, { start: at(12, 30), end: at(13, 30) })).toEqual([
    "a",
  ]);
  expect(missingAt(people, range(12, 13))).toEqual([]);
});

test("a time snaps to 15 minutes and stays within the hours shown", () => {
  expect(placedIn(day, at(12, 20), 3_600_000)).toEqual({
    start: at(12, 15),
    end: at(13, 15),
  });
  expect(placedIn(day, at(18, 50), 3_600_000)).toEqual(range(18, 19));
  expect(drawnIn(day, at(11, 10), at(10, 20))).toEqual({
    start: at(10, 15),
    end: at(11, 15),
  });
});

test("another clock says which hours are night", () => {
  expect(hourElsewhere(8, -8 * 60)).toBe(0);
  expect(hourElsewhere(20, 5 * 60)).toBe(1);
  expect([6, 7, 21, 22].map(isNightHour)).toEqual([true, false, false, true]);
});
