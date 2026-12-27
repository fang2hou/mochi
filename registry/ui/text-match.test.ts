import { expect, test } from "bun:test";
import { matchesText } from "./text-match";

test("case, accents, width and the kind of kana do not matter", () => {
  expect(matchesText("evenement", ["Nouvel événement"])).toBe(true);
  expect(matchesText("ＣＡＬ", ["Calendar"])).toBe(true);
  expect(matchesText("めんば", ["メンバー"])).toBe(true);
  expect(matchesText("かい", ["がいかん"])).toBe(false);
});

test("a Korean syllable is found while it is typed", () => {
  for (const typed of [
    "ㅎ",
    "호",
    "회",
    "횡",
    "회으",
    "회의",
    "회읠",
    "회의ㄹ",
    "회의로",
  ])
    expect(matchesText(typed, ["회의록 작성"])).toBe(true);
  expect(matchesText("회사", ["회의록 작성"])).toBe(false);
});

test("the words may stand in any order and in another text", () => {
  expect(matchesText("team invite", ["Invite member", "team"])).toBe(true);
  expect(matchesText("team delete", ["Invite member", "team"])).toBe(false);
  expect(matchesText("  ", ["Invite member"])).toBe(true);
});
