import { expect, test } from "bun:test";
import { ranked, sharesOf } from "./ranking";

const criteria = [
  { id: "quiet", label: "Quiet", weight: 2 },
  { id: "price", label: "Price" },
] as const;
const items = [
  { value: "mill", scores: { quiet: 1, price: 0.2 } },
  { value: "motor", scores: { quiet: 0.5, price: 1 } },
];
const order = (counting: readonly string[]) =>
  ranked(items, criteria, counting).map(({ item }) => item.value);

test("what counts more turns the order", () => {
  expect(order([])).toEqual(["mill", "motor"]);
  expect(order(["price"])).toEqual(["motor", "mill"]);
  expect(order(["quiet"])).toEqual(["mill", "motor"]);
});

test("the shares are one at most, and what is not known adds nothing", () => {
  expect(sharesOf({ quiet: 1, price: 1 }, criteria, ["price"])).toEqual([
    2 / 7.5,
    5.5 / 7.5,
  ]);
  expect(sharesOf({ quiet: 1 }, criteria, [])).toEqual([2 / 3, 0]);
});
