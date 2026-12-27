import { expect, test } from "bun:test";
import { addressFiles } from "../registry/ui/address-files";
import { japan } from "../registry/ui/address-japan";

const loaded: string[] = [];
const source = addressFiles(japan, (name) => {
  loaded.push(name);
  const file = new URL(
    `../preview/public/addresses/japan/${name}.json`,
    import.meta.url,
  );
  return Bun.file(file).json();
});
const { signal } = new AbortController();
const placesOf = async (code: string) =>
  ((await source.lookUp?.(code, signal)) ?? []).map(
    ({ path, street, building }) =>
      [path.map(({ name }) => name).join(""), street, building]
        .filter(Boolean)
        .join(" "),
  );

test("a code loads the index and the prefecture it is of", async () => {
  expect(await placesOf("3350004")).toEqual(["埼玉県蕨市中央"]);
  expect(loaded).toEqual(["index", "11"]);
});

test("every kind of code has its places", async () => {
  expect(await placesOf("1000001")).toEqual(["東京都千代田区千代田"]);
  expect(await placesOf("1500001")).toEqual(["東京都渋谷区神宮前"]);
  expect(await placesOf("0600042")).toEqual(["北海道札幌市中央区大通西"]);
  expect(await placesOf("6048005")).toEqual(["京都府京都市中京区恵比須町"]);
  expect(await placesOf("6190214")).toEqual([
    "京都府木津川市木津",
    "京都府木津川市木津駅前",
  ]);
  expect((await placesOf("4520961")).length).toBeGreaterThan(20);
  expect(await placesOf("1066101")).toEqual([
    "東京都港区六本木 六本木ヒルズ森タワー1階",
  ]);
  expect(await placesOf("1008111")).toEqual(["東京都千代田区千代田 1-1"]);
  expect(await placesOf("1500009")).toEqual([]);
});

test("a district of the whole country is found below its prefecture", async () => {
  const [prefecture = { name: "" }] = (await source.children([])).filter(
    ({ name }) => name === "埼玉県",
  );
  const found = await source.search?.("ちゅうおう", signal, [prefecture]);
  expect(found?.map((path) => path.map(({ name }) => name).join(""))).toContain(
    "埼玉県蕨市中央",
  );
});
