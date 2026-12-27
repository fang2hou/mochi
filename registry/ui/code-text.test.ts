import { expect, test } from "bun:test";
import {
  codeGroups,
  codeOf,
  pasteCode,
  placeUnder,
  wholeCodeOf,
} from "./code-text";

test("a code is taken out of what was typed or copied", () => {
  expect(codeOf("482 913", "numeric", 6)).toBe("482913");
  expect(codeOf("４８２－９１３", "numeric", 6)).toBe("482913");
  expect(codeOf("Code: 482913.", "numeric", 6)).toBe("482913");
  expect(codeOf("K7Q-2ZP", "alphanumeric", 6)).toBe("K7Q2ZP");
  expect(codeOf("4829137", "numeric", 6)).toBe("482913");
});

test("a copied text is a code only when nothing is missing or left over", () => {
  expect(wholeCodeOf(" 482-913\n", "numeric", 6)).toBe("482913");
  expect(wholeCodeOf("4829", "numeric", 6)).toBeUndefined();
  expect(wholeCodeOf("0312345678", "numeric", 6)).toBeUndefined();
  expect(wholeCodeOf("", "numeric", 6)).toBeUndefined();
});

test("a whole code replaces the one that was begun", () => {
  expect(pasteCode("12", 2, 2, "482913", 6)).toEqual({
    code: "482913",
    caret: 6,
  });
  expect(pasteCode("1256", 2, 2, "34", 6)).toEqual({
    code: "123456",
    caret: 4,
  });
});

test("the groups have room for every character", () => {
  expect(codeGroups(6)).toEqual([3, 3]);
  expect(codeGroups(4)).toEqual([4]);
  expect(codeGroups(8, [4])).toEqual([4, 4]);
  expect(codeGroups(5, [3, 3])).toEqual([3, 2]);
});

test("a press belongs to the box under it, and beyond the last one to the end", () => {
  const ends = [40, 86, 132, 178];
  expect([20, 40, 60, 110, 177, 300].map((x) => placeUnder(x, ends))).toEqual([
    0, 1, 1, 2, 3, 4,
  ]);
});
