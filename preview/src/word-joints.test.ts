import { expect, test } from "bun:test";
import { clausesOf, phrasesOf, piecesOf } from "./word-joints";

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

test("running text also breaks after a particle and a mark", () => {
  expect(phrasesOf("6人で予約して", "ja")).toEqual(["6人で", "予約して"]);
  expect(phrasesOf("見て。急ぎの用件", "ja")).toEqual([
    "見て。",
    "急ぎの",
    "用件",
  ]);
  expect(phrasesOf("共有の受信箱を見て", "ja")).toEqual([
    "共有の",
    "受信箱を",
    "見て",
  ]);
  expect(phrasesOf("またお会いできる日を楽しみに。", "ja").at(-1)).toBe(
    "楽しみに。",
  );
});
