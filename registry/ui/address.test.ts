import { expect, test } from "bun:test";
import {
  type AddressPath,
  commonPath,
  formatAddress,
  isCodeBegun,
  linesOf,
  matching,
  postalCodeIn,
  readPath,
  withNumber,
  withoutPlaces,
} from "./address";
import { china } from "./address-china";
import { japan } from "./address-japan";
import { addressList } from "./address-list";

const names = (path: AddressPath) => path.map(({ name }) => name);

const tokyo = [
  { name: "渋谷区", reading: "しぶやく" },
  { name: "新宿区", reading: "しんじゅくく" },
  { name: "江東区", reading: "こうとうく" },
  { name: "千代田区", reading: "ちよだく" },
];

const zhejiang = [
  { name: "杭州市", reading: "hang zhou shi" },
  { name: "湖州市", reading: "hu zhou shi" },
  { name: "宁波市", reading: "ning bo shi" },
  { name: "常州市", reading: "chang zhou shi" },
];

const inJapan = addressList(japan, () =>
  Promise.resolve([
    {
      name: "東京都",
      reading: "とうきょうと",
      children: [
        {
          name: "渋谷区",
          reading: "しぶやく",
          children: [
            { name: "千駄ヶ谷", postalCode: "1510051" },
            { name: "神宮前", postalCode: "1500001" },
          ],
        },
      ],
    },
    { name: "京都府", children: [{ name: "京都市" }] },
  ]),
);

const inChina = addressList(china, () =>
  Promise.resolve([
    {
      name: "浙江省",
      reading: "zhe jiang sheng",
      children: [
        {
          name: "杭州市",
          reading: "hang zhou shi",
          children: [{ name: "西湖区", reading: "xi hu qu" }],
        },
      ],
    },
  ]),
);

test("a postal code is found however it is written", () => {
  for (const text of [
    "150-0001",
    "1500001",
    "〒１５０－０００１",
    "〒 150ー0001 ",
  ])
    expect(postalCodeIn(japan, text)).toEqual({ digits: "1500001", rest: "" });
  expect(postalCodeIn(japan, "150-000")).toBeUndefined();
  expect(postalCodeIn(japan, "150-00012")).toBeUndefined();
  expect(postalCodeIn(japan, "東京都渋谷区 〒150-0001")?.digits).toBe(
    "1500001",
  );
  expect(isCodeBegun("〒１５")).toBe(true);
  expect(isCodeBegun("渋谷1")).toBe(false);
});

test("a name is found by kana, romaji, pinyin and its initials", () => {
  const inTokyo = (text: string) => names(matching(japan, tokyo, text));
  for (const text of ["渋", "しぶ", "シブヤ", "shib", "sibuya", "しb"])
    expect(inTokyo(text)).toEqual(["渋谷区"]);
  for (const text of ["shinj", "sinzyuku", "しんじゅ"])
    expect(inTokyo(text)).toEqual(["新宿区"]);
  for (const text of ["koto", "koutou", "kōtō"])
    expect(inTokyo(text)).toEqual(["江東区"]);
  expect(inTokyo("chiyoda")).toEqual(["千代田区"]);
  expect(inTokyo("kyoto")).toEqual([]);
  const inZhejiang = (text: string) => names(matching(china, zhejiang, text));
  for (const text of ["hang", "hang'zhou", "hangz", "杭"])
    expect(inZhejiang(text)).toEqual(["杭州市"]);
  expect(inZhejiang("hzs")).toEqual(["杭州市", "湖州市"]);
});

test("a written address is read along the levels", async () => {
  const read = await readPath(
    japan,
    "東京都渋谷区千駄ケ谷1-2-3 青葉ビル4階",
    inJapan.children,
  );
  expect(names(read.path)).toEqual(["東京都", "渋谷区", "千駄ヶ谷"]);
  expect(linesOf(japan, read.rest)).toEqual({
    street: "1-2-3",
    building: "青葉ビル4階",
  });
  const short = await readPath(
    china,
    "浙江 杭州西湖区文三路 123 号 6 幢 201 室",
    inChina.children,
  );
  expect(names(short.path)).toEqual(["浙江省", "杭州市", "西湖区"]);
  expect(linesOf(china, short.rest)).toEqual({
    street: "文三路 123 号",
    building: "6 幢 201 室",
  });
  const city = await readPath(japan, "京都市中京区", inJapan.children);
  expect(city.path).toEqual([]);
});

test("the paths of one code part at the first piece they do not share", () => {
  const path = (...parts: readonly string[]) => parts.map((name) => ({ name }));
  expect(names(commonPath([path("a", "b", "c"), path("a", "b", "d")]))).toEqual(
    ["a", "b"],
  );
  expect(names(commonPath([path("a", "b")]))).toEqual(["a", "b"]);
  expect(names(commonPath([path("a", "b"), path("a", "b", "c")]))).toEqual([
    "a",
  ]);
});

test("a list answers by code, by level and at any depth", async () => {
  const { signal } = new AbortController();
  const [found] = (await inJapan.lookUp?.("1500001", signal)) ?? [];
  expect(names(found?.path ?? [])).toEqual(["東京都", "渋谷区", "神宮前"]);
  expect(found?.path.at(-1)?.isLast).toBe(true);
  const deep = (await inChina.search?.("hangzhou", signal, [])) ?? [];
  expect(deep.map(names)).toEqual([["浙江省", "杭州市"]]);
  expect(
    formatAddress(japan, {
      postalCode: "150-0001",
      path: found?.path ?? [],
      street: "1-2-3",
      building: "青葉ビル4階",
    }),
  ).toBe("〒150-0001 東京都渋谷区神宮前1-2-3 青葉ビル4階");
});

test("one name is found in the ways it is written", async () => {
  const level = [
    { name: "霞が関" },
    { name: "丸の内" },
    { name: "北一条西" },
    { name: "三田" },
  ];
  const found = (text: string) => names(matching(japan, level, text));
  expect(found("霞ヶ関")).toEqual(["霞が関"]);
  expect(found("丸ノ内")).toEqual(["丸の内"]);
  expect(found("北１条")).toEqual(["北一条西"]);
  expect(found("3")).toEqual([]);
  const { path, rest } = await readPath(japan, "大字北1条西3丁目", (above) =>
    Promise.resolve(above.length === 0 ? level : []),
  );
  expect(names(path)).toEqual(["北一条西"]);
  expect(rest).toBe("3丁目");
});

test("a number goes behind the name it was typed with", () => {
  const level = [{ name: "神宮前" }, { name: "1条通" }, { name: "神南" }];
  expect(withNumber(level, "3")).toEqual({ number: "3" });
  expect(withNumber(level, "神宮前３")).toEqual({
    place: { name: "神宮前" },
    number: "3",
  });
  expect(withNumber(level, "1")).toBeUndefined();
  expect(withNumber(level, "神")).toBeUndefined();
  const path = [{ name: "東京都" }, { name: "渋谷区" }, { name: "神宮前" }];
  expect(withoutPlaces(path, "神宮前1-2-3")).toBe("1-2-3");
  expect(withoutPlaces(path, "東京都渋谷区神宮前1-2-3")).toBe("1-2-3");
  expect(withoutPlaces(path, "神宮前通り3")).toBe("神宮前通り3");
});
