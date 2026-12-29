import { expect, test } from "bun:test";
import {
  endAfter,
  endOfLength,
  endsAfter,
  isFree,
  movedIndex,
  startOfLength,
  typedMinutes,
} from "./time-slots";

test("moves by one slot and by an hour, and stops at the ends", () => {
  expect(movedIndex("ArrowUp", 0, 96)).toBe(0);
  expect(movedIndex("PageDown", 2, 96)).toBe(6);
  expect(movedIndex("PageDown", 94, 96)).toBe(95);
  expect(movedIndex("a", 2, 96)).toBeUndefined();
});

const hours = {
  step: 30,
  min: "09:00",
  max: "18:00",
  unavailable: (time: string) => time >= "12:00" && time < "13:00",
};

test("keeps the length of a range, or as much of it as is free", () => {
  expect(endOfLength(10 * 60, 90, hours)).toBe(11 * 60 + 30);
  expect(endOfLength(11 * 60, 90, hours)).toBe(12 * 60);
  expect(endOfLength(12 * 60, 90, hours)).toBeUndefined();
  expect(endOfLength(17 * 60, 90, hours)).toBe(18 * 60);
  expect(startOfLength(14 * 60, 90, hours)).toBe(13 * 60);
});

test("takes an end that is not after the start for one on the next day", () => {
  expect(endAfter(22 * 60, 6 * 60)).toBe(30 * 60);
  expect(endsAfter(22 * 60, { step: 15 }).at(-1)).toBe(45 * 60 + 45);
  expect(isFree(22 * 60, 30 * 60, { step: 15 })).toBe(true);
  expect(isFree(17 * 60, 33 * 60, hours)).toBe(false);
});

test("reads a time as people type it", () => {
  expect(
    ["9", "930", "1030", "9:30", "９時３０分", "2:30 pm"].map(typedMinutes),
  ).toEqual([540, 570, 630, 570, 570, 870]);
  expect(["", "abc", "2570", "9:75"].map(typedMinutes)).toEqual([
    undefined,
    undefined,
    undefined,
    undefined,
  ]);
});
