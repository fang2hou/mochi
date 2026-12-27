import { expect, test } from "bun:test";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { agentNote, basics } from "../registry/setup/mochi.mjs";
import { brand } from "./brand";
import { llmsText } from "./llms";

const skill = join(import.meta.dir, "../skill");
const references = join(skill, "references");
const text = llmsText(await Bun.file(join(references, "catalogue.md")).text());
const linked = (page: string) =>
  [...page.matchAll(/\]\(([^)#]+\.md)\)/g)].map(([, path = ""]) =>
    path.replace(brand.site, ""),
  );

test("llms.txt leads to pages that are there, and to every part", () => {
  const links = linked(text);
  expect(links.filter((path) => !existsSync(join(references, path)))).toEqual(
    [],
  );
  expect(links.filter((path) => path.startsWith("parts/")).sort()).toEqual(
    readdirSync(join(references, "parts"))
      .map((file) => `parts/${file}`)
      .sort(),
  );
});

test("the note leads to pages that are there", () => {
  const links = linked(agentNote("src/ui", false));
  expect(links.length).toBeGreaterThan(0);
  expect(links.filter((path) => !existsSync(join(references, path)))).toEqual(
    [],
  );
});

test("the note, the skill and llms.txt say the basics in the same words", async () => {
  const page = await Bun.file(join(skill, "SKILL.md")).text();
  for (const each of [text, page, agentNote("src/ui", true)])
    expect(each).toContain(basics);
});
