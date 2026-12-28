import { expect, test } from "bun:test";
import { acting } from "./acting";
import { mostFrames } from "./film";
import { track } from "./springs";
import { wording } from "./wording";

test("a loop ends where it begins", () => {
  const value = track(2, 1, [
    [0.5, 0, { pull: 24, calm: 0.4 }],
    [1.2, 1, { pull: 24, calm: 0.4 }],
  ]);
  expect(Math.abs(value(1.999) - value(0))).toBeLessThan(0.002);
});

test("each reaction keeps to the limit of pictures and begins with its word at rest", () => {
  for (const { beats } of [...acting, ...wording]) {
    expect(beats.length).toBeLessThanOrEqual(mostFrames);
    expect(beats[0]).toBeGreaterThanOrEqual(80);
  }
});
