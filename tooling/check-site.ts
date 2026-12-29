import { existsSync } from "node:fs";
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { chromium, type Page, webkit } from "playwright-core";
import { completeLanguages } from "../preview/src/languages";
import { bannerFaults } from "./banner-look";
import { bareNames } from "./bare-names";
import { brokenValues } from "./broken-values";
import { buriedTooltips } from "./buried-tooltips";
import { brokenTiles } from "./broken-tiles";
import { serveSite } from "./built-site";
import { crossingWords } from "./crossing-words";
import { cutCorners } from "./cut-corners";
import { cutFields } from "./cut-fields";
import { cutLabels } from "./cut-labels";
import { cutLights, holdLights } from "./cut-light";
import { flashesOver } from "./flashes";
import { offCentre } from "./ink-centre";
import { leaksOfTiles } from "./leaks";
import { looseFades } from "./loose-fades";
import { overTheBar } from "./over-the-bar";
import { markedNames } from "./marked-names";
import { narrowLines } from "./narrow-lines";
import { restless } from "./restless";
import { restlessSteps } from "./restless-steps";
import { inkOfRows, rowsOf, unevenRows } from "./row-ink";
import { asideTexts } from "./aside-texts";
import { bareSigns } from "./bare-signs";
import { clippedTexts } from "./clipped-texts";
import { unevenLines } from "./uneven-lines";
import { squareGrounds } from "./square-grounds";
import { almostCentred, showHoverGrounds, turnParts } from "./true-middle";
import { unsteadyCard, unsteadySteps } from "./steady-thread";
import { unparallelCorners } from "./parallel-corners";
import { detoursOf, type RingFrame } from "./ring-ways";

// Opens every page of the built preview in every language and names whatever goes wrong there.
const root = join(import.meta.dir, "..");
// A letter as high and as deep as most of its script; Latin ones stand on the baseline.
const inkSampleOf = (language: string) =>
  /^(?:ja|zh)/.test(language) ? "国" : language === "ko" ? "한" : "H";
// As many at once however many languages there are, for a crowd of pages runs out of patience.
const tabsPerLanguage = Math.max(1, Math.floor(12 / completeLanguages.length));
const patienceMs = 15_000;
// A page that never answers would hold up everything after it.
const limitMs = 240_000;
const watchedFrames = 16;
// The longest values stand in the field of an agent. The tokens page has whole cards in a column that an open sidebar
// makes much narrower than the window.
const narrowPages = [
  { route: "agent-field", widths: [390, 470, 700], cards: "" },
  { route: "tokens", widths: [375, 910, 1000], cards: ".ui-surface-area" },
] as const;
// A part that stays in view by itself, and one that comes past in a screen of its own.
const staying = ["page-contents", "article"];
// One script of ideographs, in the sizes of a finger, and one of capitals, in those of a mouse.
const measuredMiddles = ["ja", "en"];
// How far, in px, a row may stand off the middle of its ground.
const allowedOff = 0.65;
// Where a control glows at the edge of something that clips, or right beside another one.
const glowing = ["", "code-block", "approval", "terminal", "feedback"];

const args = process.argv.slice(2);
if (args.some((each) => each !== "--webkit")) {
  console.error("Usage: mise run check:site [--webkit]");
  process.exit(1);
}

const parts = (await readdir(join(root, "preview/demos")))
  .filter((file) => file.endsWith(".tsx"))
  .map((file) => file.replace(/\.tsx$/, ""));
const routes = [
  "",
  "tokens",
  "chat",
  "chat/expenses",
  "chat/supplier",
  "chat/trip",
  "chat/meeting",
  "chat/shopping",
  "chat/proposal",
  ...parts.flatMap((part) =>
    existsSync(join(root, `registry/ui/${part}.tsx`))
      ? [part, `${part}/props`]
      : [part],
  ),
];

const problems = new Set<string>();
type Report = (problem: string) => void;
type Timed = (report: Report) => Promise<void>;
const missed: Timed[] = [];

// For what measures time or movement, which a busy machine can disturb: a fault counts once it shows again, alone.
async function timed(check: Timed) {
  let isMissed = false;
  await check((problem) => {
    isMissed = true;
    console.log(`Tried once more: ${problem}`);
  });
  if (isMissed) missed.push(check);
}

function watch(page: Page, report: (problem: string) => void) {
  page.on("pageerror", (error) => report(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") report(message.text());
  });
  page.on("requestfailed", (request) =>
    report(`${request.url()} ${request.failure()?.errorText ?? ""}`),
  );
  page.on("response", (response) => {
    if (response.status() >= 400)
      report(`${response.url()} ${response.status()}`);
  });
}

// The page of the route stands there alone and whole, without a skeleton and without the page before it.
function isThere(route: string): boolean {
  const [part = "", view] = route.split("/");
  const leaves = document.querySelector(
    ":is(.pv-frame__body, .ui-sidebar-inset__content > *, .pv-part-page__view):is([data-leaving], [data-exchanging], :has(> [data-skeleton])), .pv-later:not([data-here])",
  );
  if (leaves !== null) return false;
  const has = (selector: string) => document.querySelector(selector) !== null;
  if (part === "chat") return has(".ui-chat-thread, [data-broken]");
  if (part === "") return has(".pv-main--opening");
  if (part === "tokens") return has(".pv-motion__durations");
  return (
    document.querySelector(".pv-top__name")?.textContent === part &&
    has(
      view === "props"
        ? ".pv-part, [data-broken]"
        : ".pv-section, .pv-example, [data-broken]",
    )
  );
}

// Row after row, as a reader does it: all tiles at once are too much for Safari's engine.
async function passTiles() {
  for (const tile of document.querySelectorAll(".pv-tile")) {
    tile.scrollIntoView({ block: "center", behavior: "instant" });
    await new Promise((done) => setTimeout(done, 20));
  }
}

const areTilesThere = () => {
  const tiles = [...document.querySelectorAll(".pv-tile")];
  return (
    tiles.length > 0 &&
    tiles.every(
      (tile) =>
        tile.querySelector(".pv-tile__samples, .pv-scene") !== null &&
        tile.querySelector("[data-exchanging]") === null,
    )
  );
};

const start = performance.now();
// Where each tab stands, until it is through.
const standing = new Map<string, string>();
const limit = setTimeout(() => {
  for (const problem of [...problems].sort()) console.error(problem);
  const places = [...standing.values()].join(", ");
  console.error(
    `Not done after ${limitMs / 1000} s. Still open: ${places || "no page, only the browser"}`,
  );
  process.exit(1);
}, limitMs);

const inSafari = args.includes("--webkit");
const site = serveSite(join(root, "preview/dist"));
const browser = await (
  inSafari ? webkit.launch() : chromium.launch({ channel: "chrome" })
).catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});

// As wide as on a desk, on a tablet and on a phone, with every ground under the pointer, as it stands and with every switch and
// fold turned. The page is made narrow and not the window, which would take several times as long.
async function lookAtMiddles(
  page: Page,
  isTouched: boolean,
  report: (problem: string) => void,
) {
  const look = async (width: string) => {
    await page.evaluate((next) => {
      document.body.style.width = next;
    }, width);
    for (const row of await page.evaluate(almostCentred, allowedOff))
      report(row);
    for (const row of await page.evaluate(unevenLines)) report(row);
    for (const row of await page.evaluate(bareSigns)) report(row);
  };
  await page.evaluate(showHoverGrounds, isTouched);
  await look("");
  await look("768px");
  await look("390px");
  await page.evaluate(turnParts);
  await look("390px");
  await look("");
}

async function visit(language: string, tab: number) {
  const own = routes.filter((_, index) => index % tabsPerLanguage === tab);
  const stand = (route: string) =>
    standing.set(`${language} ${tab}`, `#/${route} (${language})`);
  stand(own[0] ?? "");
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  let at = own[0] ?? "";
  let atRest = false;
  // The browser says so once when a part that has just come measures itself in its first frame. One that never stops is
  // found by `restless`.
  const report = (problem: string) => {
    if (atRest && problem.startsWith("ResizeObserver loop")) return;
    problems.add(`#/${at} (${language}): ${problem}`);
  };
  watch(page, report);
  await page.goto(`${site.address}?lang=${language}#/${at}`);
  for (const route of own) {
    at = route;
    stand(route);
    await page.evaluate((next) => {
      location.hash = `#/${next}`;
    }, route);
    try {
      await page.waitForFunction(isThere, route, { timeout: patienceMs });
      const broken = page.locator("[data-broken]");
      if ((await broken.count()) > 0) report(await broken.first().innerText());
      for (const lines of await page.evaluate(offCentre, inkSampleOf(language)))
        report(lines);
      for (const name of await page.evaluate(markedNames)) report(name);
      for (const name of await page.evaluate(bareNames)) report(name);
      for (const value of await page.evaluate(brokenValues)) report(value);
      for (const pair of await page.evaluate(unparallelCorners, false))
        report(pair);
      for (const each of await page.evaluate(buriedTooltips)) report(each);
      for (const each of await page.evaluate(squareGrounds)) report(each);
      for (const fade of await page.evaluate(looseFades)) report(fade);
      for (const line of await page.evaluate(narrowLines)) report(line);
      for (const words of await page.evaluate(crossingWords, "")) report(words);
      for (const field of await page.evaluate(cutFields)) report(field);
      for (const text of await page.evaluate(clippedTexts)) report(text);
      for (const text of await page.evaluate(asideTexts)) report(text);
      // Safari rounds lengths in its own way, above all under a zoom, so it is the one where a part may never settle.
      if (inSafari) {
        atRest = true;
        for (const part of await page.evaluate(restless, watchedFrames))
          report(part);
        atRest = false;
      }
      // Last, for it leaves the parts turned. The tiles are looked at on their own, and a list of props has no rows.
      if (
        route !== "" &&
        !route.endsWith("/props") &&
        measuredMiddles.includes(language)
      )
        await lookAtMiddles(page, language === "ja", report);
    } catch {
      report("The page does not appear");
    }
  }
  await context.close();
  standing.delete(`${language} ${tab}`);
}

// Alone and once, for so many tiles take Safari's engine a while, and what leaks is the same in every language.
async function lookForLeaks(report: Report) {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  standing.set("tiles", "the tiles of the opening page");
  try {
    await page.goto(`${site.address}#/`);
    await page.waitForSelector(".pv-tile", { timeout: patienceMs });
    const limit = Date.now() + patienceMs;
    // On a busy machine a tile may be passed before it has been asked for.
    do await page.evaluate(passTiles);
    while (!(await page.evaluate(areTilesThere)) && Date.now() < limit);
    if (!(await page.evaluate(areTilesThere))) throw new Error("Out of time");
    for (const leak of await page.evaluate(leaksOfTiles))
      problems.add(`#/: ${leak}`);
  } catch {
    report("#/: The tiles do not load");
  }
  await page.close();
  standing.delete("tiles");
}

// Label, value and badge of a row are painted around one middle, in the font of every language.
async function measureRows(language: string, route: keyof typeof rowsOf) {
  const page = await browser.newPage({
    reducedMotion: "reduce",
    deviceScaleFactor: 3,
  });
  standing.set(
    `rows ${route} ${language}`,
    `the rows of #/${route} (${language})`,
  );
  try {
    await page.goto(`${site.address}?lang=${language}#/${route}`);
    await page.waitForFunction(isThere, route, { timeout: patienceMs });
    await page.evaluate(() => document.fonts.ready);
    const rows = await inkOfRows(page, inkSampleOf(language), rowsOf[route]);
    if (rows.length === 0) problems.add(`#/${route} (${language}): No rows`);
    for (const problem of unevenRows(rows))
      problems.add(`#/${route} (${language}): ${problem}`);
  } catch (error) {
    problems.add(
      `#/${route} (${language}): The rows cannot be measured. ${String(error)}`,
    );
  }
  await page.close();
  standing.delete(`rows ${route} ${language}`);
}

async function narrow(
  language: string,
  { route, widths, cards }: (typeof narrowPages)[number],
) {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const name = `narrow #/${route} (${language})`;
  standing.set(name, name);
  try {
    await page.goto(`${site.address}?lang=${language}#/${route}`);
    await page.waitForFunction(isThere, route, { timeout: patienceMs });
    for (const width of widths) {
      await page.setViewportSize({ width, height: 800 });
      await page.waitForTimeout(100);
      for (const words of await page.evaluate(crossingWords, cards))
        problems.add(`#/${route} (${language}, ${width} px): ${words}`);
    }
  } catch {
    problems.add(`#/${route} (${language}): The narrow page does not load`);
  }
  await page.close();
  standing.delete(name);
}

// As wide as a tablet the names of the examples are one line that stays, and what stays in an example keeps below it.
async function lookBelowTheBar(route: string, report: Report) {
  const name = `bar #/${route}`;
  standing.set(name, name);
  const page = await browser.newPage({
    viewport: { width: 700, height: 860 },
    reducedMotion: "reduce",
  });
  try {
    await page.goto(`${site.address}?lang=en#/${route}`);
    await page.waitForFunction(isThere, route, { timeout: patienceMs });
    for (const part of await page.evaluate(
      overTheBar,
      ".pv-examples__contents",
    ))
      report(`#/${route}: ${part}`);
  } catch (error) {
    report(`#/${route}: What stays cannot be looked at. ${String(error)}`);
  }
  await page.close();
  standing.delete(name);
}

// Two tiles in a row on a small phone and on a wide one, and three on a desk, with the larger letters of a finger. At rest and while every scene plays.
async function lookAtTiles(language: string, report: Report) {
  const name = `tiles ${language}`;
  standing.set(name, `the tiles of the opening page (${language})`);
  const page = await browser.newPage({ hasTouch: true });
  try {
    await page.goto(`${site.address}?lang=${language}#/`);
    await page.waitForSelector(".pv-tile", { timeout: patienceMs });
    await page.addStyleTag({
      content: ".pv-tile__stage { content-visibility: visible !important; }",
    });
    for (const width of [360, 470, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      // On a busy machine a tile may be passed before it has been asked for.
      do await page.evaluate(passTiles);
      while (!(await page.evaluate(areTilesThere)));
      await page.evaluate(() => {
        for (const tile of document.querySelectorAll(".pv-tile"))
          tile.dispatchEvent(
            new PointerEvent("pointerover", { bubbles: true }),
          );
      });
      // What is on its way passes over edges, so only what is found twice running counts.
      let before: readonly string[] = [];
      for (let look = 0; look < 5; look += 1) {
        await page.waitForTimeout(400);
        const found = [
          ...(await page.evaluate(brokenTiles)),
          ...(await page.evaluate(cutLabels)),
          ...(await page.evaluate(cutCorners)),
          ...(await page.evaluate(bareNames)),
          ...(measuredMiddles.includes(language)
            ? await page.evaluate(almostCentred, allowedOff)
            : []),
        ];
        for (const problem of found)
          if (before.includes(problem))
            problems.add(`#/ (${language}, ${width} px): ${problem}`);
        before = found;
      }
    }
  } catch (error) {
    report(`#/ (${language}): The tiles stop. ${String(error)}`);
  }
  await page.close();
  standing.delete(name);
}

async function watchSteps(report: Report) {
  const page = await browser.newPage();
  standing.set("steps", "the steps of a run on the opening page");
  try {
    await page.goto(`${site.address}#/`);
    await page.waitForSelector('[data-piece="run"]', { timeout: patienceMs });
    for (const problem of await page.evaluate(restlessSteps, patienceMs))
      report(`#/: ${problem}`);
  } catch {
    report("#/: The steps of the run do not appear");
  }
  await page.close();
  standing.delete("steps");
}

async function switchSides(report: Report) {
  standing.set("sides", "the banner in both sides");
  try {
    for (const fault of await bannerFaults(browser, `${site.address}#/`))
      report(`#/: ${fault}`);
  } catch (error) {
    report(`#/: The banner cannot be compared. ${String(error)}`);
  }
  standing.delete("sides");
}

async function lookAtLights(route: string, report: Report) {
  const page = await browser.newPage();
  standing.set(`light ${route}`, `the light on #/${route}`);
  try {
    await page.addInitScript(holdLights);
    await page.goto(`${site.address}?lang=en#/${route}`);
    await page.waitForFunction(isThere, route, { timeout: patienceMs });
    for (const problem of await cutLights(page))
      report(`#/${route}: ${problem}`);
  } catch (error) {
    report(`#/${route}: The light cannot be looked at. ${String(error)}`);
  }
  await page.close();
  standing.delete(`light ${route}`);
}

// A conversation goes on downwards alone. In a wide window, on a phone, on a slow machine and without motion.
async function watchThread(
  report: Report,
  play: typeof unsteadySteps,
  width: number,
  { slow = false, still = false } = {},
) {
  const where = [`${width} px`, slow && "slow", still && "without motion"]
    .filter(Boolean)
    .join(", ");
  const name = `${play.name} ${where}`;
  standing.set(name, `${play.name} in the chat, ${where}`);
  const context = await browser.newContext({
    viewport: { width, height: 760 },
    reducedMotion: still ? "reduce" : "no-preference",
  });
  const page = await context.newPage();
  try {
    if (slow)
      await (
        await context.newCDPSession(page)
      ).send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await page.goto(`${site.address}?lang=en#/chat`);
    await page.waitForFunction(isThere, "chat", { timeout: patienceMs });
    await page.waitForTimeout(500);
    for (const problem of await play(page))
      report(`#/chat (${where}): ${problem}`);
  } catch (error) {
    report(`#/chat (${where}): ${play.name} stops. ${String(error)}`);
  }
  await context.close();
  standing.delete(name);
}

const watchThreads = () =>
  Promise.all(
    [unsteadySteps, unsteadyCard].flatMap((play) => [
      timed((report) => watchThread(report, play, 1280)),
      timed((report) => watchThread(report, play, 390)),
      timed((report) => watchThread(report, play, 1280, { still: true })),
      ...(inSafari
        ? []
        : [timed((report) => watchThread(report, play, 1280, { slow: true }))]),
    ]),
  );

// A select without a choice: no gold lies over the ground under the pointer.
async function lookForFlashes(report: Report) {
  const page = await browser.newPage();
  standing.set("flashes", "the pointer over a select");
  const trigger = '[data-example="placeholder"] .ui-field-trigger';
  try {
    await page.goto(`${site.address}#/select/placeholder`);
    const own = page.locator(trigger).first();
    await own.waitFor({ timeout: patienceMs });
    await page.waitForFunction(isThere, "select", { timeout: patienceMs });
    await own.scrollIntoViewIfNeeded();
    const found = [...(await flashesOver(page, trigger))];
    // By a key, after which every row that takes the focus has its ring too.
    await own.focus();
    await page.keyboard.press("Enter");
    await page.waitForSelector(".ui-option-popup[data-open]", {
      timeout: patienceMs,
    });
    await page.waitForTimeout(300);
    found.push(...(await flashesOver(page, ".ui-option")));
    for (const flash of found) report(`#/select: ${flash}`);
  } catch {
    report("#/select: The pointer finds no select");
  }
  await page.close();
  standing.delete("flashes");
}

// Where the boxes of a code are, once they stand still and a press on each would reach the code.
async function boxesAtRest(root: Element, patience: number) {
  const until = performance.now() + patience;
  await document.fonts.ready;
  let before = "";
  let still = 0;
  while (performance.now() < until) {
    const boxes = [...root.querySelectorAll(".ui-code-input__place")].map(
      (box) => {
        const { x, y, width, height } = box.getBoundingClientRect();
        return { left: x, x: x + width / 2, y: y + height / 2 };
      },
    );
    const now = JSON.stringify(boxes);
    const areReached =
      boxes.length > 0 &&
      boxes.every(({ x, y }) => root.contains(document.elementFromPoint(x, y)));
    still = areReached && now === before ? still + 1 : 0;
    if (still === 10) return boxes;
    before = now;
    await new Promise(requestAnimationFrame);
  }
  throw new Error(
    `The boxes do not come to rest in view within ${patience / 1000} s`,
  );
}

// Listens from the moment it returns, so no press comes before it. `frames` ends after the last press or its patience.
function watchRing(
  root: Element,
  {
    presses,
    patience,
  }: { readonly presses: number; readonly patience: number },
) {
  const ring = root.querySelector(".ui-code-input__ring");
  if (ring === null) throw new Error("The code has no ring");
  const seen: RingFrame[] = [];
  const until = performance.now() + patience;
  let press = -1;
  let last = Infinity;
  const count = () => {
    press += 1;
    last = performance.now();
  };
  root.addEventListener("pointerdown", count, true);
  const frames = new Promise<RingFrame[]>((done, fail) => {
    const look = () => {
      seen.push({ press, at: ring.getBoundingClientRect().left });
      const isOver = press >= presses - 1 && performance.now() >= last + 500;
      const isLate = performance.now() >= until;
      if (!isOver && !isLate) return void requestAnimationFrame(look);
      root.removeEventListener("pointerdown", count, true);
      if (isOver) done(seen);
      else
        fail(
          new Error(
            `Only ${press + 1} of ${presses} presses reached the code within ${patience / 1000} s`,
          ),
        );
    };
    look();
  });
  // Nobody asks for it before the presses are made.
  frames.catch(() => undefined);
  return { frames };
}

// The boxes of a code pressed one after the other, also while the ring is still on its way.
async function followRing(report: Report) {
  const page = await browser.newPage();
  standing.set("ring", "the ring of a code");
  const place = "#/code-input/hidden-digits";
  try {
    await page.goto(`${site.address}${place}`);
    const code = page.locator('[data-example="hidden-digits"] .ui-code-input');
    await code.waitFor({ timeout: patienceMs });
    await code.scrollIntoViewIfNeeded();
    for (const [holdMs, pauseMs] of [
      [30, 40],
      [80, 160],
    ] as const) {
      const order = [0, 2, 0, 1];
      const boxes = await code.evaluate(boxesAtRest, patienceMs);
      const watch = await code.evaluateHandle(watchRing, {
        presses: order.length,
        patience: patienceMs,
      });
      for (const index of order) {
        const box = boxes[index];
        if (box === undefined) continue;
        await page.mouse.move(box.x, box.y, { steps: 3 });
        await page.mouse.down();
        await page.waitForTimeout(holdMs);
        await page.mouse.up();
        await page.waitForTimeout(pauseMs);
      }
      const goals = order.map((index) => boxes[index]?.left ?? 0);
      const detours = detoursOf(
        await watch.evaluate(({ frames }) => frames),
        goals,
      );
      if (detours.length > 0)
        report(
          `${place}: The ring goes away from the pressed box in ${detours.length} frames`,
        );
    }
  } catch (error) {
    report(`${place}: The ring cannot be followed. ${String(error)}`);
  }
  await page.close();
  standing.delete("ring");
}

await Promise.all(
  completeLanguages.flatMap((language) =>
    Array.from({ length: tabsPerLanguage }, (_, tab) => visit(language, tab)),
  ),
);
await Promise.all([
  timed(lookForLeaks),
  timed(watchSteps),
  timed(lookForFlashes),
  timed(followRing),
  timed(switchSides),
  ...staying.map((route) => timed((report) => lookBelowTheBar(route, report))),
]);
// All of them at once are over forty pages, and on a busy machine some do not load in time.
await Promise.all(
  completeLanguages.map(async (language) => {
    await measureRows(language, "agent-field");
    await measureRows(language, "chat");
    await measureRows(language, "ranked-choice");
    await measureRows(language, "price-offers");
    await measureRows(language, "alternatives");
    await measureRows(language, "step-track");
    for (const each of narrowPages) await narrow(language, each);
  }),
);
await Promise.all(
  completeLanguages.map((language) =>
    timed((report) => lookAtTiles(language, report)),
  ),
);
await Promise.all([
  ...glowing.map((route) => timed((report) => lookAtLights(route, report))),
  watchThreads(),
]);
limit.refresh();
for (const check of missed) await check((problem) => problems.add(problem));
await browser.close();
await site.stop();

for (const problem of [...problems].sort()) console.error(problem);
const seconds = Math.round((performance.now() - start) / 1000);
console.log(
  `${routes.length * completeLanguages.length} pages, ${problems.size} problems, ${seconds} s`,
);
process.exit(problems.size === 0 ? 0 : 1);
