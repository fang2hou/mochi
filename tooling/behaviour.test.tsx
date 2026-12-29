import {
  afterAll,
  beforeAll,
  expect,
  expectTypeOf,
  setDefaultTimeout,
  setSystemTime,
  test,
} from "bun:test";
import { join } from "node:path";
import {
  type Browser,
  type BrowserContextOptions,
  chromium,
  type Page,
  webkit,
} from "playwright-core";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import type { ComposerProps } from "../registry/ui/composer";
import { type CaseName, cases } from "./behaviour-page";

// What the parts do when they are used, a second time as well as the first. A case is what stands on the page.
let script = "";
let sheet = "";
const browsers: Partial<Record<Engine, Browser>> = {};
type Engine = "chrome" | "webkit";

// Beside the whole check a page may take seconds to open.
setDefaultTimeout(30_000);

beforeAll(async () => {
  const [built, chrome, safari] = await Promise.all([
    Bun.build({
      entrypoints: [join(import.meta.dir, "behaviour-page.tsx")],
      target: "browser",
      define: { "process.env.NODE_ENV": '"development"' },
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
afterAll(
  () => Promise.all(Object.values(browsers).map((each) => each.close())),
  30_000,
);

interface Shown {
  readonly engine?: Engine;
  // What a server has sent, for the page to take over.
  readonly served?: string;
  readonly now?: Date;
  readonly options?: BrowserContextOptions;
}

async function on(
  name: CaseName,
  look: (page: Page, told: () => Promise<readonly string[]>) => Promise<void>,
  { engine = "chrome", served, now, options }: Shown = {},
) {
  const page = await browsers[engine]!.newPage({
    viewport: { width: 900, height: 700 },
    reducedMotion: "reduce",
    ...options,
  });
  try {
    page.setDefaultTimeout(20_000);
    if (now !== undefined) await page.clock.setFixedTime(now);
    await page.goto("about:blank");
    await page.setContent("<html lang=en><div id=root></div></html>");
    await page.addStyleTag({ content: sheet });
    await page.addScriptTag({ content: script, type: "module" });
    await page.waitForFunction(() => "behaviour" in window);
    await page.evaluate(
      ([name, served]) => window.behaviour.show(name, served),
      [name, served] as const,
    );
    await page.waitForFunction(
      () => document.getElementById("root")!.childElementCount > 0,
    );
    await look(page, () => page.evaluate(() => window.behaviour.told));
  } finally {
    await page.close();
  }
}

const fromServer = (name: CaseName) =>
  renderToString(createElement(cases[name]));
const focused = (page: Page) =>
  page.evaluate(() => {
    const { activeElement: at } = document;
    return at?.getAttribute("aria-label") ?? at?.textContent;
  });

// Waits for as many words as there should be, and compares them all.
async function expectTold(page: Page, wanted: readonly string[]) {
  await page.waitForFunction(
    (count) => window.behaviour.told.length >= count,
    wanted.length,
  );
  expect(await page.evaluate(() => window.behaviour.told)).toEqual([...wanted]);
}

test.concurrent("a server that knows no language writes English", () => {
  expect(fromServer("words")).not.toMatch(
    /[\p{sc=Han}\p{sc=Kana}\p{sc=Hira}]/u,
  );
});

test.concurrent(
  "a page that names its language keeps the words of the server",
  () => {
    const served = fromServer("japanese");
    expect(served).toContain("ページ");
    return on(
      "japanese",
      async (page, told) => {
        const before = await page.locator("#root").innerText();
        await page.waitForTimeout(100);
        expect(await page.locator("#root").innerText()).toBe(before);
        expect(await told()).toEqual([]);
      },
      { served },
    );
  },
);

test.concurrent("today is the day of the reader and not of the server", () => {
  const now = new Date("2027-01-01T03:00:00Z");
  setSystemTime(now);
  const served = fromServer("days");
  setSystemTime();
  expect(served).not.toContain('aria-current="date"');
  return on(
    "days",
    async (page, told) => {
      const today = page.locator('[aria-current="date"]');
      await today.waitFor();
      expect(await today.count()).toBe(1);
      expect(await today.getAttribute("aria-label")).toBe(
        "Thursday, December 31, 2026",
      );
      expect(await told()).toEqual([]);
    },
    { served, now, options: { timezoneId: "America/Los_Angeles" } },
  );
});

test.concurrent("a text edited in its place is saved each time", () =>
  on("edit", async (page, told) => {
    const field = page.getByRole("textbox");
    await field.fill("Second");
    await field.press("Enter");
    await field.fill("Third");
    await field.press("Enter");
    await field.blur();
    await field.fill("Fourth");
    await field.blur();
    await field.fill("Fifth");
    await field.press("Escape");
    await field.blur();
    expect(await field.inputValue()).toBe("Fourth");
    expect(await told()).toEqual([
      "saved Second",
      "saved Third",
      "saved Fourth",
      "cancelled",
    ]);
  }),
);

for (const engine of ["chrome", "webkit"] as const) {
  test.concurrent(
    `a choice with the mouse gives the focus back in ${engine}`,
    () =>
      on(
        "menu",
        async (page) => {
          await page.getByText("Lunch order").hover();
          await page.getByText("More").click();
          await page.getByText("Archive").click();
          await page.waitForFunction(
            () => document.activeElement?.textContent === "More",
          );
          await page.mouse.move(800, 600);
          await page.waitForFunction(
            () =>
              getComputedStyle(document.activeElement!.parentElement!)
                .opacity === "0",
          );
        },
        { engine },
      ),
  );

  test.concurrent(`Tab stops at what only scrolls sideways in ${engine}`, () =>
    on(
      "wide",
      async (page) => {
        await page.locator(".ui-scroll-area__lane[tabindex='0']").waitFor();
        const stops = await page.evaluate(() =>
          [...document.querySelectorAll(".ui-scroll-area__lane")].map(
            (lane) => (lane as HTMLElement).tabIndex,
          ),
        );
        expect(stops).toEqual([0, -1, -1]);
      },
      { engine },
    ),
  );
}

test.concurrent(
  "only what is no form keeps the browser from filling it in",
  () =>
    on("fields", async (page) => {
      const asked = await page
        .locator("input")
        .evaluateAll((all) =>
          all.map((each) => each.getAttribute("autocomplete")),
        );
      expect(asked).toEqual([null, "off", "off", "off"]);
    }),
);

test.concurrent("a search and a secret hand their field to a ref", () =>
  on("fields", async (page) => {
    for (const name of ["Search", "Key", "Pages"]) {
      const field = page.getByLabel(name, { exact: true });
      expect(await field.evaluate((each) => each.localName)).toBe("input");
    }
    expect(await focused(page)).toBe("Pages");
  }),
);

test.concurrent(
  "a button whose work has failed says so and can be pressed again",
  () =>
    on("saving", async (page) => {
      const button = page.getByRole("button");
      await button.click();
      // Asked in one go, for the state is over after three seconds.
      await page.waitForFunction(
        () =>
          document.querySelector("button")?.ariaLabel === "Failed" &&
          document.querySelector(".ui-state-sign")?.checkVisibility() &&
          document.querySelector("[role=status]")?.textContent === "Failed",
      );
      await button.click();
      await expectTold(page, ["failed", "failed"]);
    }),
);

test.concurrent(
  "a chosen name in Safari takes the room of the plain one, in one line where it has room",
  () =>
    on(
      "contents",
      async (page) => {
        await page.locator("a[aria-current]").waitFor();
        const rowsAt = (width: number) =>
          page.evaluate(async (width) => {
            document.querySelector("nav")!.style.width = `${width}px`;
            // With reduced motion a width still takes a moment.
            await new Promise((done) => setTimeout(done, 100));
            const rows = document.querySelectorAll<HTMLElement>("nav a");
            return [...rows].map((row) => {
              const { fontWeight, lineHeight } = getComputedStyle(row);
              const words = row.querySelector("span")!.offsetHeight;
              return {
                fontWeight,
                size: [row.offsetWidth, row.offsetHeight],
                lines: Math.round(words / Number.parseFloat(lineHeight)),
              };
            });
          }, width);
        for (const [width, isWrapped] of [
          [300, false],
          [60, true],
        ] as const) {
          const [chosen, plain] = await rowsAt(width);
          expect([chosen?.fontWeight, plain?.fontWeight]).toEqual([
            "700",
            "400",
          ]);
          expect(chosen?.size).toEqual(plain!.size);
          expect(chosen!.lines > 1).toBe(isWrapped);
        }
      },
      { engine: "webkit" },
    ),
);

test.concurrent("a ref is cleaned up as its owner wants it", () =>
  on("refs", async (page, told) => {
    await page.getByRole("dialog").waitFor();
    await page.evaluate(() => window.behaviour.leave());
    for (const name of ["area", "edit", "day", "dialog"])
      expect((await told()).filter((each) => each.startsWith(name))).toEqual([
        `${name} came`,
        `${name} went`,
      ]);
  }),
);

test.concurrent("a press of your own leaves the button its work", () =>
  on("presses", async (page) => {
    await page.getByRole("button", { name: "Next" }).click();
    await page.getByRole("button", { name: "Remove" }).click();
    await page.getByRole("group", { name: "", exact: true }).first().focus();
    await page.keyboard.press("ArrowLeft");
    await expectTold(page, [
      "rooms came",
      "next",
      "moved to 1",
      "x",
      "removed",
      "key",
      "moved to 0",
    ]);
  }),
);

test.concurrent("a composer takes no head or foot, for it has its own", () => {
  expectTypeOf<ComposerProps>().not.toHaveProperty("header");
  expectTypeOf<ComposerProps>().not.toHaveProperty("footer");
});
