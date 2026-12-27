import { expect, test } from "bun:test";
import { readRedeemCode, tidyRedeemCode, writeRedeemCode } from "./redeem-text";

const alphabet = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";

test("gaps, hyphens, small and wide letters", () => {
  expect(readRedeemCode(" ｍｏｃｈ－7k2p — 9xw4\n")).toBe("MOCH7K2P9XW4");
});

test("of two that look alike the one in the alphabet is meant", () => {
  expect(readRedeemCode("O0-Il-1U", { alphabet })).toBe("00111V");
  expect(readRedeemCode("0", { alphabet: "ABCO" })).toBe("O");
});

test("what is unclear stays", () => {
  expect(readRedeemCode("春2B?", { alphabet })).toBe("春2B?");
});

test("the groups come back", () => {
  expect(writeRedeemCode("MOCH7K2P9XW4", { groups: [4, 4, 4] })).toBe(
    "MOCH-7K2P-9XW4",
  );
});

test("a code of another form stays as it was written", () => {
  const rule = { groups: [4, 4, 4] };
  expect(tidyRedeemCode(" winter-24 ", rule)).toBe("WINTER-24");
  expect(tidyRedeemCode("moch 7k2p 9xw4", rule)).toBe("MOCH-7K2P-9XW4");
});
