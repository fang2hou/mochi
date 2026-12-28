import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { $ } from "bun";
import { type Browser, chromium } from "playwright-core";
import { type Frame, reactions } from "./acts/reactions";
import guesses from "./guesses.json";
import { canvas, picture } from "./parts";
import { conversation, type Shown, table } from "./sheet";

const here = import.meta.dir;
const mostBytes = 128 * 1024;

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

// Each edge pixel is wholly there or not at all and keeps the colour of the dough, so no light fringe is left on a dark
// ground.
async function gif(
  pictures: readonly Buffer[],
  frames: readonly Frame[],
  to: string,
) {
  const folder = await mkdtemp(join(tmpdir(), "reaction-"));
  const listed = join(folder, "frames.txt");
  const files = await Promise.all(
    pictures.map(async (png, index) => {
      const file = join(folder, `${index}.png`);
      await Bun.write(file, png);
      return file;
    }),
  );
  const list = files.map(
    (file, index) =>
      `file '${file}'\nduration ${(frames[index]?.hold ?? 0) / 100}`,
  );
  await Bun.write(listed, `${list.join("\n")}\nfile '${files.at(-1)}'`);
  const colours =
    "split[a][b];[a]palettegen=reserve_transparent=1:stats_mode=full[p];[b][p]paletteuse=dither=none:alpha_threshold=128";
  await $`ffmpeg -v error -y -f concat -safe 0 -i ${listed} -vf ${colours} -fps_mode passthrough -frames:v ${frames.length} -loop 0 -final_delay ${frames.at(-1)?.hold ?? 0} ${to}`;
  await rm(folder, { recursive: true });
}

for (const folder of ["svg", "emoji", "sheet"]) {
  await rm(join(here, folder), { recursive: true, force: true });
  await mkdir(join(here, folder));
}
const browser = await chromium.launch({ channel: "chrome" });

async function make(name: string, frames: readonly Frame[]): Promise<string> {
  const pictures = await Promise.all(
    frames.map(({ art }) => paint(browser, art)),
  );
  const [start] = frames;
  const [first] = pictures;
  if (start === undefined || first === undefined)
    throw new Error(`${name} has no picture`);
  const to = join(
    here,
    "emoji",
    `${name}.${frames.length > 1 ? "gif" : "png"}`,
  );
  await Bun.write(join(here, "svg", `${name}.svg`), picture(start.art));
  if (frames.length > 1) await gif(pictures, frames, to);
  else await Bun.write(to, first);
  if (Bun.file(to).size >= mostBytes)
    throw new Error(`${to} is too large for Slack`);
  return `data:image/png;base64,${first.toString("base64")}`;
}

const shown: readonly Shown[] = await Promise.all(
  reactions.map(async ({ name, word, alone, spoken }) => ({
    name,
    word,
    alone: await make(name, alone),
    spoken: await make(`${name}-word`, spoken),
    frames: await Promise.all(
      (alone.length > 1 ? [...alone, ...spoken] : []).map(
        async ({ art }) =>
          `data:image/png;base64,${(await paint(browser, art)).toString("base64")}`,
      ),
    ),
    guess: guesses[name as keyof typeof guesses],
  })),
);

await Promise.all(
  (
    [
      ["table", table(shown)],
      ["conversation", conversation(shown)],
    ] as const
  ).map(async ([name, html]) => {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 400 },
      deviceScaleFactor: 2,
    });
    await page.setContent(html);
    await page.screenshot({
      path: join(here, "sheet", `${name}.png`),
      fullPage: true,
    });
  }),
);
await browser.close();
