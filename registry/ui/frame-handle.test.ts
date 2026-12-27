import { expect, test } from "bun:test";
import { caught, cornerLine, followed } from "./frame-handle";

test("a common size catches softly and without a leap", () => {
  expect(caught(323, [320])).toBe(320);
  expect(caught(332, [320])).toBe(332);
  expect(caught(300, [320])).toBe(300);
  let before = caught(300, [320]);
  for (let wanted = 300; wanted <= 340; wanted += 0.5) {
    const now = caught(wanted, [320]);
    expect(now - before).toBeGreaterThanOrEqual(0);
    expect(now - before).toBeLessThan(1);
    before = now;
  }
});

test("a frame in the middle of its room follows the hand with both ends", () => {
  expect(followed(50, 100)).toBe(0.5);
  expect(followed(-100, 100)).toBe(-1);
  expect(followed(0, 100)).toBe(1);
});

test("the line keeps to the corner and is the same on both sides", () => {
  const points = cornerLine(40, 30, 4, 30, 5)
    .line.slice(1)
    .split("L")
    .map((point) => point.split(" ").map(Number));
  const [first, last] = [points[0], points.at(-1)];
  expect(first?.[0]).toBeCloseTo(last?.[1] ?? 0, 1);
  for (const [x = 0, y = 0] of points)
    expect(((x - 10) / 30) ** 4 + ((y - 10) / 30) ** 4).toBeCloseTo(1, 2);
});
