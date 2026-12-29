import { afterAll, beforeAll, expect, test } from "bun:test";
import { join } from "node:path";
import { type Browser, chromium, webkit } from "playwright-core";

let script = "";
let sheet = "";
const browsers: Partial<Record<"chrome" | "webkit", Browser>> = {};

beforeAll(async () => {
  const [built, chrome, safari] = await Promise.all([
    Bun.build({
      entrypoints: [join(import.meta.dir, "reading-bar-page.tsx")],
      target: "browser",
    }),
    chromium.launch({ channel: "chrome" }),
    webkit.launch(),
  ]);
  for (const file of built.outputs) {
    if (file.path.endsWith(".css")) sheet += await file.text();
    else script += await file.text();
  }
  browsers.chrome = chrome;
  browsers.webkit = safari;
}, 30_000);
afterAll(() =>
  Promise.all(Object.values(browsers).map((each) => each.close())),
);

async function filledAt(
  engine: "chrome" | "webkit",
  width: number,
  { still = false, isOlder = false } = {},
) {
  const page = await browsers[engine]!.newPage({
    viewport: { width, height: 800 },
    reducedMotion: still ? "reduce" : "no-preference",
  });
  if (isOlder)
    await page.addInitScript(() => {
      Reflect.deleteProperty(window, "ViewTimeline");
    });
  await page.goto("about:blank");
  await page.setContent("<div id=root></div>");
  await page.addStyleTag({ content: sheet });
  await page.addScriptTag({ content: script, type: "module" });
  await page.waitForSelector("article");
  const result = await page.evaluate(async () => {
    const find = (name: string) => document.querySelector<HTMLElement>(name)!;
    const scroller = find("#scroller");
    const article = find("article");
    const fill = find(".ui-progress__fill");
    const frames = async (count: number) => {
      for (let i = 0; i < count; i++)
        await new Promise((done) => requestAnimationFrame(done));
    };
    const filled = () => {
      const track = fill.parentElement!.getBoundingClientRect();
      return (fill.getBoundingClientRect().right - track.left) / track.width;
    };
    const way = article.offsetHeight - scroller.clientHeight;
    const shares: number[] = [];
    for (let step = 0; step <= 20; step++) {
      scroller.scrollTop = article.offsetTop + (way * step) / 20;
      await frames(2);
      shares.push(filled());
    }
    scroller.scrollTop = article.offsetTop + way / 2;
    await frames(2);
    article.style.height = `${article.offsetHeight + way}px`;
    await frames(40);
    const longer = filled();
    article.style.height = "200px";
    const short: number[] = [];
    for (const place of [0, article.offsetTop + 10]) {
      scroller.scrollTop = place;
      await frames(40);
      short.push(filled());
    }
    return { shares, longer, short, isTied: "ViewTimeline" in window };
  });
  await page.close();
  return result;
}

for (const engine of ["chrome", "webkit"] as const)
  test.concurrent(
    `the bar grows evenly with the scrolling in ${engine}`,
    async () => {
      const found = await Promise.all([
        filledAt(engine, 1280),
        filledAt(engine, 700),
        filledAt(engine, 700, { still: true }),
        filledAt(engine, 700, { isOlder: true }),
      ]);
      expect(found.map(({ isTied }) => isTied)).toEqual([
        true,
        true,
        true,
        false,
      ]);
      for (const { shares, longer, short } of found) {
        shares.forEach((share, step) =>
          expect(share).toBeCloseTo(step / 20, 2),
        );
        expect(shares[0]).toBeCloseTo(0, 3);
        expect(shares.at(-1)).toBeCloseTo(1, 3);
        expect(longer).toBeCloseTo(0.25, 2);
        expect(short.map((share) => Math.round(share))).toEqual([0, 1]);
      }
    },
    30_000,
  );
