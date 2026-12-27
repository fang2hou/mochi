import { expect, test } from "bun:test";
import { wholeWords } from "./whole-words";

test("a word marked in part is quoted whole", () => {
  expect(wholeWords("Today, two out of three", 1, 12)).toBe("Today, two out");
  expect(wholeWords("Today, two out of three", 6, 11)).toBe("two");
});
