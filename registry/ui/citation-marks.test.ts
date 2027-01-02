import { expect, test } from "bun:test";
import { citedPieces } from "./citation-marks";

test("numbers of sources part the words, and the space before them goes", () => {
  expect(citedPieces("Two rooms [1][12] are free [2, 3].", true)).toEqual([
    "Two rooms",
    1,
    12,
    " are free",
    2,
    3,
    ".",
  ]);
  expect(citedPieces("In [2026] and list[0]", true)).toEqual([
    "In [2026] and list[0]",
  ]);
});

test("while a text is written no mark is broken and no number changes", () => {
  const text = "The quote is due Friday [12]. Two rooms are free [1][3, 4].";
  let before: number[] = [];
  for (let length = 0; length <= text.length; length++) {
    const pieces = citedPieces(text.slice(0, length), true);
    const numbers = pieces.filter((piece) => typeof piece === "number");
    expect(pieces.join("")).not.toMatch(/[[\]]/);
    expect(numbers.slice(0, before.length)).toEqual(before);
    before = numbers;
  }
  expect(before).toEqual([12, 1, 3, 4]);
});

test("only the end of the text can hold a begun mark", () => {
  expect(citedPieces("See [", false)).toEqual(["See ["]);
  expect(citedPieces("See [", true)).toEqual(["See"]);
});
