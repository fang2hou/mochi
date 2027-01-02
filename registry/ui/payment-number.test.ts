import { expect, test } from "bun:test";
import {
  expiryDigits,
  expiryProblem,
  formatCardNumber,
  networkOf,
  numberProblem,
} from "./payment-number";

test("a network is named as soon as no other is possible", () => {
  for (const [begin, network] of [
    ["4", "visa"],
    ["5", undefined],
    ["51", "mastercard"],
    ["56", undefined],
    ["222", undefined],
    ["2221", "mastercard"],
    ["2720", "mastercard"],
    ["2721", undefined],
    ["35", undefined],
    ["353", "jcb"],
    ["3527", undefined],
    ["62", "unionpay"],
    ["8171", "unionpay"],
    ["8172", undefined],
    ["37", "amex"],
    ["30", undefined],
    ["305", "diners"],
    ["306", undefined],
    ["36", "diners"],
    ["64", undefined],
    ["644", "discover"],
    ["6011", "discover"],
    ["", undefined],
  ] as const)
    expect([begin, networkOf(begin)]).toEqual([begin, network]);
});

test("a number is grouped and ends as its network says", () => {
  expect(formatCardNumber("555555555555444499")).toBe("5555 5555 5555 4444");
  expect(formatCardNumber("4222222222222")).toBe("4222 2222 2222 2");
  expect(formatCardNumber("３７８２822463100059")).toBe("3782 822463 10005");
  expect(formatCardNumber("6205500000000000004")).toBe(
    "6205 5000 0000 0000 004",
  );
  expect(formatCardNumber("30569309025904")).toBe("3056 930902 5904");
});

test("a slip in the number is found", () => {
  expect(numberProblem("4242424242424242")).toBeUndefined();
  expect(numberProblem("4242424242424243")).toBe("wrong");
  expect(numberProblem("378282246310005")).toBeUndefined();
  expect(numberProblem("30569309025904")).toBeUndefined();
  expect(numberProblem("4222222222222")).toBeUndefined();
  expect(numberProblem("424242")).toBe("short");
});

test("an expiry is read as people and browsers write it", () => {
  expect(expiryDigits("5")).toBe("05");
  expect(expiryDigits("1/28")).toBe("0128");
  expect(expiryDigits("12/2028")).toBe("1228");
  expect(expiryDigits("12/202")).toBe("12202");
  expect(expiryDigits("12 / 28")).toBe("1228");
  expect(expiryDigits("2028-12")).toBe("1228");
  expect(expiryDigits("1")).toBe("1");
  const now = new Date(2026, 11, 27);
  expect(expiryProblem("1226", now)).toBeUndefined();
  expect(expiryProblem("1126", now)).toBe("past");
  expect(expiryProblem("12202", now)).toBe("short");
  expect(expiryProblem("1328", now)).toBe("wrong");
});
