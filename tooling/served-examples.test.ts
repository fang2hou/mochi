import { afterAll, beforeAll, expect, test } from "bun:test";
import { mkdtemp, readdir, rm, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { type ComponentType, createElement } from "react";
import { renderToString } from "react-dom/server";
import { examplesOfPage } from "../preview/example-code";

const root = join(import.meta.dir, "..");
const demos = join(root, "preview/demos");
let project = "";

beforeAll(async () => {
  project = await mkdtemp(join(tmpdir(), "served-"));
  await Promise.all(
    ["node_modules", "registry/ui"].map((folder) =>
      symlink(join(root, folder), join(project, basename(folder))),
    ),
  );
});
afterAll(() => rm(project, { recursive: true, force: true }));

async function write(page: string): Promise<readonly string[]> {
  const examples = await examplesOfPage(join(demos, page));
  return Promise.all(
    examples.map(async ({ id, code }) => {
      const file = join(project, `${basename(page, ".tsx")}-${id}.tsx`);
      await Bun.write(file, code["en"] ?? "");
      return file;
    }),
  );
}

test("every example can be drawn on a server", async () => {
  const pages = (await readdir(demos)).filter((file) => file.endsWith(".tsx"));
  const files = (await Promise.all(pages.map(write))).flat();
  expect(files.length).toBeGreaterThan(900);
  const broken: string[] = [];
  for (const file of files)
    try {
      const parts = (await import(file)) as Record<string, ComponentType>;
      const Example = Object.values(parts).find(
        (each) => typeof each === "function",
      );
      renderToString(createElement(Example ?? "p"));
    } catch (error) {
      broken.push(`${basename(file)}: ${String(error)}`);
    }
  expect(broken).toEqual([]);
}, 60_000);
