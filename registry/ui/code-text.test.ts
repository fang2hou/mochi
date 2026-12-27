import { expect, test } from "bun:test";
import { codeGroups, codeOf, pasteCode } from "./code-text";

test("a code is taken out of what was typed or copied", () => {
  expect(codeOf("482 913", "numeric", 6)).toBe("482913");
  expect(codeOf("４８２－９１３", "numeric", 6)).toBe("482913");
  expect(codeOf("Code: 482913.", "numeric", 6)).toBe("482913");
  expect(codeOf("K7Q-2ZP", "alphanumeric", 6)).toBe("K7Q2ZP");
  expect(codeOf("4829137", "numeric", 6)).toBe("482913");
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
