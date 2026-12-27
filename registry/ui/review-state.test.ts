import { expect, test } from "bun:test";
import { nextOpen, openItems, stateOfItem, stepFrom } from "./review-state";

const items = [
  { id: "name", asks: false },
  { id: "address", asks: true },
  { id: "phone", asks: true },
  { id: "tax", asks: false },
  { id: "bank", asks: true },
];

test("only what asks and is not checked is open", () => {
  expect(openItems(items, { phone: {} }).map(({ id }) => id)).toEqual([
    "address",
    "bank",
  ]);
  expect(stateOfItem(items[0]!, {})).toBe("sure");
  expect(stateOfItem(items[0]!, { name: { correction: "Other" } })).toBe(
    "checked",
  );
});

test("the way goes on to what is open and begins anew at the end", () => {
  expect(nextOpen(items, { address: {} }, "address")).toBe("phone");
  expect(nextOpen(items, { bank: {} }, "bank")).toBe("address");
  expect(nextOpen(items, {}, undefined)).toBe("address");
  expect(
    nextOpen(items, { address: {}, phone: {}, bank: {} }, "bank"),
  ).toBeUndefined();
});

test("a step passes over what is certain and stops at either end", () => {
  expect(stepFrom(items, "phone", 1)).toBe("bank");
  expect(stepFrom(items, "phone", -1)).toBe("address");
  expect(stepFrom(items, "address", -1)).toBeUndefined();
  expect(stepFrom(items, "bank", 1)).toBeUndefined();
  expect(stepFrom(items, undefined, -1)).toBe("bank");
});
