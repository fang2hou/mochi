import { expect, test } from "bun:test";
import type { AddressPlace } from "./address";
import { codeAfter, placesAfter } from "./address-agreement";

const above = [{ name: "埼玉県" }, { name: "蕨市", postalCode: "3350000" }];
const inWarabi = (name: string, postalCode?: AddressPlace["postalCode"]) => [
  ...above,
  { name, postalCode },
];
const chuo = inWarabi("中央", "3350004");
const kitamachi = inWarabi("北町", "3350001");

test("the code follows the places, unless somebody wrote it", () => {
  expect(codeAfter(chuo, "", true)).toEqual({ kind: "fill", code: "3350004" });
  expect(codeAfter(kitamachi, "3350004", true)).toEqual({
    kind: "fill",
    code: "3350001",
  });
  expect(codeAfter(kitamachi, "3350004", false)).toEqual({
    kind: "differs",
    code: "3350001",
  });
  expect(codeAfter(chuo, "3350004", false)).toEqual({ kind: "keep" });
});

test("a town with several codes asks for one", () => {
  const choices = [
    ["0600042", "1〜19丁目"],
    ["0640820", "20〜28丁目"],
  ] as const;
  const odori = inWarabi("大通西", choices);
  expect(codeAfter(odori, "", true)).toEqual({ kind: "choose", choices });
  expect(codeAfter(odori, "0640820", false)).toEqual({ kind: "keep" });
});

test("the code of a building belongs to its town", () => {
  const hits = [{ path: inWarabi("中央"), building: "35階" }];
  expect(codeAfter(chuo, "3359999", false, hits)).toEqual({ kind: "keep" });
});

test("a code brings its places where there are none by hand", () => {
  const [hit, other] = [{ path: chuo }, { path: kitamachi }];
  expect(placesAfter([hit], [], "3350004", true)).toEqual({
    kind: "arrive",
    hit,
  });
  expect(placesAfter([hit], kitamachi, "3350004", true)).toEqual({
    kind: "arrive",
    hit,
  });
  expect(placesAfter([hit], above, "3350004", false)).toEqual({
    kind: "arrive",
    hit,
  });
  expect(placesAfter([hit, other], [], "3350000", true)).toEqual({
    kind: "offer",
    hits: [hit, other],
  });
  expect(placesAfter([], [], "1500009", true)).toEqual({ kind: "unknown" });
});

test("places by hand stay, and it is said that the code is of others", () => {
  const hits = [{ path: chuo }];
  expect(placesAfter(hits, kitamachi, "3350004", false)).toEqual({
    kind: "elsewhere",
    hits,
  });
  expect(placesAfter([{ path: above }], chuo, "3350000", false)).toEqual({
    kind: "differs",
    code: "3350004",
  });
});
