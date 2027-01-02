import { afterAll, beforeAll, expect, test } from "bun:test";
import {
  type Browser,
  findBrowser,
  startBrowser,
  type Tab,
} from "../registry/setup/browser";
import { asideTexts } from "./aside-texts";
import { bareSigns } from "./bare-signs";
import { brokenValues } from "./broken-values";
import { clippedTexts } from "./clipped-texts";
import { crossingWords } from "./crossing-words";
import { cutRings } from "./cut-rings";
import { offCentre } from "./ink-centre";
import { markedNames } from "./marked-names";
import { overTheBar } from "./over-the-bar";
import { unparallelCorners } from "./parallel-corners";
import { sharedForms } from "./shared-forms";
import { almostCentred } from "./true-middle";
import { unevenLines } from "./uneven-lines";

let browser: Browser;
let tab: Tab;

beforeAll(async () => {
  const path = findBrowser(process.cwd());
  if (path === undefined) throw new Error("No browser to measure in");
  browser = startBrowser(path);
  tab = await browser.open();
});
afterAll(() => browser.close());

// Each picture is wrong with the first style and right with the second.
async function both(
  rule: (given: never) => readonly string[] | Promise<readonly string[]>,
  picture: (style: string) => string,
  wrong: string,
  right: string,
  given?: unknown,
) {
  const counts: number[] = [];
  for (const body of [
    picture(wrong),
    picture(right),
    `<div data-mochi-ok="a test">${picture(wrong)}</div>`,
  ]) {
    await tab.run((html) => {
      document.body.style.cssText = "margin: 0; font: 14px/20px Arial";
      document.body.innerHTML = html;
    }, body);
    const found = await tab.run(rule as (given: unknown) => string[], given);
    counts.push(found.length);
  }
  expect(counts).toEqual([1, 0, 0]);
}

const icon = (style: string) =>
  `<svg class="ui-icon" width="20" height="20" style="flex: none; ${style}"></svg>`;
const twoLines = "<div><div>Lunch order</div><div>Two bento</div></div>";

test("fields a password manager fills stand in a form of their own", () =>
  both(
    sharedForms,
    (form) =>
      `<section data-example="pay"><form id="own"></form><input autocomplete="cc-number" form="${form}"></section>`,
    "",
    "own",
  ));

test("a picture beside higher text begins with its letters", () =>
  both(
    offCentre,
    (style) =>
      `<div style="display: flex"><svg width="36" height="36" style="flex: none; align-self: flex-start"></svg><div class="ui-ink-box" style="${style}"><div>Maya Reed</div><div>Can we move</div><div>the travel costs?</div></div></div>`,
    "",
    "margin-top: -5px",
    "H",
  ));

test("one line stands in the middle of its ground", () =>
  both(
    almostCentred,
    (style) =>
      `<div style="background: #eee; width: 200px; ${style}">Lunch order</div>`,
    "padding: 8px 12px 14px",
    "padding: 8px 12px",
    1,
  ));

test("a control beside two lines stands in the middle of both", () =>
  both(
    unevenLines,
    (style) =>
      `<div style="display: flex; align-items: center">${twoLines}<button style="height: 24px; ${style}">Pay</button></div>`,
    "margin-top: 7px",
    "",
  ));

test("a word alone in a button has the same room on both sides", () =>
  both(
    asideTexts,
    (style) => `<button style="border: 0; width: auto; ${style}">Pay</button>`,
    "padding: 4px 18px 4px 12px",
    "padding: 4px 12px",
  ));

test("a corner inside another one is parallel to it", () =>
  both(
    unparallelCorners,
    (style) =>
      `<div style="background: #eee; border-radius: 14px; padding: 4px; width: 100px"><button style="display: block; width: 100%; height: 40px; border: 0; background: #ccc; ${style}"></button></div>`,
    "border-radius: 3px",
    "border-radius: 10px",
    true,
  ));

test("an icon of a list beside two lines has the ground of a sign", () =>
  both(
    bareSigns,
    (style) =>
      `<ul><li style="display: flex; align-items: center; gap: 8px">${icon(style)}${twoLines}</li></ul>`,
    "",
    "background: #eee",
  ));

test("an icon is measured only once it stands still", () =>
  both(
    bareSigns,
    (style) =>
      `<style>@keyframes turn { from { transform: rotateX(70deg) } to { transform: rotateX(69deg) } }</style><div style="display: flex; transform: rotateX(70deg); ${style}">${icon("")}<span>Lunch order</span></div>`,
    "",
    "animation: turn 60s",
  ));

test("a label is not cut without an ellipsis", () =>
  both(
    clippedTexts,
    (style) =>
      `<button style="width: 60px; overflow: hidden; white-space: nowrap; ${style}">A long name for a button</button>`,
    "",
    "text-overflow: ellipsis",
  ));

test("no word passes over the edge of its button", () =>
  both(
    crossingWords,
    (style) =>
      `<button style="width: 60px; white-space: nowrap; ${style}">A long name for a button</button>`,
    "",
    "width: 240px",
  ));

test("what stays in an example stands below the bar of the page", () =>
  both(
    overTheBar,
    (style) =>
      `<div style="height: 200px; overflow-y: auto"><nav style="position: sticky; top: 0; height: 40px"></nav><div style="${style}; height: 900px; padding-top: 80px"><div style="position: sticky; top: var(--sticky-top, 0px); height: 40px">Names</div></div></div>`,
    "",
    "--sticky-top: 40px",
    "nav",
  ));

test("a fade does not stay behind where the bar of the page has gone", () =>
  both(
    overTheBar,
    (style) =>
      `<div style="position: relative"><div style="height: 200px; overflow-y: auto"><div style="height: 600px"><nav style="position: sticky; top: 0; height: 40px"></nav></div><p style="height: 400px"></p></div><div class="ui-scroll-area__fade--top" style="position: absolute; top: 0; box-sizing: border-box; height: 72px; ${style}"></div></div>`,
    "padding-top: 40px",
    "",
    "nav",
  ));

test("what scrolls leaves the focus ring of its first control whole", () =>
  both(
    cutRings,
    (style) =>
      `<div style="height: 200px; overflow-y: auto; ${style}"><button style="display: block; margin: 0 20px; outline: 2px solid red; outline-offset: 2px">Names</button></div>`,
    "",
    "padding-top: 8px",
    "button",
  ));

test("the focus ring of a row stays clear of the edge of its card", () =>
  both(
    cutRings,
    (style) =>
      `<div style="margin: 20px; padding: 8px 20px; background: #eee"><button style="display: block; width: 200px; outline: 2px solid red; outline-offset: -2px; ${style}">Names</button></div>`,
    "margin-left: -20px",
    "margin-left: -12px",
    "button",
  ));

test("a value is one word, and a phrase with a figure is not", async () => {
  await tab.run(() => {
    document.body.innerHTML = ["6時10分", "6時10分の連絡船"]
      .map((text) => `<p style="width: 40px">${text}</p>`)
      .join("");
  });
  const found = await tab.run(brokenValues);
  expect(found).toHaveLength(1);
  expect(found[0]).toContain("“6時10分”");
});

test("a field can be marked, unless it is hidden and only carries a value", async () => {
  const problemsOf = async (hidden: string) => {
    await tab.run((html) => {
      document.body.innerHTML = html;
    }, `<div style="-webkit-user-select: none; user-select: none"><input style="-webkit-user-select: none; user-select: none" ${hidden}></div>`);
    return (await tab.run(markedNames)).length;
  };
  expect(await problemsOf("")).toBe(1);
  expect(await problemsOf('aria-hidden="true"')).toBe(0);
});
