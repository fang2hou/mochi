import { existsSync } from "node:fs";
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { chromium, type Page, webkit } from "playwright-core";
import { sideGroups } from "../preview/src/groups";
import { completeLanguages, type SiteLanguage } from "../preview/src/languages";
import { leastSideWidths } from "../preview/src/side-widths";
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
import { cutRings } from "./cut-rings";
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
import { sharedForms } from "./shared-forms";
import { squareGrounds } from "./square-grounds";
import { almostCentred, showHoverGrounds, turnParts } from "./true-middle";
import { unevenSideRows } from "./side-rows";
import { unsteadyCard, unsteadySteps } from "./steady-thread";
import { unparallelCorners } from "./parallel-corners";
import { visitsOf } from "./site-visits";
import { detoursOf, type RingFrame } from "./ring-ways";

// Opens the pages of the built preview and names whatever goes wrong there. Which one in which language: `site-visits.ts`.
const root = join(import.meta.dir, "..");
// A letter as high and as deep as most of its script; Latin ones stand on the baseline.
const inkSampleOf = (language: string) =>
  /^(?:ja|zh)/.test(language) ? "国" : language === "ko" ? "한" : "H";
// A crowd of pages runs out of patience.
const tabs = 12;
// A tab that begins in another language loads the site anew.
const visitsInATab = 24;
const patienceMs = 15_000;
// A page that never answers would hold up everything after it.
const limitMs = 420_000;
const picturesMs = 60_000;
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

const parts = (await readdir(join(root, "preview/demos")))
  .filter((file) => file.endsWith(".tsx"))
  .map((file) => file.replace(/\.tsx$/, ""));
const screens = [
  "",
  "tokens",
  "screens",
  "chat",
  "chat/expenses",
  "chat/supplier",
  "chat/trip",
  "chat/meeting",
  "chat/shopping",
  "chat/proposal",
];
const allVisits = visitsOf(
  parts,
  screens,
  (part) => existsSync(join(root, `registry/ui/${part}.tsx`)),
  completeLanguages,
);
// Pages to look at alone, in every language; the opening page is called "opening".
const wanted = args
  .filter((each) => each !== "--webkit")
  .map((each) => (each === "opening" ? "" : each));
if (wanted.some((each) => !screens.includes(each) && !parts.includes(each))) {
  console.error("Usage: mise run check:site [--webkit] [page…]");
  process.exit(1);
}
const isWanted = (route: string) =>
  wanted.length === 0 || wanted.includes(route.replace(/\/props$/, ""));

const visits =
  wanted.length === 0
    ? allVisits
    : wanted.flatMap((route) =>
        completeLanguages.map((language) => ({ language, route })),
      );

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
  if (leaves !== null) {
    // Nobody has to wait for one page to fade into the other.
    for (const fade of document.getAnimations())
      if (
        fade instanceof CSSTransition ||
        fade.effect?.getComputedTiming().endTime !== Infinity
      )
        fade.finish();
    return false;
  }
  const has = (selector: string) => document.querySelector(selector) !== null;
  if (part === "chat") return has(".ui-chat-thread, [data-broken]");
  if (part === "") return has(".pv-main--opening");
  if (part === "tokens") return has(".pv-motion__durations");
  if (part === "screens") return has(".pv-screens .pv-tile");
  return (
    document.querySelector(".pv-top__name")?.textContent === part &&
    has(
      view === "props"
        ? ".pv-part, [data-broken]"
        : ".pv-section, .pv-example, .pv-screen, [data-broken]",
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

// In Japanese as under a finger and in English as under a mouse, with every ground under the pointer: at rest as wide as
// what one holds there, and with every switch and fold turned on a phone and on a desk. The page is made narrow and not
// the window, which would take several times as long.
async function lookAtMiddles(
  page: Page,
  isTouched: boolean,
  report: (problem: string) => void,
) {
  const [own, other] = isTouched ? ["390px", ""] : ["", "390px"];
  const look = async (width: string) => {
    await page.evaluate((next) => {
      document.body.style.width = next;
    }, width);
    // What works out its size from its room follows a frame later.
    await page.evaluate(paintedTwice);
    for (const row of await page.evaluate(almostCentred, allowedOff))
      report(row);
    for (const row of await page.evaluate(unevenLines)) report(row);
    for (const row of await page.evaluate(bareSigns)) report(row);
  };
  await page.evaluate(showHoverGrounds, isTouched);
  await look(own);
  await page.evaluate(turnParts);
  await look(own);
  await look(other);
  // The next page is opened in the same tab.
  await page.evaluate(() => document.body.style.removeProperty("width"));
}

async function visit(language: string, own: readonly string[]) {
  const name = `${language} ${own[0]}`;
  const stand = (route: string) =>
    standing.set(name, `#/${route} (${language})`);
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
      // What was built last asks for its letters when it is painted.
      await page.evaluate(paintedTwice);
      await page.evaluate(() => document.fonts.ready);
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
      for (const field of await page.evaluate(sharedForms)) report(field);
      for (const text of await page.evaluate(clippedTexts)) report(text);
      for (const text of await page.evaluate(asideTexts)) report(text);
      // Safari rounds lengths in its own way, above all under a zoom, so it is the one where a part may never settle.
      if (inSafari) {
        atRest = true;
        for (const part of await page.evaluate(restless, watchedFrames))
          report(part);
        atRest = false;
      }
      // On a phone `rings.ts` does it, for that takes a window of its own.
      if (language === "en" && parts.includes(route)) {
        await page.keyboard.press("Tab");
        for (const ring of await page.evaluate(
          cutRings,
          ":is(.pv-example, .pv-live) *",
        ))
          report(ring);
      }
      // Last, for it leaves the parts turned. The tiles are looked at on their own, and a list of props has no rows.
      if (
        route !== "" &&
        route !== "screens" &&
        !route.endsWith("/props") &&
        measuredMiddles.includes(language)
      )
        await lookAtMiddles(page, language === "ja", report);
    } catch {
      report("The page does not appear");
    }
  }
  await context.close();
  standing.delete(name);
}

const rowRoutes = Object.keys(rowsOf) as (keyof typeof rowsOf)[];

// Label, value and badge of a row are painted around one middle. What is wrong in a row is so in every script, and what is
// wrong in a font in every row, so each row is measured in two scripts in turn.
async function measureRows(language: string, route: keyof typeof rowsOf) {
  const page = await browser.newPage({
    reducedMotion: "reduce",
    deviceScaleFactor: 3,
  });
  const name = `the rows of #/${route} (${language})`;
  const report = (problem: string) =>
    problems.add(`#/${route} (${language}): ${problem}`);
  standing.set(name, name);
  try {
    await page.goto(`${site.address}?lang=${language}#/${route}`);
    await page.waitForFunction(isThere, route, { timeout: patienceMs });
    await page.evaluate(() => document.fonts.ready);
    const rows = await inkOfRows(page, inkSampleOf(language), rowsOf[route]);
    if (rows.length === 0) report("No rows");
    for (const problem of unevenRows(rows)) report(problem);
  } catch (error) {
    report(`The rows cannot be measured. ${String(error)}`);
  }
  await page.close();
  standing.delete(name);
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

// Beside the desk, with three tiles in a row, each language has them two in a row on a wide phone or on a small one, where
// the longest words are.
const narrowTiles: Record<SiteLanguage, number> = {
  ja: 360,
  zh: 470,
  "zh-Hant": 360,
  en: 470,
  ko: 470,
  fr: 360,
};

// On a busy machine two looks may otherwise see one and the same frame of a movement.
const paintedTwice = () =>
  new Promise((done) =>
    requestAnimationFrame(() => requestAnimationFrame(done)),
  );

// With the larger letters of a finger, at rest and while every scene plays. They load on the desk, where it takes a third
// of the time, and all of them are near at once in a window as high as the page; Safari's engine takes them one after the
// other.
async function lookAtTiles(language: SiteLanguage, report: Report) {
  const name = `the tiles of the opening page (${language})`;
  standing.set(name, name);
  const page = await browser.newPage({
    hasTouch: true,
    viewport: { width: 1280, height: inSafari ? 900 : 40_000 },
  });
  page.setDefaultTimeout(patienceMs);
  const areThere = async () => {
    while (!(await page.evaluate(areTilesThere)))
      await (inSafari ? page.evaluate(passTiles) : page.waitForTimeout(100));
  };
  try {
    await page.goto(`${site.address}?lang=${language}#/`);
    await page.waitForSelector(".pv-tile", { timeout: patienceMs });
    await areThere();
    for (const leak of await page.evaluate(leaksOfTiles))
      problems.add(`#/: ${leak}`);
    await page.addStyleTag({
      content: ".pv-tile__stage { content-visibility: visible !important; }",
    });
    for (const width of [1280, narrowTiles[language]]) {
      await page.setViewportSize({ width, height: 900 });
      await areThere();
      await page.evaluate(() => {
        for (const tile of document.querySelectorAll(".pv-tile"))
          tile.dispatchEvent(
            new PointerEvent("pointerover", { bubbles: true }),
          );
      });
      // What is on its way passes over edges, so only what is found twice running counts, and what is still there at the
      // end needs no second try.
      const twice = new Set<string>();
      let before: readonly string[] = [];
      for (let look = 0; look < 5; look += 1) {
        await page.waitForTimeout(400);
        await page.evaluate(paintedTwice);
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
          if (before.includes(problem)) twice.add(problem);
        before = found;
      }
      for (const problem of twice) {
        const named = `#/ (${language}, ${width} px): ${problem}`;
        if (before.includes(problem)) problems.add(named);
        else report(named);
      }
    }
  } catch (error) {
    report(`#/ (${language}): The tiles stop. ${String(error)}`);
  }
  await page.close();
  standing.delete(name);
}

const namesWithoutPicture = () =>
  [...document.querySelectorAll(".pv-screen-tile")]
    .filter((tile) => tile.querySelector("[data-still]") === null)
    .map((tile) => tile.querySelector("code")?.textContent);

// Each screen is looked at on its own page in every language; here it has to come, and to leave nothing behind.
async function lookAtPictures(report: Report) {
  const name = "the pictures of #/screens";
  standing.set(name, name);
  const page = await browser.newPage({
    viewport: { width: 1280, height: 40_000 },
  });
  const until = performance.now() + picturesMs;
  try {
    await page.goto(`${site.address}?lang=ja#/screens`);
    await page.waitForSelector(".pv-screen-tile", { timeout: patienceMs });
    let missing = await page.evaluate(namesWithoutPicture);
    while (missing.length > 0 && performance.now() < until) {
      await page.waitForTimeout(200);
      missing = await page.evaluate(namesWithoutPicture);
    }
    if (missing.length > 0)
      report(`#/screens: No picture of ${missing.join(", ")}`);
    for (const leak of await page.evaluate(leaksOfTiles))
      report(`#/screens: ${leak}`);
  } catch (error) {
    report(`#/screens: The pictures stop. ${String(error)}`);
  }
  await page.close();
  standing.delete(name);
}

// As narrow as it can be drawn, with a few pixels less for the edge that gives, and in the drawer of a phone.
async function lookAtSide(language: SiteLanguage, report: Report) {
  const name = `the sidebar (${language})`;
  standing.set(name, name);
  const look = async (isPhone: boolean, route: "tokens" | "screens") => {
    const page = await browser.newPage({
      viewport: isPhone
        ? { width: 390, height: 844 }
        : { width: 1280, height: 900 },
      hasTouch: isPhone,
      ...(!inSafari && { isMobile: isPhone }),
      reducedMotion: "reduce",
    });
    page.setDefaultTimeout(patienceMs);
    await page.addInitScript((open) => {
      localStorage.setItem("preview-open-groups", open);
      localStorage.setItem("preview-sidebar", '{"width":1}');
    }, JSON.stringify(sideGroups));
    await page.goto(`${site.address}?lang=${language}#/${route}`);
    if (isPhone) await page.locator(".pv-head__navigation button").click();
    await page.locator(".pv-side-group__row").first().waitFor();
    if (!isPhone)
      await page.addStyleTag({
        content: `:is(.ui-sidebar-place, .ui-sidebar-sheet) { --sidebar-size: ${leastSideWidths[language] - 7}px !important; }`,
      });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(paintedTwice);
    for (const row of await page.evaluate(unevenSideRows))
      report(`#/${route} (${language}${isPhone ? ", phone" : ""}): ${row}`);
    await page.close();
  };
  try {
    await Promise.all(
      (["tokens", "screens"] as const).flatMap((route) => [
        look(false, route),
        look(true, route),
      ]),
    );
  } catch (error) {
    report(`#/ (${language}): The sidebar cannot be read. ${String(error)}`);
  }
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

const chunks = completeLanguages.flatMap((language) => {
  const own = visits
    .filter((each) => each.language === language)
    .map(({ route }) => route);
  return Array.from(
    { length: Math.ceil(own.length / visitsInATab) },
    (_, index) => () =>
      visit(
        language,
        own.slice(index * visitsInATab, (index + 1) * visitsInATab),
      ),
  );
});
type Job = readonly [route: string, run: () => Promise<void>];
const run = (jobs: readonly Job[], tabs = jobs.length) => {
  const left = jobs.filter(([route]) => isWanted(route));
  return Promise.all(
    Array.from({ length: tabs }, async () => {
      for (let next = left.shift(); next; next = left.shift()) await next[1]();
    }),
  );
};

await run(
  [
    ...glowing.map((route): Job => [
      route,
      () => timed((report) => lookAtLights(route, report)),
    ]),
    ...staying.map((route): Job => [
      route,
      () => timed((report) => lookBelowTheBar(route, report)),
    ]),
    ...rowRoutes.flatMap((route, index) =>
      (index % 2 === 0 ? ["ja", "en"] : ["zh", "ko"]).map((language): Job => [
        route,
        () => measureRows(language, route),
      ]),
    ),
    ...completeLanguages.flatMap((language) =>
      narrowPages.map((each): Job => [
        each.route,
        () => narrow(language, each),
      ]),
    ),
    ...completeLanguages.map((language): Job => [
      "",
      () => timed((report) => lookAtSide(language, report)),
    ]),
    ...chunks.map((chunk): Job => [wanted[0] ?? "", chunk]),
  ],
  tabs,
);
// What measures time and movement, without the crowd.
await run([
  ["", () => timed(watchSteps)],
  ["", () => timed(switchSides)],
  ["select", () => timed(lookForFlashes)],
  ["code-input", () => timed(followRing)],
  ["chat", async () => void (await watchThreads())],
]);
await run([
  ...completeLanguages.map((language): Job => [
    "",
    () => timed((report) => lookAtTiles(language, report)),
  ]),
  ["screens", () => timed(lookAtPictures)],
]);
limit.refresh();
for (const check of missed) await check((problem) => problems.add(problem));
await browser.close();
await site.stop();

for (const problem of [...problems].sort()) console.error(problem);
const seconds = Math.round((performance.now() - start) / 1000);
console.log(`${visits.length} pages, ${problems.size} problems, ${seconds} s`);
process.exit(problems.size === 0 ? 0 : 1);
