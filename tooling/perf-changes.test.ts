import { expect, test } from "bun:test";
import { changesIn } from "./perf-changes";

const files = new Map([
  ["press.ts", "export const press = 1;"],
  ["button.css", ""],
  ["button.tsx", 'import { press } from "./press";\nimport "./button.css";'],
  ["dialog.tsx", 'import { Button } from "./button";'],
  ["badge.tsx", ""],
]);

test("a changed sheet names its part and all that take it along", () => {
  expect(changesIn(files, ["button.css"])).toEqual({
    changed: ["button"],
    touched: ["dialog"],
  });
});

test("a changed helper touches the parts that stand on it", () => {
  const { changed, touched } = changesIn(files, ["press.ts"]);
  expect(changed).toEqual(["press"]);
  expect(touched.toSorted()).toEqual(["button", "dialog"]);
});
