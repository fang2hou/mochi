import { expect, test } from "bun:test";
import { ranked } from "../../registry/ui/ranking";
import {
  criteriaFor,
  goodsIds,
  inTheEnd,
  scores,
  shopIds,
  shopsByPrice,
} from "./shopping-goods";
import { shoppingTexts } from "./shopping-texts";

const names = { quiet: "", price: "", easy: "", soon: "" };
const order = (counting: readonly string[]) =>
  ranked(
    goodsIds.map((value) => ({ value, scores: scores[value] })),
    criteriaFor({}, names),
    counting,
  ).map(({ item }) => item.value);

test("each thing that can count more turns the order in its own way", () => {
  expect(order([])).toEqual(["compact", "basic", "hand"]);
  expect(order(["quiet"])).toEqual(["hand", "compact", "basic"]);
  expect(order(["price"])).toEqual(["basic", "hand", "compact"]);
  expect(order(["soon"])).toEqual(["basic", "compact", "hand"]);
});

test("the grinders keep to the limit, and the lowest tag is not always the lowest total", () => {
  for (const language of ["ja", "zh", "en"] as const) {
    const { offers, limit } = shoppingTexts[language];
    const { compact } = offers;
    for (const id of goodsIds)
      for (const shop of shopIds)
        expect(inTheEnd(offers[id][shop])).toBeLessThanOrEqual(limit);
    const lowestTag = shopIds.toSorted(
      (one, other) => compact[one].price - compact[other].price,
    )[0];
    expect(shopsByPrice(compact)[0]).not.toBe(lowestTag);
    const [basic, hand, first] = (["basic", "hand", "compact"] as const).map(
      (id) => Math.min(...shopIds.map((shop) => inTheEnd(offers[id][shop]))),
    );
    expect(basic).toBeLessThan(hand ?? 0);
    expect(hand).toBeLessThan(first ?? 0);
  }
});
