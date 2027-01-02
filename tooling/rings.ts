import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "playwright-core";
import { serveSite } from "./built-site";
import { cutRings } from "./cut-rings";

// Gives the focus to every control of the demos on a desk and on a phone, and names rings that are cut or lie on an edge.
const root = join(import.meta.dir, "..");
const tabsPerWidth = 4;
const patienceMs = 20_000;

const parts = (await readdir(join(root, "preview/demos")))
  .filter((file) => file.endsWith(".tsx"))
  .map((file) => file.replace(/\.tsx$/, ""));
const wanted = process.argv.slice(2);
if (wanted.some((each) => !parts.includes(each))) {
  console.error("Usage: mise run rings [page…]");
  process.exit(1);
}

const isThere = (part: string) =>
  document.querySelector(".pv-top__name")?.textContent === part &&
  document.querySelector(".pv-example, .pv-section, .pv-screen") !== null &&
  document.querySelector(
    ".pv-part-page__view:is([data-leaving], [data-exchanging], :has(> [data-skeleton])), .pv-later:not([data-here])",
  ) === null;

const site = serveSite(join(root, "preview/dist"));
const browser = await chromium.launch({ channel: "chrome" });
const problems = new Set<string>();

async function look(width: number, left: string[]) {
  const page = await browser.newPage({
    viewport: { width, height: 860 },
    hasTouch: width < 600,
    reducedMotion: "reduce",
  });
  await page.goto(`${site.address}?lang=ja#/${left[0] ?? ""}`);
  for (let part = left.shift(); part !== undefined; part = left.shift()) {
    const report = (problem: string) =>
      problems.add(`#/${part} (${width} px): ${problem}`);
    try {
      await page.evaluate((next) => {
        location.hash = `#/${next}`;
      }, part);
      await page.waitForFunction(isThere, part, { timeout: patienceMs });
      await page.keyboard.press("Tab");
      for (const ring of await page.evaluate(
        cutRings,
        ":is(.pv-example, .pv-live) *",
      ))
        report(ring);
    } catch (error) {
      report(`The page cannot be looked at. ${String(error)}`);
    }
  }
  await page.close();
}

await Promise.all(
  [1280, 390].flatMap((width) => {
    const left = [...(wanted.length > 0 ? wanted : parts)];
    return Array.from({ length: tabsPerWidth }, () => look(width, left));
  }),
);
await browser.close();
await site.stop();
for (const problem of [...problems].sort()) console.error(problem);
console.log(`${problems.size} problems`);
process.exit(problems.size === 0 ? 0 : 1);
