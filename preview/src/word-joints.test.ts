import { expect, test } from "bun:test";
import { clausesOf, piecesOf } from "./word-joints";

test("a text breaks between its words, never before a particle or a lone letter", () => {
  expect(piecesOf("フローティングパネル", "ja")).toEqual([
    "フローティング",
    "パネル",
  ]);
  expect(piecesOf("エージェントのアイコン", "ja")).toEqual([
    "エージェントの",
    "アイコン",
  ]);
  expect(piecesOf("声の大きさ", "ja")).toEqual(["声の大きさ"]);
});

test("a clause keeps the mark that ends it, and the bracket after that", () => {
  expect(clausesOf("読み上げも、はじめから。")).toEqual([
    "読み上げも、",
    "はじめから。",
  ]);
  expect(clausesOf("Fluid motion—a tactile kit")).toEqual([
    "Fluid motion—",
    "a tactile kit",
  ]);
  expect(clausesOf("「はい。」と答える")).toEqual(["「はい。」と答える"]);
  expect(clausesOf("列車を変更（返金）")).toEqual(["列車を変更", "（返金）"]);
  expect(clausesOf("버튼 3개. 바로 쓰세요.")).toEqual([
    "버튼 3개. ",
    "바로 쓰세요.",
  ]);
  expect(clausesOf("Copy it. Own it.")).toEqual(["Copy it. Own it."]);
});

test("a text in Latin letters keeps the breaks it has", () => {
  expect(piecesOf("Segmented control", "en")).toEqual(["Segmented control"]);
});
