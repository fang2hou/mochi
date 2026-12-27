import { expect, test } from "bun:test";
import { type PaymentMethodKind, usualFirst } from "./payment-order";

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
