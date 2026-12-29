import { expect, test } from "bun:test";
import { type Findable, findPages } from "./find-pages";

const page = (
  name: string,
  names: readonly string[],
  words: readonly string[],
  use: string,
): Findable => ({ name, names: [name, ...names], words, uses: [use] });

const pages = [
  page("dialog", ["ダイアログ"], ["modal", "モーダル"], "a task over the page"),
  page("drawer", ["Drawer"], ["sheet"], "beside a page, no modal"),
  page("menu", ["Menü"], ["dropdown"], "commands behind a button"),
  page("select", ["セレクト"], ["dropdown list"], "one of many options"),
  page("toast", ["Toast"], ["snackbar", "error message"], "short news"),
];

test("a page is found by its name, another word or its use, the closest first", () => {
  expect(findPages(pages, "modal")).toEqual(["dialog", "drawer"]);
  expect(findPages(pages, "drop-down")).toEqual(["menu", "select"]);
  expect(findPages(pages, "one of many")).toEqual(["select"]);
  expect(findPages(pages, "nothing like it")).toEqual([]);
});

test("Hiragana, accents and wide letters make no difference", () => {
  expect(findPages(pages, "もーだる")).toEqual(["dialog"]);
  expect(findPages(pages, "menu")).toEqual(["menu"]);
  expect(findPages(pages, "ＴＯＡＳＴ")).toEqual(["toast"]);
});

test("several words may stand in different places", () => {
  expect(findPages(pages, "news error")).toEqual(["toast"]);
});
