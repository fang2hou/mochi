import { expect, test } from "bun:test";
import { japan } from "./address-japan";
import { typedCode } from "./postal-code";

const typed = (text: string, caret = text.length, before = "") => {
  const { written, caret: at } = typedCode(japan, text, caret, before);
  return `${written.slice(0, at)}|${written.slice(at)}`;
};

test("the hyphen comes by itself and the caret stays behind its digit", () => {
  expect(typed("150")).toBe("150|");
  expect(typed("1500")).toBe("150-0|");
  expect(typed("〒１５０－０００１")).toBe("150-0001|");
  expect(typed("1509-0001", 4)).toBe("150-9|000");
  expect(typed("1500001", 3, "150-0001")).toBe("150|-0001");
  expect(typed("15-0001", 2, "150-0001")).toBe("15|0-001");
});

test("one digit too many changes nothing", () => {
  expect(typed("150-00011", 9, "150-0001")).toBe("150-0001|");
  expect(typed("1509-0001", 4, "150-0001")).toBe("150|-0001");
});
