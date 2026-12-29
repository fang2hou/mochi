import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { wholeNumbers } from "./whole-numbers";

const drawn = (text: string) =>
  renderToStaticMarkup(<p>{wholeNumbers(text)}</p>);
const wholeIn = (text: string) =>
  [...drawn(text).matchAll(/<span[^>]*>([^<]*)/g)].map(([, piece]) => piece);

test("a block number and a postal code are whole, and the text stays the same", () => {
  const address = "〒150-0001 東京都渋谷区神宮前1-2-3 青葉ハイツ402";
  expect(wholeIn(address)).toEqual(["〒150-0001", "1-2-3"]);
  expect(drawn(address).replace(/<[^>]*>/g, "")).toBe(address);
  expect(wholeIn("神宮前１−２−３")).toEqual(["１−２−３"]);
});

test("a number no tile has room for may break", () => {
  expect(wholeIn("1234-5678-9012-3456")).toEqual([]);
});
