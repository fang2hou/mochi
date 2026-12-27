import { expect, test } from "bun:test";
import { readTown } from "./japan-post";

test("no bracket of the official file reaches a name", () => {
  const named = (town: string, city = "渋谷区") => {
    const { kind, name, note } = readTown(town, "", city);
    return [kind, name, note];
  };
  expect(named("以下に掲載がない場合")[0]).toBe("city");
  expect(named("大通西（１～１９丁目）")).toEqual([
    "town",
    "大通西",
    "1〜19丁目",
  ]);
  expect(named("霞が関（次のビルを除く）")).toEqual(["town", "霞が関", ""]);
  expect(named("利島村一円", "利島村")[0]).toBe("city");
});
