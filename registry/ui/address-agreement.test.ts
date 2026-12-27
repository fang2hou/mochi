import { expect, test } from "bun:test";
import type { AddressPlace } from "./address";
import { codeAfter, placesAfter } from "./address-agreement";

const above = [{ name: "東京都" }, { name: "渋谷区", postalCode: "1500000" }];
const inShibuya = (name: string, postalCode?: AddressPlace["postalCode"]) => [
  ...above,
  { name, postalCode },
];
const jingumae = inShibuya("神宮前", "1500001");
const jinnan = inShibuya("神南", "1500041");

test("the code follows the places, unless somebody wrote it", () => {
  expect(codeAfter(jingumae, "", true)).toEqual({
    kind: "fill",
    code: "1500001",
  });
  expect(codeAfter(jinnan, "1500001", true)).toEqual({
    kind: "fill",
    code: "1500041",
  });
  expect(codeAfter(jinnan, "1500001", false)).toEqual({
    kind: "differs",
    code: "1500041",
  });
  expect(codeAfter(jingumae, "1500001", false)).toEqual({ kind: "keep" });
});

test("a town with several codes asks for one", () => {
  const choices = [
    ["0600042", "1〜19丁目"],
    ["0640820", "20〜28丁目"],
  ] as const;
  const odori = inShibuya("大通西", choices);
  expect(codeAfter(odori, "", true)).toEqual({ kind: "choose", choices });
  expect(codeAfter(odori, "0640820", false)).toEqual({ kind: "keep" });
});

test("the code of a building belongs to its town", () => {
  const hits = [{ path: inShibuya("神宮前"), building: "35階" }];
  expect(codeAfter(jingumae, "1509999", false, hits)).toEqual({ kind: "keep" });
});

test("a code brings its places where there are none by hand", () => {
  const [hit, other] = [{ path: jingumae }, { path: jinnan }];
  expect(placesAfter([hit], [], "1500001", true)).toEqual({
    kind: "arrive",
    hit,
  });
  expect(placesAfter([hit], jinnan, "1500001", true)).toEqual({
    kind: "arrive",
    hit,
  });
  expect(placesAfter([hit], above, "1500001", false)).toEqual({
    kind: "arrive",
    hit,
  });
  expect(placesAfter([hit, other], [], "1500000", true)).toEqual({
    kind: "offer",
    hits: [hit, other],
  });
  expect(placesAfter([], [], "1500009", true)).toEqual({ kind: "unknown" });
});

test("places by hand stay, and it is said that the code is of others", () => {
  const hits = [{ path: jingumae }];
  expect(placesAfter(hits, jinnan, "1500001", false)).toEqual({
    kind: "elsewhere",
    hits,
  });
  expect(placesAfter([{ path: above }], jingumae, "1500000", false)).toEqual({
    kind: "differs",
    code: "1500001",
  });
});
