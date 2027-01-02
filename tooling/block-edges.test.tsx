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

test("An unread dot stands in the first line before the time and moves nothing", async () => {
  const placesOf = async (unread: boolean) => {
    const html = renderToStaticMarkup(
      <List>
        <ListItem>
          <ListRow unread={unread}>
            <ListText
              title="Maya Reed"
              description="Mentioned you"
              meta="10:24"
            />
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
    return tab.run(() => {
      const edgesOf = (name: string) => {
        const { left, right, top, bottom } = document
          .querySelector(`.ui-list${name}`)!
          .getBoundingClientRect();
        return [left, right, top, bottom].map(Math.round) as [
          number,
          number,
          number,
          number,
        ];
      };
      return {
        list: edgesOf(""),
        row: edgesOf("__row"),
        title: edgesOf("__title"),
        time: edgesOf("__meta"),
        description: edgesOf("__description"),
        dot: edgesOf("__unread"),
      };
    });
  };
  const places = await placesOf(true);
  const { list, row, title, time, description, dot } = places;
  expect(row.slice(0, 2)).toEqual(list.slice(0, 2));
  expect(title[0] - row[0]).toBe(row[1] - time[1]);
  expect(time[0] - dot[1]).toBe(8);
  expect(dot[3]).toBeLessThan(description[2]);
  expect(description[1]).toBe(time[1]);
  const read = await placesOf(false);
  expect({ ...read, dot }).toEqual(places);
});
