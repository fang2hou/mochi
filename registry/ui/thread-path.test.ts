import { expect, test } from "bun:test";
import { pathsOfChange, pathToSource } from "./thread-path";

test("a thread runs out to the margin and in again", () => {
  expect(
    pathToSource(
      { left: 40, right: 200, foot: 20 },
      { left: 60, right: 120, foot: 100 },
      6,
    ),
  ).toBe("M200 20H14q-8 0 -8 8V92q0 8 8 8H120");
});

test("a source close by gets a smaller bend", () => {
  expect(
    pathToSource(
      { left: 0, right: 50, foot: 20 },
      { left: 0, right: 40, foot: 12 },
      6,
    ),
  ).toBe("M50 20H10q-4 0 -4 -4V16q0 -4 4 -4H40");
});

test("a change goes both ways from where it begins", () => {
  const paths = pathsOfChange(
    [
      { left: 20, middle: 100 },
      { left: 20, middle: 40 },
      { left: 20, middle: 200 },
      { left: 20, middle: 300 },
    ],
    6,
  );
  expect(paths).toHaveLength(2);
  expect(paths[0]).toContain("V48");
  expect(paths[1]).toContain("V292");
  expect(paths[1]?.match(/M/g)).toHaveLength(3);
});

test("a narrow margin gets a smaller bend", () => {
  expect(
    pathsOfChange(
      [
        { left: -3, middle: 20 },
        { left: -3, middle: 80 },
      ],
      -9,
    ),
  ).toEqual(["M-3 20H-3q-6 0 -6 6V74M-9 74q0 6 6 6H-3"]);
});

test("a change that reaches nothing else draws nothing", () => {
  expect(pathsOfChange([{ left: 20, middle: 100 }], 6)).toEqual([]);
});
