import { expect, test } from "bun:test";
import { withTree } from "./passed-trees";

test("keeps the last fifty trees, each once and the newest last", () => {
  const trees = Array.from({ length: 50 }, (_, index) => `tree-${index}`);
  expect(withTree(trees, "new")).toEqual([...trees.slice(1), "new"]);
  expect(withTree(["a", "b", "c"], "a")).toEqual(["b", "c", "a"]);
});
