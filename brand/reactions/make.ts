import { mkdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { $ } from "bun";
import { type Browser, chromium } from "playwright-core";
import { canvas, picture } from "./parts";
import { type Reaction, reactions } from "./reactions";
import { conversation, grounds } from "./sheet";

const here = import.meta.dir;
const drawings = join(here, "svg");
const pictures = join(here, "emoji");
const sheets = join(here, "sheet");
const mostBytes = 128 * 1024;

const fileOf = ({ name, frames }: Reaction) =>
  `${name}.${frames.length > 1 ? "gif" : "png"}`;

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

// Each edge pixel is wholly there or not at all and keeps the colour of the rim, so no light fringe is left on a dark ground.
async function gif(browser: Browser, { name, frames }: Reaction, to: string) {
  const folder = join(sheets, `.${name}`);
  await mkdir(folder, { recursive: true });
  const list: string[] = [];
  for (const [index, { art, hold }] of frames.entries()) {
    const file = join(folder, `${index}.png`);
    await Bun.write(file, await paint(browser, art));
    list.push(`file '${file}'`, `duration ${hold / 100}`);
  }
  list.push(list.at(-2) ?? "");
  const listed = join(folder, "frames.txt");
  await Bun.write(listed, list.join("\n"));
  const colours =
    "split[a][b];[a]palettegen=reserve_transparent=1:stats_mode=full[p];[b][p]paletteuse=dither=none:alpha_threshold=128";
  await $`ffmpeg -v error -y -f concat -safe 0 -i ${listed} -vf ${colours} -fps_mode passthrough -frames:v ${frames.length} -loop 0 -final_delay ${frames.at(-1)?.hold ?? 0} ${to}`;
  await rm(folder, { recursive: true });
}

for (const folder of [drawings, pictures, sheets]) {
  await rm(folder, { recursive: true, force: true });
  await mkdir(folder, { recursive: true });
}
const browser = await chromium.launch({ channel: "chrome" });
for (const reaction of reactions) {
  const [first] = reaction.frames;
  if (first === undefined) continue;
  await Bun.write(join(drawings, `${reaction.name}.svg`), picture(first.art));
  const to = join(pictures, fileOf(reaction));
  if (reaction.frames.length > 1) await gif(browser, reaction, to);
  else await Bun.write(to, await paint(browser, first.art));
  const { size } = Bun.file(to);
  console.log(`${fileOf(reaction)} ${(size / 1024).toFixed(1)} KB`);
  if (size >= mostBytes) throw new Error(`${to} is too large for Slack`);
}

const shown = await Promise.all(
  reactions.map(async (reaction) => {
    const file = Bun.file(join(pictures, fileOf(reaction)));
    const data = Buffer.from(await file.arrayBuffer()).toString("base64");
    return { ...reaction, source: `data:${file.type};base64,${data}` };
  }),
);
for (const [name, html] of [
  ["pictures", grounds(shown)],
  ["conversation", conversation(shown)],
] as const) {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 400 },
    deviceScaleFactor: 2,
  });
  await page.setContent(html);
  await page.screenshot({
    path: join(sheets, `${name}.png`),
    fullPage: true,
  });
  await page.close();
}
await browser.close();
