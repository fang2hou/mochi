/// <reference types="vite/client" />
import { afterAll, beforeAll, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  type Browser,
  findBrowser,
  startBrowser,
  type Tab,
} from "../registry/setup/browser";
import { Button } from "../registry/ui/button";
import { Card } from "../registry/ui/card";
import { CodeBlock } from "../registry/ui/code-block";
import { List, ListItem, ListRow, ListText } from "../registry/ui/list";
import { Notice } from "../registry/ui/notice";

let browser: Browser;
let tab: Tab;

const sheets = [
  "tokens",
  "base",
  "button",
  "surface",
  "card",
  "icon",
  "feedback",
  "copy-button",
  "scroll-area",
  "code-block",
  "list",
  "notice",
].map((name) =>
  readFileSync(join(import.meta.dir, `../registry/ui/${name}.css`), "utf8"),
);

beforeAll(async () => {
  const path = findBrowser(process.cwd());
  if (path === undefined) throw new Error("No browser to measure in");
  browser = startBrowser(path);
  tab = await browser.open();
});
afterAll(() => browser.close());

// The corner of the block, and how far its first sign or word and its last button or sign are from its edges.
async function edgesOf(block: ReactElement, width: number) {
  const html = renderToStaticMarkup(block);
  await tab.run(
    (body) => {
      document.body.innerHTML = body;
    },
    `<style>${sheets.join("\n")}</style><div style="width: ${width}px">${html}</div>`,
  );
  return tab.run(() => {
    const frame = document.querySelector(".ui-notice, .ui-code-block")!;
    const { left, right } = frame.getBoundingClientRect();
    const first = frame.querySelector(
      ".ui-notice__sign, .ui-code-block__name",
    )!;
    const button = [...frame.querySelectorAll("button")].at(-1)!;
    const last = button.querySelector("svg") ?? button;
    return {
      radius: Number.parseFloat(getComputedStyle(frame).borderTopLeftRadius),
      start: first.getBoundingClientRect().left - left,
      end: right - last.getBoundingClientRect().right,
    };
  });
}

const act = (
  <Button tone="secondary" size="compact">
    Update
  </Button>
);
const blocks = {
  "a line and a button": <Notice actions={act}>Two tools have changed</Notice>,
  "a title and a button": (
    <Notice title="Version 2.1 is available" actions={act}>
      It also uses the mail
    </Notice>
  ),
  "a title and a close button": (
    <Notice title="Version 2.1 is available" onClose={() => {}}>
      It also uses the mail
    </Notice>
  ),
  "a file": <CodeBlock fileName="config.json" code="{}" />,
};

test.each(Object.entries(blocks))(
  "%s: as far from the end as from the start, with the corner of its ground",
  async (_, block) => {
    for (const width of [340, 640]) {
      const open = await edgesOf(block, width);
      const inside = await edgesOf(<Card>{block}</Card>, width);
      expect([open.start, inside.start]).toEqual([20, 16]);
      if (width === 640)
        expect([open.end, inside.end].map(Math.round)).toEqual([20, 16]);
      expect(open.end).toBeGreaterThanOrEqual(open.start - 0.5);
      expect([open.radius, inside.radius].map(Math.round)).toEqual([30, 22]);
    }
  },
);

test("The ground of an unread row keeps to the edges of its list", async () => {
  const html = renderToStaticMarkup(
    <List>
      <ListItem>
        <ListRow unread>
          <ListText title="Maya Reed" description="Mentioned you" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow unread={false}>
          <ListText title="Theo Lang" description="Asked for time off" />
        </ListRow>
      </ListItem>
    </List>,
  );
  await tab.run(
    (body) => {
      document.body.innerHTML = body;
    },
    `<style>${sheets.join("\n")}</style><div style="width: 320px">${html}</div>`,
  );
  const { reach, room, starts } = await tab.run(() => {
    const edges = (selector: string) =>
      [...document.querySelectorAll(selector)].map((each) =>
        each.getBoundingClientRect(),
      );
    const [list] = edges(".ui-list");
    const [dot] = edges(".ui-list__unread");
    const titles = edges(".ui-list__title").map(({ left }) => left);
    return {
      reach: edges(".ui-list__row").map(({ left, right }) => [
        Math.round(left - list!.left),
        Math.round(list!.right - right),
      ]),
      room: [dot!.left - list!.left, titles[0]! - dot!.right],
      starts: new Set(titles).size,
    };
  });
  expect(reach).toEqual([
    [0, 0],
    [0, 0],
  ]);
  expect(Math.min(...room)).toBeGreaterThanOrEqual(10);
  expect(starts).toBe(1);
});
