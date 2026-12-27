import { expect, test } from "bun:test";
import { formatMoney } from "./money-format";

test("money is written as its language writes it", () => {
  const yen = { currency: "JPY", locale: "ja" };
  expect(formatMoney(3240, yen)).toBe("¥3,240");
  expect(formatMoney(-178, { ...yen, signed: true })).toBe("−¥178");
  expect(formatMoney(3000, { ...yen, signed: true })).toBe("+¥3,000");
  const pounds = { currency: "GBP", locale: "en" };
  expect(formatMoney(20, pounds)).toBe("£20.00");
  expect(formatMoney(20, { ...pounds, short: true })).toBe("£20");
  expect(formatMoney(2.8, { ...pounds, short: true })).toBe("£2.80");
  const dollars = { currency: "TWD", locale: "zh-Hant" };
  expect(formatMoney(1280, dollars)).toBe("$1,280");
  expect(formatMoney(-500, { ...dollars, short: true })).toBe("−$500");
});
