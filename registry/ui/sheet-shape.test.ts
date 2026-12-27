import { expect, test } from "bun:test";
import {
  endsOfView,
  pastTheLine,
  sheetShape,
  upToTheLine,
} from "./sheet-shape";

const row = (left: number, right: number, top: number, bottom: number) => ({
  left,
  right,
  top,
  bottom,
});

test("one row has four round corners", () => {
  expect(sheetShape([row(0, 100, 0, 40)], 10)).toBe(
    "M90 0Q100 0 100 10L100 30Q100 40 90 40L10 40Q0 40 0 30L0 10Q0 0 10 0Z",
  );
});

test("a narrower first line adds one corner that turns inwards", () => {
  const shape = sheetShape([row(40, 100, 0, 20), row(0, 100, 20, 80)], 8);
  expect(shape.match(/Q/g)).toHaveLength(6);
  expect(shape).toContain("Q40 20 40 12");
});

test("a sheet ends below the line it would cut, and only then", () => {
  const lines = [
    { top: 100, bottom: 118 },
    { top: 128, bottom: 146 },
  ];
  expect(pastTheLine(110, lines, 4)).toBe(12);
  expect(pastTheLine(123, lines, 4)).toBe(0);
  expect(pastTheLine(300, lines, 4)).toBe(0);
});

test("a sheet without more room ends above the line it would cut", () => {
  const lines = [
    { top: 100, bottom: 118 },
    { top: 128, bottom: 146 },
  ];
  expect(upToTheLine(135, lines, 4)).toBe(124);
  expect(upToTheLine(110, lines, 4)).toBe(96);
  expect(upToTheLine(200, lines, 4)).toBe(200);
});

test("a text has the same ends wherever it is scrolled to", () => {
  const ends = (scrollTop: number) => {
    const { top, bottom } = endsOfView([
      { top: 100, bottom: 500, scrollTop, scrollRest: 600 - scrollTop },
      { top: 110, bottom: 490, scrollTop: 0, scrollRest: 0 },
    ]);
    return [top + scrollTop, bottom + scrollTop];
  };
  expect(ends(0)).toEqual([110, 1090]);
  expect(ends(250)).toEqual(ends(0));
  expect(ends(600)).toEqual(ends(0));
});
