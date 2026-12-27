import { expect, test } from "bun:test";
import { barCode, symbolsOf } from "./bar-code";

test("two digits share a symbol", () => {
  expect(symbolsOf("123456")).toEqual([105, 12, 34, 56, 44, 106]);
});

test("an odd digit and letters are written one by one", () => {
  expect(symbolsOf("12345").slice(0, 5)).toEqual([105, 12, 34, 100, 21]);
  expect(symbolsOf("AB1234").slice(0, 6)).toEqual([104, 33, 34, 99, 12, 34]);
});

test("the width is that of its symbols", () => {
  expect(barCode("123456").width).toBe(5 * 11 + 13);
});

test("other scripts are refused", () => {
  expect(() => symbolsOf("会員")).toThrow(RangeError);
});
