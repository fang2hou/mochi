import { expect, test } from "bun:test";
import { leftOf } from "./chat-latest";

test("the button back to the latest message stands in the middle or at a side", () => {
  const column = { left: 100, right: 500 };
  expect(leftOf("center", column, 80)).toBe(260);
  expect(leftOf("start", column, 80)).toBe(100);
  expect(leftOf("end", column, 80)).toBe(420);
});
