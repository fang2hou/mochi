import { expect, test } from "bun:test";
import { byEndPrice, endPrice } from "./end-prices";

const near = { price: 90, parts: [{ label: "Shipping", amount: 12 }] };
const far = {
  price: 98,
  parts: [
    { label: "Shipping", amount: 0 },
    { label: "Points", amount: -4 },
  ],
};

test("the cheapest is the cheapest in the end", () => {
  expect([endPrice(near), endPrice(far)]).toEqual([102, 94]);
  expect(byEndPrice([near, far])).toEqual([far, near]);
});

test("what is gone comes last", () => {
  const gone = { ...far, gone: "Sold out" };
  expect(byEndPrice([gone, near])).toEqual([near, gone]);
});
