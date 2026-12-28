import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { $ } from "bun";
import { type Browser, chromium } from "playwright-core";
import { unrestOf } from "./at-rest";
import { serveSite } from "./built-site";
import { benchPage, weigh, type Weight } from "./perf-build";
import { changesAgainstMain } from "./perf-changes";
import { count, openBench, time, trace, type OpenBench } from "./perf-measure";
import {
  brokenLimits,
  limitsOf,
  reportOf,
  type Accepted,
  type Measured,
} from "./perf-report";
import type { TraceEvent } from "./perf-trace";
import type { Bench } from "../bench/case";

declare const bench: Bench;

const root = join(import.meta.dir, "..");
process.chdir(root);
const acceptedFile = "bench/accepted.json";
const args = process.argv.slice(2);
const options = new Set(args.filter((arg) => arg.startsWith("--")));
const wanted = args.filter((arg) => !arg.startsWith("--"));
const isAccepting = options.has("--accept");
const isWhole = options.has("--all");
const isPages = options.has("--pages");
const countingTabs = 4;
const timingTabs = 2;

// Nothing of these stands in the page by itself.
const withoutCase = new Set(["lazy-module", "use-scale-correction"]);

const restingRoutes = ["", "chat", "tokens"];
const patienceMs = 10_000;
// Elements whose styles are worked out on the way from the opening page to the tokens, each as often as it happens:
// about 13,000. Where each token asks the page for itself they are hundreds of thousands.
const mostStyled = 40_000;

// The same for another side and another theme on the opening page: about 7,000, which is every element once and what
// has a transition of its own a second time. A look for the root that is handed down, such as `::selection`, or a colour
// asked for in between doubles it.
const mostStyledByLook = 10_000;

const start = performance.now();
const { changed, touched } =
  isWhole || isPages || wanted.length > 0
    ? { changed: wanted, touched: [] }
    : await changesAgainstMain();
const page = await benchPage();
const browsers = await Promise.all(
  Array.from({ length: countingTabs }, () =>
    chromium.launch({ channel: "chrome" }),
  ),
);

// A hook or a part of another suffix stands in a file without JSX.
async function sourceOf(name: string) {
  const file = `registry/ui/${name}.tsx`;
  return (await Bun.file(file).exists()) ? file : `registry/ui/${name}.ts`;
}

const acceptedNow = async (): Promise<Accepted> => {
  const file = Bun.file(acceptedFile);
  return (await file.exists()) ? ((await file.json()) as Accepted) : {};
};

// Parts that were not measured keep what they have.
async function accept(measured: readonly Measured[], all: readonly string[]) {
  const now = {
    ...(await acceptedNow()),
    ...Object.fromEntries(measured.map((part) => [part.name, limitsOf(part)])),
  };
  const kept = Object.fromEntries(
    Object.entries(now)
      .filter(([name]) => all.includes(name))
      .toSorted(([one], [other]) => one.localeCompare(other)),
  );
  await Bun.write(acceptedFile, `${JSON.stringify(kept, null, 2)}\n`);
}

async function shared<Result>(
  names: readonly string[],
  tabs: number,
  work: (tab: OpenBench, name: string) => Promise<Result>,
) {
  const waiting = [...names];
  const results = new Map<string, Result>();
  await Promise.all(
    browsers.slice(0, tabs).map(async (browser) => {
      const tab = await openBench(browser, page.address);
      for (let name = waiting.shift(); name; name = waiting.shift())
        results.set(name, await work(tab, name));
      await tab.page.context().close();
    }),
  );
  return results;
}

const styledIn = (events: readonly TraceEvent[]) =>
  events
    .filter(({ name }) => name === "UpdateLayoutTree")
    .reduce((sum, { args }) => sum + (args?.elementCount ?? 0), 0);

async function changesOfLook(browser: Browser, address: string) {
  const tab = await browser.newPage({ colorScheme: "light" });
  await tab.goto(`${address}#/`);
  await tab.waitForSelector(".pv-main--opening");
  await tab.waitForTimeout(3000);
  const cdp = await tab.context().newCDPSession(tab);
  const problems: string[] = [];
  for (const [look, control] of [
    ["dark", ".pv-head__tools .pv-head__speed + * [role=radio]:last-of-type"],
    ["ui-theme-matcha", ".pv-flavour:nth-of-type(4)"],
  ] as const) {
    const events = await trace(cdp, async () => {
      await tab.click(control);
      await tab.waitForSelector(`html.${look}`, { timeout: patienceMs });
      await tab.waitForTimeout(500);
    });
    const styled = styledIn(events);
    console.log(`#/ to ${look}: ${styled} elements styled`);
    if (styled > mostStyledByLook)
      problems.push(
        `#/: ${styled} elements styled for ${look}, ${mostStyledByLook} at most`,
      );
  }
  await tab.close();
  return problems;
}

async function changeOfPage(browser: Browser, address: string) {
  const tab = await browser.newPage();
  await tab.goto(`${address}#/`);
  await tab.waitForSelector(".pv-main--opening");
  await tab.waitForTimeout(1000);
  const cdp = await tab.context().newCDPSession(tab);
  const events = await trace(cdp, async () => {
    await tab.click('.pv-nav a[href="#/tokens"]');
    await tab.waitForSelector(".pv-motion__durations", { timeout: patienceMs });
  });
  await tab.close();
  const styled = styledIn(events);
  console.log(`From #/ to #/tokens: ${styled} elements styled`);
  return styled > mostStyled
    ? [
        `#/tokens: ${styled} elements styled on the way there, ${mostStyled} at most`,
      ]
    : [];
}

async function pagesAtWork(browser: Browser) {
  await $`mise run build`.quiet();
  const site = serveSite("preview/dist");
  const problems: string[] = [];
  for (const route of restingRoutes) {
    const tab = await browser.newPage();
    await tab.goto(`${site.address}#/${route}`);
    await tab.waitForSelector("main");
    for (const problem of await unrestOf(tab, patienceMs))
      problems.push(`#/${route}: ${problem}`);
    await tab.close();
  }
  problems.push(
    ...(await changeOfPage(browser, site.address)),
    ...(await changesOfLook(browser, site.address)),
  );
  await site.stop();
  return problems;
}

try {
  const all = await (async () => {
    const tab = await openBench(browsers[0]!, page.address);
    const names = await tab.page.evaluate(() => bench.names);
    await tab.page.context().close();
    return names;
  })();
  // A page of whole screens has no part of its own.
  const own = new Set(
    (await readdir("registry/ui")).map((file) => file.replace(/\.tsx?$/, "")),
  );
  const parts = (await readdir("preview/demos"))
    .map((file) => file.replace(/\.tsx$/, ""))
    .filter((name) => own.has(name));
  const missing = parts.filter(
    (name) => !all.includes(name) && !withoutCase.has(name),
  );
  if (missing.length > 0) {
    console.error(`bench/ has no case for ${missing.join(", ")}`);
    process.exitCode = 1;
  }
  const unknown = wanted.filter((name) => !all.includes(name));
  if (unknown.length > 0) {
    console.error(`There is no case for ${unknown.join(", ")}`);
    process.exitCode = 1;
  }
  const known = (names: readonly string[]) =>
    names.filter((name) => all.includes(name));
  // Those that only take along what has changed are held to their limits and not timed.
  const shown = isWhole ? all : known(changed);
  const names = [...shown, ...known(touched)];

  const weights = new Map<string, Weight>(
    await Promise.all(
      names.map(
        async (name) =>
          [name, await weigh(await sourceOf(name))] as [string, Weight],
      ),
    ),
  );
  const counts = await shared(names, countingTabs, async (tab, name) => ({
    mochi: await count(tab, name, "mochi"),
    ...(!isAccepting &&
      shown.includes(name) && { bare: await count(tab, name, "bare") }),
  }));
  const times = isAccepting ? undefined : await shared(shown, timingTabs, time);
  const measured: Measured[] = names.map((name) => {
    const timed = times?.get(name);
    return {
      name,
      weight: weights.get(name)!,
      counts: counts.get(name)!,
      ...(timed && { times: timed }),
    };
  });
  if (isAccepting) await accept(measured, all);
  else {
    const inTable = measured.filter(({ name }) => shown.includes(name));
    if (inTable.length > 0) {
      const report = reportOf(inTable);
      await Bun.write(
        "bench/results/perf.json",
        JSON.stringify(inTable, null, 2),
      );
      await Bun.write("bench/results/perf.md", report);
      console.log(report);
    }
    const problems = [
      ...brokenLimits(measured, await acceptedNow()),
      ...(isPages ? await pagesAtWork(browsers[0]!) : []),
    ];
    for (const problem of problems) console.error(problem);
    if (problems.length > 0) process.exitCode = 1;
  }
  const seconds = Math.round((performance.now() - start) / 1000);
  console.log(
    isPages
      ? `${restingRoutes.length} pages at rest, ${seconds} s`
      : names.length === 0
        ? "No part has changed against origin/main"
        : `Measured ${shown.length}, held ${names.length - shown.length} more to their limits, ${seconds} s`,
  );
} finally {
  await Promise.all(browsers.map((browser) => browser.close()));
  await page.remove();
}
