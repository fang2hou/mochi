import { expect, test } from "bun:test";
import { shiftBetween } from "./sidebar-inset";

test("a column in the middle goes half the way of the edge", () => {
  const wide = { start: 280, width: 704 };
  expect(shiftBetween(wide, { start: 148, width: 704 })).toBe(-132);
});

test("what stands at the start stays, and what stands at the end goes the whole way", () => {
  const title = { start: 16, width: 67 };
  expect(shiftBetween(title, title)).toBe(0);
  const button = { start: 1212, width: 36 };
  expect(shiftBetween(button, { start: 948, width: 36 })).toBe(-264);
});

test("a line that is centred in a box of another width is held in its middle", () => {
  const wide = { start: 16, width: 1232 };
  const narrow = { start: 16, width: 968 };
  expect(shiftBetween(wide, narrow)).toBe(0);
  expect(shiftBetween(wide, narrow, true)).toBe(-132);
});
