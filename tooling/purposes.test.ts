import { expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { findPages } from "../preview/src/find-pages";
import { screenTopics, sideGroupOf, sideGroups } from "../preview/src/groups";
import { completeLanguages } from "../preview/src/languages";
import type { Purposes } from "../preview/src/purposes";
import { frameTexts } from "../preview/src/texts";
import { type DemoMeta, demoMetaOf } from "./registry-items";

const preview = join(import.meta.dir, "../preview");
// The chat is a whole app and has no file among the demos.
const chat: DemoMeta = {
  title: {
    ja: frameTexts.ja.chat,
    zh: frameTexts.zh.chat,
    en: frameTexts.en.chat,
  },
  group: "screens",
  topic: screenTopics[0],
};
const metas = new Map<string, DemoMeta>([
  ["chat", chat],
  ...readdirSync(join(preview, "demos")).map((file): [string, DemoMeta] => [
    file.replace(/\.tsx$/, ""),
    demoMetaOf(readFileSync(join(preview, "demos", file), "utf8"))!,
  ]),
]);
const pages = [...metas.keys()].sort();

const purposesIn = async (language: string) =>
  ((await import(`../preview/purposes/${language}`)) as { default: Purposes })
    .default;

test("every group holds up to twelve pages, and every page is in one", () => {
  const count = Map.groupBy(metas.values(), sideGroupOf);
  expect([...count.keys()].sort()).toEqual([...sideGroups].sort());
  for (const [group, members] of count) {
    const isTopic = screenTopics.some((topic) => topic === group);
    expect(members.length).toBeGreaterThanOrEqual(isTopic ? 2 : 3);
    expect(members.length).toBeLessThanOrEqual(12);
  }
});

test("every page has a purpose and other words in every language", async () => {
  for (const language of completeLanguages) {
    const purposes = await purposesIn(language);
    expect(Object.keys(purposes).sort()).toEqual(pages);
    for (const { use, words } of Object.values(purposes)) {
      expect(use).not.toBe("");
      expect(words.length).toBeGreaterThanOrEqual(2);
    }
  }
});

test("the names of other libraries lead to ours", async () => {
  const purposes = await purposesIn("en");
  const all = pages.map((name) => ({
    name,
    names: [name, metas.get(name)!.title.en],
    words: purposes[name]?.words ?? [],
    uses: [purposes[name]?.use ?? ""],
  }));
  for (const [word, wanted] of [
    ["dropdown", ["menu", "select"]],
    ["modal", ["dialog"]],
    ["snackbar", ["toast"]],
    ["loader", ["spinner"]],
    ["autocomplete", ["combobox"]],
  ] as const)
    expect(
      wanted.filter((name) => !findPages(all, word).includes(name)),
    ).toEqual([]);
});
