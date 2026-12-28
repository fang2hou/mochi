import { expect, test } from "bun:test";
import {
  arcOf,
  daysThatFit,
  type ChartLook,
  departureOf,
  mixLooks,
  nameStep,
  pathsOf,
  spansOf,
  ticksOf,
} from "./chart-shape";

const look = (points: Readonly<Record<string, number | null>>): ChartLook => ({
  low: 0,
  high: 10,
  points: Object.entries(points).map(([key, value], index, all) => ({
    key,
    x: all.length > 1 ? index / (all.length - 1) : 0.5,
    values: [value],
  })),
});

test("the scale goes in round steps around all values", () => {
  expect(ticksOf(0, 87)).toEqual([0, 25, 50, 75, 100]);
  expect(ticksOf(-3, 7)).toEqual([-5, -2.5, 0, 2.5, 5, 7.5]);
  expect(ticksOf(0, 0)).toEqual([0, 0.25]);
  expect(ticksOf(0, 0.3).at(-1)).toBe(0.3);
});

test("a stack grows up and down from zero", () => {
  expect(spansOf([2, -1, 3, null], true)).toEqual([
    { from: 0, to: 2 },
    { from: 0, to: -1 },
    { from: 2, to: 5 },
    { from: 5, to: 5 },
  ]);
});

test("a missing value parts the line, and one alone is a dot", () => {
  const { line } = pathsOf(look({ a: 1, b: 2, c: null, d: 5 }), 0, false);
  expect(line.match(/M/g)).toHaveLength(2);
  expect(line.endsWith("h0.01")).toBe(true);
});

test("the curve never goes past a value", () => {
  const { line } = pathsOf(look({ a: 0, b: 10, c: 10, d: 0 }), 0, false);
  const heights = [...line.matchAll(/ (-?[\d.]+)/g)].map(([, y]) => Number(y));
  expect(heights.length).toBeGreaterThan(5);
  expect(line).not.toContain("-");
});

test("points go on from where they were, new ones come in beside them", () => {
  const next = look({ b: 4, c: 6, d: 8 });
  const from = departureOf(look({ a: 1, b: 2, c: 3 }), next, false);
  expect(from.points.map(({ x }) => x)).toEqual([0.5, 1, 1.5]);
  expect(from.points.map(({ values }) => values[0])).toEqual([2, 3, 3]);
  expect(mixLooks(from, next, 1)).toEqual(next);
});

test("a whole ring is still drawn", () => {
  expect(arcOf(0, 1, 90, 60)).toContain("A90 90 0 1 1");
});

test("a strip shows all days, whole months, or what fits", () => {
  expect([600, 540, 320, 100].map((room) => daysThatFit(90, room))).toEqual([
    90, 90, 30, 16,
  ]);
});

test("the last name of a line keeps clear of the one before", () => {
  expect(nameStep(30, 430, 40)).toBe(4);
  expect(nameStep(30, 430, 40, true)).toBe(5);
  expect(nameStep(1, 0, 40, true)).toBeGreaterThan(0);
});
