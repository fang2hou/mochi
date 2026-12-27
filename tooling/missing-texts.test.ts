import { expect, test } from "bun:test";
import { declarationOf, parse } from "../preview/syntax";
import { missingTexts } from "./missing-texts";

const valueIn = (source: string) =>
  declarationOf(parse("page.ts", `export default ${source};`)[0]!);

const missing = (english: string, further: string) =>
  missingTexts("page", valueIn(english), valueIn(further));

test("a missing text is named by its path, an empty one is none", () => {
  expect(
    missing(
      `{ save: "Save", note: "", menu: { open: "Open", close: "Close" } }`,
      `{ menu: { open: "열기" } } satisfies Texts`,
    ),
  ).toEqual(["page.save", "page.menu.close"]);
});

test("a list and an object with sentences as keys count as one text", () => {
  expect(
    missing(
      `{ days: ["Mon", "Tue"], answers: { "Is it open?": "Yes" } }`,
      `{ days: ["월"], answers: { "열었나요?": "네" } }`,
    ),
  ).toEqual([]);
});

test("a helper around the texts does not hide them", () => {
  expect(missing(`per({ a: "A", b: "B" })`, `per({ a: "가" })`)).toEqual([
    "page.b",
  ]);
});
