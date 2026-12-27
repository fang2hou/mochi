import { expect, test } from "bun:test";
import {
  groupMemberNumber,
  hasRightEnd,
  memberNumberState,
} from "./member-number";

test("both ways to work out the last digit", () => {
  expect(hasRightEnd("4242424242424242", "luhn")).toBe(true);
  expect(hasRightEnd("4242424242424243", "luhn")).toBe(false);
  expect(hasRightEnd("4006381333931", "ean")).toBe(true);
  expect(hasRightEnd("4006381333932", "ean")).toBe(false);
});

test("a number is judged once it is long enough", () => {
  const rule = { digits: 13, check: "ean" } as const;
  expect(memberNumberState("", rule)).toBe("empty");
  expect(memberNumberState("40063813", rule)).toBe("short");
  expect(memberNumberState("4006381333932", rule)).toBe("wrong");
  expect(memberNumberState("4006381333931", rule)).toBe("right");
});

test("digits beyond the groups stay together", () => {
  expect(groupMemberNumber("123456789012345", [4, 4, 4, 3])).toBe(
    "1234 5678 9012 345",
  );
  expect(groupMemberNumber("1234567", [3, 2])).toBe("123 45 67");
});
