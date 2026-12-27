import { expect, test } from "bun:test";
import { japan } from "./address-japan";
import { typedCode } from "./postal-code";

const typed = (text: string, caret = text.length, before = "") => {
  const { written, caret: at } = typedCode(japan, text, caret, before);
  return `${written.slice(0, at)}|${written.slice(at)}`;
};

test("the hyphen comes by itself and the caret stays behind its digit", () => {
  expect(typed("335")).toBe("335|");
  expect(typed("3350")).toBe("335-0|");
  expect(typed("〒３３５－０００４")).toBe("335-0004|");
  expect(typed("3359-0004", 4)).toBe("335-9|000");
  expect(typed("3350004", 3, "335-0004")).toBe("335|-0004");
  expect(typed("33-0004", 2, "335-0004")).toBe("33|0-004");
});

test("one digit too many changes nothing", () => {
  expect(typed("335-00041", 9, "335-0004")).toBe("335-0004|");
  expect(typed("3359-0004", 4, "335-0004")).toBe("335|-0004");
});
