import { expect, test } from "bun:test";
import { inGroups, type PaymentMethodKind, usualFirst } from "./payment-order";

const offered: readonly PaymentMethodKind[] = [
  "card",
  "apple-pay",
  "alipay",
  "paypay",
  "wechat-pay",
  "cash",
];
const inOrder = (locale: string) =>
  usualFirst(offered, (kind) => kind, locale).join(" ");

test("the usual ways to pay come first, the others as they were given", () => {
  expect(inOrder("ja")).toBe("card paypay apple-pay cash alipay wechat-pay");
  expect(inOrder("zh")).toBe("wechat-pay alipay card apple-pay paypay cash");
  expect(inOrder("zh-Hant")).toBe(
    "card apple-pay cash alipay paypay wechat-pay",
  );
  expect(inOrder("en-GB")).toBe("card apple-pay alipay paypay wechat-pay cash");
});

test("the groups stand in their own order and keep that of their ways to pay", () => {
  const given = [
    "cash",
    "docomo",
    "paypay",
    "id",
    "merpay",
    undefined,
  ] as const;
  expect(inGroups(given, (kind) => kind)).toEqual([
    ["wallet", ["paypay", "merpay"]],
    ["contactless", ["id"]],
    ["carrier", ["docomo"]],
    ["other", ["cash", undefined]],
  ]);
});
