import { expect, test } from "bun:test";
import { mostPoints, takeOff } from "./order-sums";

test("each takes from what is left", () => {
  expect(takeOff(4800, [500, 1240, 5000])).toEqual([
    { off: 500, left: 4300 },
    { off: 1240, left: 3060 },
    { off: 3060, left: 0 },
  ]);
});

test("cents add up", () => {
  expect(takeOff(48.1, [0.1, 12.35])).toEqual([
    { off: 0.1, left: 48 },
    { off: 12.35, left: 35.65 },
  ]);
});

test("no more points than there are or are needed, in whole steps", () => {
  expect(mostPoints(4800, { balance: 1240, worth: 1 })).toBe(1240);
  expect(mostPoints(800, { balance: 1240, worth: 1, step: 100 })).toBe(800);
  expect(mostPoints(9.5, { balance: 2360, worth: 0.01, step: 100 })).toBe(900);
});
