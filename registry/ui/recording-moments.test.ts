import { expect, test } from "bun:test";
import { shareOf, wavePath, wordsAt } from "./recording-moments";

test("the words of a moment are the last that have begun", () => {
  const words = [
    { start: 1000, text: "a" },
    { start: 4000, text: "b" },
  ];
  expect(wordsAt(words, 0)).toBe(-1);
  expect(wordsAt(words, 1000)).toBe(0);
  expect(wordsAt(words, 3999)).toBe(0);
  expect(wordsAt(words, 9000)).toBe(1);
});

test("a place outside the recording lies at its end", () => {
  expect(shareOf(-5, 100)).toBe(0);
  expect(shareOf(150, 100)).toBe(1);
  expect(shareOf(5, 0)).toBe(0);
});

test("the wave is flat where nothing was understood", () => {
  expect(wavePath([1, 1], 1000, [{ start: 600, end: 900 }])).toBe(
    "M25.00 6.0V94.0M75.00 49.0V51.0",
  );
});
