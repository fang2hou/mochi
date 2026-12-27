// `check --page` of the setup: opens addresses in a browser that is there already and measures what is drawn.
import { asideTexts } from "../../tooling/aside-texts";
import { bareSigns } from "../../tooling/bare-signs";
import { clippedTexts } from "../../tooling/clipped-texts";
import { crossingWords } from "../../tooling/crossing-words";
import { offCentre } from "../../tooling/ink-centre";
import { unparallelCorners } from "../../tooling/parallel-corners";
import { almostCentred } from "../../tooling/true-middle";
import { unevenLines } from "../../tooling/uneven-lines";
import { findBrowser, startBrowser, type Tab } from "./browser";

const widths = [390, 768, 1280];
const patienceMs = 10_000;
const limitMs = 30_000;
// A font of the project may round its lines in another way than ours.
const allowed = 1;

// In the page: resolves once nothing has been added for a while and the fonts are there.
async function settle(patience: number) {
  const until = performance.now() + patience;
  let last = performance.now();
  const watch = new MutationObserver(() => {
    last = performance.now();
  });
  watch.observe(document, { childList: true, subtree: true });
  while (
    performance.now() < until &&
    (document.readyState !== "complete" || performance.now() - last < 400)
  )
    await new Promise((done) => setTimeout(done, 50));
  watch.disconnect();
  await document.fonts.ready;
  return {
    address: location.href,
    elements: document.body.childElementCount,
    language: document.documentElement.lang,
  };
}

const sampleOf = (language: string) =>
  /^(?:ja|zh)/.test(language) ? "国" : /^ko/.test(language) ? "한" : "H";

async function measure(tab: Tab, language: string): Promise<readonly string[]> {
  return [
    ...(await tab.run(almostCentred, allowed)),
    ...(await tab.run(offCentre, sampleOf(language))),
    ...(await tab.run(unevenLines)),
    ...(await tab.run(asideTexts)),
    ...(await tab.run(unparallelCorners, true)),
    ...(await tab.run(bareSigns)),
    ...(await tab.run(clippedTexts)),
    ...(await tab.run(crossingWords)),
  ];
}

async function lookAt(tab: Tab, address: string, width: number) {
  // A phone has a finger, and larger letters with it.
  const isPhone = width < 600;
  await tab.ask("Emulation.setDeviceMetricsOverride", {
    width,
    height: isPhone ? 844 : 900,
    deviceScaleFactor: 2,
    mobile: isPhone,
  });
  await tab.ask("Emulation.setTouchEmulationEnabled", { enabled: isPhone });
  await tab.ask("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });
  const { errorText } = await tab.ask("Page.navigate", { url: address });
  if (typeof errorText === "string") throw new Error(errorText);
  const page = await tab.run(settle, patienceMs);
  if (page.address.startsWith("chrome-error:") || page.elements === 0)
    throw new Error("The page is empty");
  return measure(tab, page.language);
}

// A page that never comes to rest would hold up whoever waits for the answer.
const inTime = <Result>(work: Promise<Result>): Promise<Result> => {
  let timer: ReturnType<typeof setTimeout>;
  const late = new Promise<never>((_, fail) => {
    timer = setTimeout(
      () => fail(new Error(`Not done after ${limitMs / 1000} s`)),
      limitMs,
    );
  });
  return Promise.race([work, late]).finally(() => clearTimeout(timer));
};

const isAddress = (text: string) => /^(?:https?|file):\/\//.test(text);

/** Prints what it finds and returns the exit code: 1 for faults, 2 for a wrong address, 3 without a browser, 4 when a page does not load. */
export async function look(addresses: readonly string[]): Promise<number> {
  if (addresses.length === 0 || !addresses.every(isAddress)) {
    console.error(
      "Name the page to look at: check --page http://localhost:5173/",
    );
    return 2;
  }
  const path = findBrowser(process.cwd());
  if (path === undefined) {
    console.error(
      "No Chrome, Edge or Chromium here and no Playwright in the project, so nothing was measured. CHROME_PATH can name one.",
    );
    return 3;
  }
  const browser = startBrowser(path);
  let faults = 0;
  try {
    for (const address of addresses) {
      const found = await Promise.all(
        widths.map((width) =>
          inTime(browser.open().then((tab) => lookAt(tab, address, width))),
        ),
      );
      const places = new Map<
        string,
        { readonly line: string; readonly at: Set<number> }
      >();
      // The same fault may be a little larger at another width.
      found.forEach((lines, index) => {
        for (const line of lines) {
          const fault = line.replace(/[\d.]+ px/g, "");
          const known = places.get(fault) ?? { line, at: new Set() };
          known.at.add(widths[index] ?? 0);
          places.set(fault, known);
        }
      });
      for (const { line, at } of places.values())
        console.log(`${address} at ${[...at].join(", ")} px  ${line}`);
      faults += places.size;
    }
  } catch (error) {
    console.error(
      `The page could not be measured: ${error instanceof Error ? error.message.split("\n")[0] : String(error)}`,
    );
    return 4;
  } finally {
    await browser.close();
  }
  console.log(`${faults} ${faults === 1 ? "fault" : "faults"}`);
  return faults > 0 ? 1 : 0;
}
