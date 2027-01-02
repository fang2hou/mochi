import { expect, test } from "bun:test";
import { join } from "node:path";

const root = join(import.meta.dir, "..");
const drives =
  /from "(?:playwright-core|[./\w-]*\/setup\/browser|[./\w-]*\/browser-hooks)"/;

test("a test that drives a browser says so in its name, by which CI leaves it out", async () => {
  const unnamed: string[] = [];
  for (const folder of ["brand", "preview", "registry", "tooling"])
    for await (const path of new Bun.Glob(`${folder}/**/*.test.{ts,tsx}`).scan(
      root,
    ))
      if (
        !path.includes(".browser.test.") &&
        drives.test(await Bun.file(join(root, path)).text())
      )
        unnamed.push(path);
  expect(unnamed).toEqual([]);
});
