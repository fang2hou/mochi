/// <reference types="vite/client" />
import { afterAll, beforeAll, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import {
  type Browser,
  findBrowser,
  startBrowser,
  type Tab,
} from "../registry/setup/browser";
import { CenteredPage } from "../registry/ui/page";

let browser: Browser;
let tab: Tab;

const sheets = ["tokens", "base", "scroll-area", "page"].map((name) =>
  readFileSync(join(import.meta.dir, `../registry/ui/${name}.css`), "utf8"),
);

beforeAll(async () => {
  const path = findBrowser(process.cwd());
  if (path === undefined) throw new Error("No browser to measure in");
  browser = startBrowser(path);
  tab = await browser.open();
});
afterAll(() => browser.close());

// The room around the card in a page of 400 px height, from the outer edges, and what can be scrolled.
async function roomAround(width: number, cardHeight: number, place?: string) {
  const page = renderToStaticMarkup(
    <CenteredPage style={{ placeItems: place }}>
      <div className="ui-card" style={{ height: cardHeight }} />
    </CenteredPage>,
  );
  await tab.run(
    (html) => {
      document.body.innerHTML = html;
    },
    `<style>${sheets.join("\n")}</style><div style="width: ${width}px; height: 400px">${page}</div>`,
  );
  return tab.run(() => {
    const box = (name: string) =>
      document.querySelector(name)!.getBoundingClientRect();
    const [outer, card] = [box(".ui-centered-page"), box(".ui-card")];
    const view = document.querySelector(".ui-centered-page__view")!;
    return {
      left: card.left - outer.left,
      right: outer.right - card.right,
      top: card.top - outer.top,
      below: view.scrollHeight - card.height,
      isWide: outer.right - view.getBoundingClientRect().right <= 16,
    };
  });
}

test("the card of a centred page is in the middle at every width", async () => {
  for (const place of [undefined, "start center"])
    for (const [width, room] of [
      [320, 32],
      [928, 144],
      [1600, 480],
    ] as const) {
      const { left, right, top, isWide } = await roomAround(width, 200, place);
      expect([left, right, isWide]).toEqual([room, room, true]);
      expect(top).toBe(place === undefined ? 100 : 32);
    }
});

test("a card higher than the window begins at the top and scrolls to its end", async () => {
  for (const place of [undefined, "start center"]) {
    const { left, right, top, below } = await roomAround(928, 900, place);
    expect([left, right, top, below]).toEqual([144, 144, 32, 64]);
  }
});
