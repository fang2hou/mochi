import { expect, test } from "bun:test";
import { headingAt, inHundredths, readAt, shareRead } from "./reading-place";

const height = 600;
const most = 1400;
const tops = [0, 900, 1700, 1800, 1900, 1960];

const currentAt = (scrolled: number) =>
  headingAt(tops, readAt({ scrolled, most, height }));

test("every heading has its turn, also the short sections at the end", () => {
  const seen = Array.from({ length: most + 1 }, (_, at) => currentAt(at));
  expect(new Set(seen)).toEqual(new Set([0, 1, 2, 3, 4, 5]));
  expect(seen).toEqual(seen.toSorted((a, b) => a - b));
  expect(seen[most]).toBe(5);
});

test("a page that does not scroll is read from its beginning", () => {
  expect(readAt({ scrolled: 0, most: 0, height })).toBe(200);
  expect(headingAt([300], 200)).toBe(-1);
});

test("the share is that of the text and not of the page", () => {
  const view = (scrolled: number) => ({ scrolled, most, height });
  expect(shareRead(view(0), 200, 1400)).toBe(0);
  expect(shareRead(view(500), 200, 1400)).toBe(0.5);
  expect(shareRead(view(900), 200, 1400)).toBe(1);
  expect(shareRead(view(0), 0, 400)).toBe(1);
});

test("a figure says that all is read at the end and not before", () => {
  expect([0, 0.996, 0.9996, 1].map(inHundredths)).toEqual([0, 0.99, 1, 1]);
});
