import { mkdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { type Browser, chromium } from "playwright-core";
import { meanings } from "./directions/direction";
import { crest } from "./directions/crest";
import { faces } from "./directions/faces";
import { family } from "./directions/family";
import { letters } from "./directions/letters";
import { sweets } from "./directions/sweets";
import { canvas, picture } from "./parts";
import { conversation, type Row, table } from "./sheet";

const here = import.meta.dir;
const mostBytes = 128 * 1024;
const directions = { family, letters, sweets, crest, faces };

async function paint(browser: Browser, art: string): Promise<Buffer> {
  const page = await browser.newPage({
    viewport: { width: canvas, height: canvas },
  });
  await page.setContent(
    `<style>body{margin:0}svg{display:block}</style>${picture(art)}`,
  );
  const png = await page.screenshot({ omitBackground: true });
  await page.close();
  return png;
}

for (const folder of ["svg", "emoji", "sheet"])
  await rm(join(here, folder), { recursive: true, force: true });
const browser = await chromium.launch({ channel: "chrome" });
const rows: Row[] = await Promise.all(
  Object.entries(directions).map(async ([name, direction]) => ({
    name,
    sources: await Promise.all(
      meanings.map(async (meaning) => {
        const file = `${name}/mochi-${meaning}`;
        const png = await paint(browser, direction[meaning]);
        if (png.length >= mostBytes)
          throw new Error(`${file} is too large for Slack`);
        await Bun.write(
          join(here, "svg", `${file}.svg`),
          picture(direction[meaning]),
        );
        await Bun.write(join(here, "emoji", `${file}.png`), png);
        return `data:image/png;base64,${png.toString("base64")}`;
      }),
    ),
  })),
);

await mkdir(join(here, "sheet"));
for (const [name, html] of [
  ["table", table(rows)],
  ["conversation", conversation(rows)],
] as const) {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 400 },
    deviceScaleFactor: 2,
  });
  await page.setContent(html);
  await page.screenshot({
    path: join(here, "sheet", `${name}.png`),
    fullPage: true,
  });
  await page.close();
}
await browser.close();
