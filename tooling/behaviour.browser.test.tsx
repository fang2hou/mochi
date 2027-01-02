import {
  expect,
  expectTypeOf,
  setDefaultTimeout,
  setSystemTime,
  test,
} from "bun:test";
import { join } from "node:path";
import type { BrowserContextOptions, Page } from "playwright-core";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import type { ComposerProps } from "../registry/ui/composer";
import { type CaseName, cases, newYear } from "./behaviour-page";
import { type Engine, enginesForTests } from "./browser-hooks";
import { overlays } from "./held-page";

// What the parts do when they are used, a second time as well as the first. A case is what stands on the page.
const built = enginesForTests("behaviour-page.tsx", {
  "process.env.NODE_ENV": '"development"',
});

// Beside the whole check a page may take seconds to open.
setDefaultTimeout(30_000);

interface Shown {
  readonly engine?: Engine;
  // What a server has sent, for the page to take over.
  readonly served?: string;
  readonly now?: Date;
  readonly options?: BrowserContextOptions;
  // Nothing in the console, where React names what the page would have drawn otherwise than its server.
  readonly isQuiet?: boolean;
}

async function on(
  name: CaseName,
  look: (page: Page, told: () => Promise<readonly string[]>) => Promise<void>,
  { engine = "chrome", served, now, options, isQuiet = false }: Shown = {},
) {
  const errors: string[] = [];
  const page = await built.browsers[engine]!.newPage({
    viewport: { width: 900, height: 700 },
    reducedMotion: "reduce",
    ...options,
  });
  try {
    page.setDefaultTimeout(20_000);
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    if (now !== undefined) await page.clock.setFixedTime(now);
    await page.goto("about:blank");
    await page.setContent("<html lang=en><div id=root></div></html>");
    await page.addStyleTag({ content: built.sheet });
    await page.addScriptTag({ content: built.script, type: "module" });
    await page.waitForFunction(() => "behaviour" in window);
    await page.evaluate(
      ([name, served]) => window.behaviour.show(name, served),
      [name, served] as const,
    );
    await page.waitForFunction(
      () => document.getElementById("root")!.childElementCount > 0,
    );
    await look(page, () => page.evaluate(() => window.behaviour.told));
    if (isQuiet) expect(errors).toEqual([]);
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

// Runs in the page: whether the focus is on what is wanted, or without a wish what it is on.
function nameOfFocus(wanted: string): string | boolean {
  const at = document.activeElement;
  const named = (at?.getAttribute("aria-labelledby") ?? "")
    .split(" ")
    .map((id) => document.getElementById(id)?.textContent ?? "")
    .join(" ");
  const kind = at?.getAttribute("role") ?? at?.localName;
  const found = `${kind} ${at?.getAttribute("aria-label") ?? (named || at?.textContent)}`;
  return wanted === "" ? found : found === wanted;
}

async function expectFocus(page: Page, wanted: string) {
  await page
    .waitForFunction(nameOfFocus, wanted, { timeout: 5000 })
    .catch(async () =>
      expect(await page.evaluate(nameOfFocus, "")).toBe(wanted),
    );
}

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

// What each part writes for the same moment.
const written = (page: Page) =>
  page.evaluate(() => {
    const text = (where: string) =>
      document.querySelector(where)?.textContent?.trim();
    return {
      timeline: text(".ui-timeline time"),
      reply: text(".ui-timeline .ui-timeline time"),
      chart: text(".ui-chart__tick"),
      trips: text(".ui-transit-trips__date"),
      label: text(".ui-date-label"),
      version: text(".ui-version-list__facts .ui-local-time"),
      trip: text(".ui-trip-timeline__time > :first-child"),
      week: text(".ui-availability__head"),
      chosen: text(".ui-availability__time"),
      range: text(".ui-time-sheet__start [aria-selected=true]"),
      sent: document.querySelector<HTMLInputElement>("[name=time]")?.value,
      cell: text("tbody time"),
    };
  });

const inLosAngeles = {
  timeline: "Dec 31 16:30",
  reply: "Dec 31 17:30",
  chart: "Dec 31",
  trips: "Dec 31",
  label: "Dec 31Thu",
  version: "16:30",
  trip: "16:30",
  week: "Thu 31",
  chosen: "16:30–17:30",
  range: "16:30",
  sent: "16:30/17:30",
  cell: "12/31/2026",
};
const inTokyo: typeof inLosAngeles = {
  timeline: "Jan 1 09:30",
  reply: "Jan 1 10:30",
  chart: "Jan 1",
  trips: "Jan 1",
  label: "Jan 1Fri",
  version: "09:30",
  trip: "09:30",
  week: "Fri 1",
  chosen: "09:30–10:30",
  range: "09:30",
  sent: "09:30/10:30",
  cell: "1/1/2027",
};

test.concurrent.each([
  ["moments", "of the reader", inLosAngeles],
  ["moments-in-tokyo", "it is given", inTokyo],
] as const)("%s from a server are in the zone %s", (name, _, wanted) => {
  const now = new Date(newYear);
  setSystemTime(now);
  const served = fromServer(name);
  setSystemTime();
  // What may be another time for the reader is not seen before it is right.
  expect(served.includes("data-waits")).toBe(name === "moments");
  return on(
    name,
    async (page, told) => {
      await page.waitForFunction(
        () => document.querySelector("[data-waits]") === null,
      );
      expect(await written(page)).toEqual(wanted);
      expect(await told()).toEqual([]);
    },
    {
      served,
      now,
      isQuiet: true,
      options: { timezoneId: "America/Los_Angeles" },
    },
  );
});

test.concurrent(
  "a chosen row is as far from both edges of a list that scrolls",
  () =>
    on("long-list", async (page) => {
      await page.locator("[role=option][data-selected]").waitFor();
      const room = await page.evaluate(() => {
        const list = document.querySelector(".ui-option-popup")!;
        const [outer, row] = [list, list.querySelector("[data-selected]")!].map(
          (each) => each.getBoundingClientRect(),
        );
        return [row!.left - outer!.left, outer!.right - row!.right];
      });
      expect(room[0]).toBeCloseTo(room[1]!, 1);
    }),
);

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
        "row-menu",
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
        for (const [width, isWrapped] of [
          [300, false],
          [60, true],
        ] as const) {
          await page.evaluate((width) => {
            document.querySelector("nav")!.style.width = `${width}px`;
          }, width);
          // A width takes a moment, on a busy machine a longer one.
          await page.waitForFunction((isWrapped) => {
            const rows = [...document.querySelectorAll<HTMLElement>("nav a")];
            const [chosen, plain] = rows.map((row) => {
              const { fontWeight, lineHeight } = getComputedStyle(row);
              const words = row.querySelector("span")!.offsetHeight;
              return {
                fontWeight,
                size: `${row.offsetWidth} ${row.offsetHeight}`,
                lines: Math.round(words / Number.parseFloat(lineHeight)),
              };
            });
            return (
              chosen?.fontWeight === "700" &&
              plain?.fontWeight === "400" &&
              chosen.size === plain.size &&
              chosen.lines > 1 === isWrapped
            );
          }, isWrapped);
        }
      },
      { engine: "webkit" },
    ),
);

for (const engine of ["chrome", "webkit"] as const)
  test.concurrent(
    `the contents in one line keep to the column and off its headings in ${engine}`,
    () =>
      on(
        "contentsLine",
        async (page) => {
          const line = page.locator(".ui-page-contents__line");
          const look = (gutter: number, heading: string) =>
            page.evaluate(
              async ([gutter, heading]) => {
                const find = (name: string) =>
                  document.querySelector<HTMLElement>(name)!;
                find("#gutter").style.paddingInline = `${gutter}px`;
                await new Promise((done) => setTimeout(done, 100));
                const box = (name: string) =>
                  find(name).getBoundingClientRect();
                const scroller = find("#scroller");
                return {
                  beside: [
                    Math.round(box("nav button").left - box(heading).left) + 0,
                    Math.round(box("nav button").right - box(heading).right) +
                      0,
                  ],
                  indent:
                    Math.round(
                      box(".ui-page-contents__name").left - box(heading).left,
                    ) + 0,
                  room: Math.round(box(heading).top - box("nav button").bottom),
                  sideways: scroller.scrollWidth - scroller.clientWidth,
                };
              },
              [gutter, heading] as const,
            );
          // Safari may tell the new width of what scrolls some frames later.
          const settles = async (gutter: number, heading: string) => {
            const wanted = {
              beside: [0, 0],
              indent: 12,
              room: 24,
              sideways: 0,
            };
            let found = await look(gutter, heading);
            for (let more = 30; more > 0; more--) {
              if (Bun.deepEquals(found, wanted)) break;
              found = await look(gutter, heading);
            }
            expect(found).toEqual(wanted);
          };
          await settles(20, "#first");
          await line.click();
          await page.getByRole("link", { name: "After" }).click();
          await page.waitForFunction(
            () => document.querySelector("#scroller")!.scrollTop > 0,
          );
          for (const gutter of [20, 0]) await settles(gutter, "#second");
        },
        { engine },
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

// What opens over the page: what it is for a screen reader, and where the focus is then.
const opened: Readonly<
  Record<
    keyof typeof overlays,
    readonly [
      role: "dialog" | "alertdialog" | "menu" | "listbox",
      focus: string,
      trigger?: string,
    ]
  >
> = {
  dialog: ["dialog", "dialog Plan"],
  "alert-dialog": ["alertdialog", "alertdialog Plan"],
  drawer: ["dialog", "dialog Plan"],
  popover: ["dialog", "input Name"],
  menu: ["menu", "menuitem Rename"],
  select: ["listbox", "option Garden", "combobox Open"],
  "combobox-trigger": ["listbox", "combobox Search rooms", "combobox Open"],
  "date-picker": ["dialog", "button Monday, December 7, 2026", "combobox Open"],
  "time-picker": ["dialog", "option 09:00", "combobox Open"],
  command: ["dialog", "combobox Command palette"],
};
const isModal = (role: string, part: string) =>
  role === "alertdialog" || ["dialog", "drawer", "command"].includes(part);

for (const engine of ["chrome", "webkit"] as const)
  test.concurrent.each(Object.entries(opened))(
    `%s takes the focus and gives it back, twice, in ${engine}`,
    (part, [role, focus, trigger = "button Open"]) =>
      on(
        part as CaseName,
        async (page) => {
          const popup = page.getByRole(role);
          await page.locator("button, [role=combobox]").focus();
          for (const by of ["key", "mouse", "key"]) {
            if (by === "key") await page.keyboard.press("Enter");
            else await page.locator("button, [role=combobox]").click();
            await popup.waitFor();
            // By the mouse a menu or a list marks nothing before the pointer is on it.
            if (by === "key" || !/menu|listbox/.test(role))
              await expectFocus(page, focus);
            if (isModal(role, part)) {
              for (let turn = 0; turn < 4; turn += 1) {
                await page.keyboard.press("Tab");
                expect(
                  await popup.evaluate((own) =>
                    own.contains(document.activeElement),
                  ),
                ).toBe(true);
              }
            }
            await page.keyboard.press("Escape");
            await popup.waitFor({ state: "detached" });
            await expectFocus(page, trigger);
          }
          await page.keyboard.press("Tab");
          await expectFocus(page, "input After");
        },
        { engine },
      ),
  );

async function press(page: Page, ...keys: readonly string[]) {
  for (const key of keys) await page.keyboard.press(key);
}

test.concurrent("a menu goes by arrow and letter, and into what it holds", () =>
  on("menu", async (page) => {
    await page.getByText("Open").focus();
    await press(page, "Enter");
    await expectFocus(page, "menuitem Rename");
    await press(page, "s", "ArrowRight");
    await expectFocus(page, "menuitem Copy link");
    await press(page, "ArrowLeft");
    await expectFocus(page, "menuitem Share");
    await press(page, "ArrowDown");
    await expectFocus(page, "menuitem Archive");
    await press(page, "Enter");
    await expectFocus(page, "button Open");
    await press(page, "Enter");
    await expectFocus(page, "menuitem Rename");
    await press(page, "Enter");
    await expectTold(page, ["ran Archive", "ran Rename"]);
  }),
);

test.concurrent("a context menu gives the focus back, twice", () =>
  on("context-menu", async (page) => {
    const menu = page.getByRole("menu");
    for (const key of ["Escape", "Enter"]) {
      await page.getByText("Invoice").click({ button: "right" });
      await menu.waitFor();
      await press(page, "ArrowDown");
      await expectFocus(page, "menuitem Download");
      await press(page, key);
      await menu.waitFor({ state: "detached" });
      await expectFocus(page, "button Invoice");
    }
    await expectTold(page, ["ran Download"]);
  }),
);

test.concurrent(
  "a select goes by arrow and letter and opens at its choice",
  () =>
    on("select", async (page) => {
      await page.getByRole("combobox").focus();
      await press(page, "Enter");
      await expectFocus(page, "option Garden");
      await press(page, "l");
      await expectFocus(page, "option Library");
      await press(page, "Enter");
      await expectFocus(page, "combobox Open");
      await press(page, "Enter");
      await expectFocus(page, "option Library");
      await press(page, "ArrowUp");
      await expectFocus(page, "option Harbour");
      await press(page, "Enter");
      await expectFocus(page, "combobox Open");
      await expectTold(page, ["chose Library", "chose Harbour"]);
    }),
);

test.concurrent(
  "a combobox finds, says when it finds nothing, and finds again",
  () =>
    on("combobox", async (page) => {
      const field = page.getByRole("combobox");
      const find = async (letters: string, room: string) => {
        await field.fill("");
        await field.pressSequentially(letters);
        await page.locator("[role=option][data-highlighted]").waitFor();
        expect(await page.getByRole("option").allInnerTexts()).toEqual([room]);
        await field.press("Enter");
        await page.getByRole("listbox").waitFor({ state: "detached" });
        expect(await field.inputValue()).toBe(room);
      };
      await find("lib", "Library");
      await field.fill("cellar");
      await page.getByRole("status").getByText("No such room").waitFor();
      await find("gar", "Garden");
      await expectFocus(page, "combobox Room");
      await expectTold(page, ["chose Library", "chose null", "chose Garden"]);
    }),
);

test.concurrent("tabs go round by arrow, and the Tab key into the panel", () =>
  on("tabs", async (page) => {
    await page.getByLabel("Before").focus();
    await press(page, "Tab", "ArrowLeft", "ArrowRight", "ArrowRight");
    await expectFocus(page, "tab Paid");
    await press(page, "Tab");
    await expectFocus(page, "tabpanel Paid");
    await press(page, "Shift+Tab", "End");
    await expectFocus(page, "tab Late");
    await press(page, "Tab", "Tab");
    await expectFocus(page, "input After");
    await expectTold(page, ["late", "open", "paid", "late"]);
  }),
);

test.concurrent("an accordion takes what is folded out of reach", () =>
  on("accordion", async (page) => {
    const first = page.getByRole("button", { name: "Shipping" });
    for (const _ of [1, 2]) {
      await first.focus();
      await press(page, "Enter");
      await page.getByRole("region", { name: "Shipping" }).waitFor();
      expect(await first.getAttribute("aria-expanded")).toBe("true");
      await press(page, "Tab");
      await expectFocus(page, "a More");
      await first.focus();
      await press(page, " ");
      await page.getByText("Within two days").waitFor({ state: "hidden" });
      await press(page, "Tab");
      await expectFocus(page, "button Returns");
    }
  }),
);

test.concurrent("a table sorts by key and says what is chosen and found", () =>
  on("data-table", async (page) => {
    const days = page.getByRole("columnheader", { name: "Days" });
    const expectRows = async (names: readonly string[], sort: string) => {
      await days.and(page.locator(`[aria-sort=${sort}]`)).waitFor();
      expect(
        await page.locator("tbody tr > :nth-child(2)").allInnerTexts(),
      ).toEqual([...names]);
    };
    const said = (words: string) =>
      page.getByRole("status").getByText(words, { exact: true }).waitFor();
    await days.getByRole("button").focus();
    await press(page, "Enter");
    await expectRows(["Mika", "Aiko"], "descending");
    await press(page, "Enter");
    await expectRows(["Jonas", "Aiko"], "ascending");
    await page.getByRole("checkbox").nth(1).focus();
    await press(page, " ");
    await said("1 selected");
    const search = page.getByRole("searchbox");
    for (const _ of [1, 2]) {
      await search.fill("zz");
      await said("No matching rows");
      await search.press("Escape");
      expect(await search.inputValue()).toBe("");
      await said("1 to 2 of 3");
    }
    await expectTold(page, ["selected b"]);
  }),
);

test.concurrent("a carousel goes by key to its ends and says where it is", () =>
  on("carousel", async (page) => {
    await page.getByLabel("Before").focus();
    await press(page, "Tab", "ArrowRight", "ArrowRight", "ArrowRight");
    await page.getByRole("status").getByText("3 of 3").waitFor();
    await press(page, "ArrowLeft");
    await page.getByRole("status").getByText("2 of 3").waitFor();
    await page.getByRole("button", { name: "Next" }).click();
    await page.getByRole("status").getByText("3 of 3").waitFor();
    await expectTold(page, [
      "moved to 1",
      "moved to 2",
      "moved to 1",
      "moved to 2",
    ]);
  }),
);

test.concurrent.each(["chrome", "webkit"] as const)(
  "a wheel moves a strip sideways and leaves the page its own in %s",
  (engine) =>
    on(
      "wheel",
      async (page) => {
        const placesOf = () =>
          page.evaluate(() => ({
            strips: [
              ...document.querySelectorAll(
                ".ui-scroll-area__lane, .ui-carousel__view",
              ),
            ].map((strip) => Math.round(strip.scrollLeft)),
            page: document.querySelector(".ui-scroll-area__viewport")!
              .scrollTop,
          }));
        const turn = async (...turns: readonly number[]) => {
          for (const by of turns) await page.mouse.wheel(0, by);
          await page.waitForTimeout(700);
          return placesOf();
        };
        const over = async (at: number) => {
          const box = await page
            .locator(".ui-scroll-area__lane, .ui-carousel__view")
            .nth(at)
            .boundingBox();
          await page.mouse.move(box!.x + 100, box!.y + 50);
        };
        await over(0);
        expect(await turn(120)).toEqual({ strips: [120, 0, 0], page: 0 });
        const end = await page
          .locator(".ui-scroll-area__lane")
          .first()
          .evaluate((strip) => strip.scrollWidth - strip.clientWidth);
        expect(await turn(2000)).toEqual({ strips: [end, 0, 0], page: 0 });
        expect(await turn(30)).toEqual({ strips: [end, 0, 0], page: 30 });
        expect(await turn(-120)).toEqual({
          strips: [end - 120, 0, 0],
          page: 30,
        });

        await over(2);
        const turned = await turn(120);
        expect(turned.strips).toEqual([end - 120, 0, -120]);

        await over(1);
        const rested = await turn(30);
        const item = await page.evaluate(
          () =>
            (document.querySelectorAll(".ui-carousel__item")[1] as HTMLElement)
              .offsetLeft -
            (document.querySelector(".ui-carousel__item") as HTMLElement)
              .offsetLeft,
        );
        expect([0, item]).toContain(rested.strips[1]!);

        // Above the carousel at first, and over it from the first turn on.
        await page.evaluate(() => {
          document.querySelector(".ui-scroll-area__viewport")!.scrollTop = 0;
        });
        const box = await page.locator(".ui-carousel__view").boundingBox();
        await page.mouse.move(box!.x + 100, box!.y - 50);
        await page.waitForTimeout(400);
        const passed = await turn(100, 100, 100);
        expect(passed.page).toBe(300);
        expect(passed.strips[1]).toBe(rested.strips[1]);
      },
      { engine },
    ),
);

test.concurrent(
  "a calendar goes by day, week and month, not past its last",
  () =>
    on("calendar", async (page) => {
      await page.getByRole("button", { name: "December 30, 2026" }).focus();
      await press(page, "ArrowRight", "ArrowRight");
      await expectFocus(page, "button Friday, January 1, 2027");
      await page.locator("[aria-live]").getByText("January 2027").waitFor();
      await press(page, "Enter", "ArrowDown", "Enter", "PageDown");
      await expectFocus(page, "button Wednesday, January 20, 2027");
      await press(page, "PageUp");
      await expectFocus(page, "button Sunday, December 20, 2026");
      await expectTold(page, ["chose 2027-01-01", "chose 2027-01-08"]);
    }),
);

test.concurrent(
  "a toast is read out, reached by key, and gives the focus back",
  () =>
    on("toast", async (page) => {
      const words = page
        .getByRole("region", { name: "Notifications" })
        .and(page.locator("[aria-live=polite]"))
        .getByText("Moved to the archive");
      for (const _ of [1, 2]) {
        await page.getByRole("button", { name: "Archive" }).focus();
        await press(page, "Enter");
        await words.waitFor();
        await press(page, "F6");
        await expectFocus(page, "region Notifications");
        await press(page, "Tab", "Tab");
        await expectFocus(page, "button Undo");
        await press(page, "Enter", "Escape");
        await words.waitFor({ state: "detached" });
        await expectFocus(page, "button Archive");
      }
      await expectTold(page, ["undone", "undone"]);
    }),
);

for (const engine of ["chrome", "webkit"] as const)
  test.concurrent(
    `the way out of a list takes the whole row where it is alone in it, in ${engine}`,
    () =>
      on(
        "way-out",
        async (page) => {
          const lastIs = (label: string) =>
            page
              .getByRole("radiogroup", { name: label })
              .evaluate((group: HTMLElement) => {
                const widthOf = (tile: Element | null | undefined) =>
                  Math.round(tile?.getBoundingClientRect().width ?? 0);
                const last = widthOf(
                  [...group.querySelectorAll("[role=radio]")].at(-1),
                );
                if (last === Math.round(group.clientWidth)) return "row";
                return last === widthOf(group.querySelector("[role=radio]"))
                  ? "column"
                  : last;
              });
          await page.addStyleTag({ content: "body { margin: 0; }" });
          const seen: Record<string, unknown> = {};
          for (const width of [340, 400, 600]) {
            await page.setViewportSize({ width, height: 700 });
            seen[width] = [
              await lastIs("2 and another"),
              await lastIs("3 and another"),
              await lastIs("2 and one more"),
              await lastIs("3 and one more"),
            ];
          }
          expect(seen).toEqual({
            340: ["row", "row", "row", "row"],
            400: ["row", "column", "column", "column"],
            600: ["column", "row", "column", "column"],
          });
        },
        { engine },
      ),
  );

for (const engine of ["chrome", "webkit"] as const)
  test.concurrent(
    `a composer sends by Enter and not while one composes in ${engine}`,
    () =>
      on(
        "composer",
        async (page) => {
          const field = page.getByRole("textbox", { name: "Message" });
          await field.focus();
          await press(page, "Enter");
          await page.keyboard.type("First");
          await press(page, "Shift+Enter");
          await page.keyboard.type("line");
          // The Enter that confirms Japanese: Chrome says that one composes, Safari sends this code after it is over.
          await field.evaluate((own) => {
            for (const how of [{ isComposing: true }, { keyCode: 229 }])
              own.dispatchEvent(
                new KeyboardEvent("keydown", {
                  key: "Enter",
                  bubbles: true,
                  cancelable: true,
                  ...how,
                }),
              );
          });
          expect(await field.inputValue()).toBe("First\nline");
          await press(page, "Enter");
          expect(await field.inputValue()).toBe("");
          await page.keyboard.type("Second");
          await page.getByRole("button", { name: "Send" }).click();
          await expectFocus(page, "textarea Message");
          await expectTold(page, ["sent First\nline", "sent Second"]);
        },
        { engine },
      ),
  );

test.concurrent(
  "a command palette goes into a page and back and begins anew",
  () =>
    on("command", async (page) => {
      const field = page.getByRole("combobox");
      await page.getByText("Open").focus();
      await press(page, "ControlOrMeta+k");
      await expectFocus(page, "combobox Command palette");
      await page.keyboard.type("zz");
      await page.getByRole("status").getByText("No matches").waitFor();
      await press(page, "Escape");
      expect(await field.inputValue()).toBe("");
      await page.keyboard.type("theme");
      await press(page, "Enter");
      await expectFocus(page, "combobox Change theme");
      await press(page, "Escape");
      await expectFocus(page, "combobox Command palette");
      await page.keyboard.type("arch");
      await press(page, "Enter");
      await expectFocus(page, "button Open");
      await press(page, "ControlOrMeta+k");
      await expectFocus(page, "combobox Command palette");
      expect(await field.inputValue()).toBe("");
      await press(page, "Enter");
      await expectTold(page, ["ran Archive", "ran Reply"]);
    }),
);

const litRow = ".ui-command__item[data-highlighted]";

test.concurrent(
  "a palette has one row lit for mouse and keys, and a click runs it",
  () =>
    on("long palette", async (page) => {
      const rows = page.getByRole("option");
      await page.getByText("Open").click();
      await rows.nth(3).hover();
      await page.waitForSelector(`${litRow} >> text=Command 3`);
      // The list scrolls under the pointer, which rests.
      for (let row = 4; row < 20; row++) {
        await press(page, "ArrowDown");
        await page.waitForSelector(`${litRow} >> text=Command ${row}`);
      }
      expect(await page.locator(litRow).count()).toBe(1);
      await rows.nth(17).click();
      await expectTold(page, ["ran 17"]);
      await expectFocus(page, "button Open");
    }),
);

test.concurrent(
  "on a phone a palette fills the screen, a flick scrolls it and a tap runs a row",
  () =>
    on(
      "long palette",
      async (page) => {
        const client = await page.context().newCDPSession(page);
        const popup = page.getByRole("dialog");
        await page.getByText("Open").tap();
        await page.waitForFunction(
          () =>
            document.querySelector("[role=dialog]")?.getBoundingClientRect()
              .top === 0,
        );
        expect(await popup.boundingBox()).toEqual({
          x: 0,
          y: 0,
          width: 390,
          height: 780,
        });
        const row = (await page.getByRole("option").nth(6).boundingBox())!;
        expect(row.height).toBeGreaterThanOrEqual(44);
        await client.send("Input.synthesizeScrollGesture", {
          x: 100,
          y: row.y + 20,
          yDistance: -200,
          speed: 1500,
          gestureSourceType: "touch",
        });
        const scrolled = await popup
          .locator(".ui-scroll-area__viewport")
          .evaluate((list) => list.scrollTop);
        expect(scrolled).toBeGreaterThan(100);
        expect(await page.evaluate(() => scrollY)).toBe(0);
        await page.getByRole("option", { name: "Command 9" }).tap();
        // Only the tap has run one.
        await expectTold(page, ["ran 9"]);
        await expectFocus(page, "button Open");
        await page.getByText("Open").tap();
        await page.getByRole("button", { name: "Close" }).tap();
        await popup.waitFor({ state: "detached" });
      },
      {
        options: {
          viewport: { width: 390, height: 780 },
          hasTouch: true,
        },
      },
    ),
);

test.concurrent("a popover without a trigger stays by what it hangs on", () =>
  on("hanging", async (page, told) => {
    const button = (name: string) => page.getByRole("button", { name });
    const panel = page.getByRole("dialog", { name: "Panel" });
    await button("Open").click();
    await panel.waitFor();
    await expectFocus(page, "button Open");

    await button("Outside").focus();
    await button("Open").click();
    expect(await told()).toEqual([]);
    expect(await panel.isVisible()).toBe(true);

    await page.keyboard.press("Escape");
    await panel.waitFor({ state: "detached" });
    await expectFocus(page, "button Open");

    await button("Open").click();
    await panel.waitFor();
    await button("Outside").click();
    await panel.waitFor({ state: "detached" });
    await expectFocus(page, "button Outside");

    // A press outside once does not keep the focus away the next time.
    await button("Open").click();
    await button("Done").click();
    await panel.waitFor({ state: "detached" });
    await expectFocus(page, "button Open");
    await expectTold(page, ["closed", "closed"]);
  }),
);

test.concurrent("it stays open where a press outside may not close it", () =>
  on("hanging-and-stays", async (page, told) => {
    await page.getByRole("button", { name: "Open" }).click();
    const panel = page.getByRole("dialog", { name: "Panel" });
    await panel.waitFor();
    await page.getByRole("button", { name: "Outside" }).click();
    expect(await told()).toEqual([]);
    expect(await panel.isVisible()).toBe(true);
    await page.keyboard.press("Escape");
    await panel.waitFor({ state: "detached" });
  }),
);

test.concurrent(
  "it opens in the dialog or the window of its anchor",
  async () => {
    await on("hanging-in-a-dialog", async (page) => {
      await page.getByRole("button", { name: "Open" }).click();
      await page.locator("dialog [aria-label=Panel]").waitFor();
      await page.getByRole("button", { name: "Done" }).click();
    });
    await on("hanging-in-a-window", async (page) => {
      const window = page.frameLocator("iframe");
      await window.getByRole("button", { name: "Open" }).click();
      await window.getByRole("dialog", { name: "Panel" }).waitFor();
    });
  },
);

for (const engine of ["chrome", "webkit"] as const) {
  test.concurrent(`a range of times is chosen by presses in ${engine}`, () =>
    on(
      "time-range",
      async (page) => {
        const panel = page.getByRole("dialog");
        const [start, end] = [
          page.getByLabel("Start time"),
          page.getByLabel("End time"),
        ];
        const marked = (name: string) =>
          page.locator(`[data-marked] [aria-label="${name}"]`).waitFor();
        const row = (column: string, time: string) =>
          panel.getByRole("listbox", { name: column }).getByText(time, {
            exact: true,
          });
        await end.click();
        await marked("End time");
        await start.click();
        await marked("Start time");
        await row("Start", "10:15").click();
        await marked("End time");
        await panel.getByRole("option", { selected: true }).nth(1).waitFor();
        await expectTold(page, ["chose 10:15 to 11:45"]);
        // Lunch is taken: a range may end where it begins, and one across it is refused.
        await start.click();
        await row("Start", "11:00").click();
        await row("End", "13:00").click({ force: true });
        await marked("End time");
        await row("End", "11:30").click();
        await panel.waitFor({ state: "detached" });
        await expectFocus(page, "combobox End time");
        await end.click();
        await page.getByText("Clear").click();
        await panel.waitFor({ state: "detached" });
        expect([await start.inputValue(), await end.inputValue()]).toEqual([
          "",
          "",
        ]);
        await expectTold(page, [
          "chose 10:15 to 11:45",
          "chose 11:00 to 12:00",
          "chose 11:00 to 11:30",
          "chose  to ",
        ]);
      },
      { engine },
    ),
  );

  test.concurrent(`a range of times is typed in ${engine}`, () =>
    on(
      "night",
      async (page) => {
        const panel = page.getByRole("dialog");
        const start = page.getByLabel("Start time");
        await start.focus();
        await press(page, "ArrowDown");
        await panel.waitFor();
        await page.keyboard.type("２２３０");
        await start.evaluate((own) => {
          for (const how of [{ isComposing: true }, { keyCode: 229 }])
            own.dispatchEvent(
              new KeyboardEvent("keydown", {
                key: "Enter",
                bubbles: true,
                cancelable: true,
                ...how,
              }),
            );
        });
        await expectFocus(page, "combobox Start time");
        await press(page, "Enter");
        await expectFocus(page, "combobox End time");
        await page.locator(".ui-time-field").getByText("+1 day").waitFor();
        await page.keyboard.type("99");
        await press(page, "Enter");
        await page.locator("[aria-invalid=true]").waitFor();
        await press(page, "Escape");
        await panel.waitFor({ state: "detached" });
        await expectFocus(page, "combobox End time");
        expect(await page.getByLabel("End time").inputValue()).toBe("00:00");
        await press(page, "ArrowDown", "ArrowDown");
        await expectFocus(page, "option +1 day, 00:00, 1 h 30 min");
        // From a row into the field and back, and Escape still ends in the field.
        await page.keyboard.type("7");
        await press(page, "ArrowDown", "Escape");
        await panel.waitFor({ state: "detached" });
        await expectFocus(page, "combobox End time");
        await press(page, "ArrowDown", "ArrowDown");
        await page.keyboard.type("6");
        await press(page, "Enter");
        await panel.waitFor({ state: "detached" });
        await expectFocus(page, "combobox End time");
        await expectTold(page, [
          "chose 22:30 to 00:00",
          "chose 22:30 to 07:00",
          "chose 22:30 to 06:00",
        ]);
      },
      { engine },
    ),
  );
}

test.concurrent(
  "a tile keeps its name apart from what it says for itself",
  () =>
    on("proposals", async (page) => {
      const [early, late] = ["09:33", "10:03"].map((name) =>
        page.getByRole("radio", { name, exact: true }),
      );
      const says = (tile = early) =>
        tile?.evaluate((element) =>
          (element.getAttribute("aria-describedby") ?? "")
            .split(" ")
            .map((id) => document.getElementById(id)?.innerText.trim())
            .join(", "),
        );
      expect(await says()).toBe("Arrives 11:59, Selected, Leaves room, Best");
      await late?.click();
      await page.getByText("30 min earlier").waitFor();
      expect(await says(late)).toBe("Selected");
    }),
);

for (const engine of ["chrome", "webkit"] as const)
  test.concurrent(
    `a text edited in place keeps its lines, and its selection ends with the last letter in ${engine}`,
    () =>
      on(
        "editedInPlace",
        async (page) => {
          const look = () =>
            page.evaluate(() => {
              const resting = document.getElementById("resting")!;
              const field = document.querySelector("textarea")!;
              const box = resting.getBoundingClientRect();
              const written = field.getBoundingClientRect();
              const range = document.createRange();
              range.setStart(resting.firstChild!, field.selectionStart);
              range.setEnd(resting.firstChild!, field.selectionEnd);
              const edges = (rects: Iterable<DOMRect>, room: number) =>
                [...rects].map(({ left, right }) => [
                  Math.round(left - box.left - room),
                  Math.round(right - box.left + room),
                ]);
              return {
                heights: [box.height, written.height, field.scrollHeight],
                letters: edges(range.getClientRects(), 2),
                ground: edges(
                  [
                    ...document.querySelectorAll(".ui-selection-drawing__line"),
                  ].map((line) => line.getBoundingClientRect()),
                  0,
                ),
              };
            });
          await page.waitForSelector(".ui-selection-drawing__line");
          // The letters change under what is selected, and this font shares the last one with a space of no width.
          for (const [family, file, letters] of [
            ["Outfit", "outfit/Outfit-Regular", "U+20-7E"],
            ["M PLUS 1p", "m-plus-1p/MPLUS1p-Regular-119", "U+3040-9FFF"],
          ] as const) {
            const font = await Bun.file(
              join(import.meta.dir, `../preview/public/fonts/${file}.woff2`),
            ).bytes();
            await page.addStyleTag({
              content: `@font-face { font-family: "${family}"; src: url(data:font/woff2;base64,${font.toBase64()}); unicode-range: ${letters}; }`,
            });
            await page.evaluate(
              (family) => document.fonts.load(`18px "${family}"`, "aく"),
              family,
            );
          }
          await page.evaluate(
            () =>
              new Promise((done) =>
                requestAnimationFrame(() => requestAnimationFrame(done)),
              ),
          );
          const whole = await look();
          expect(whole.letters.length).toBeGreaterThan(1);
          expect(whole.ground).toEqual(whole.letters);
          expect(new Set(whole.heights).size).toBe(1);
          await page.evaluate(() =>
            document.querySelector("textarea")!.setSelectionRange(3, 9),
          );
          await page.waitForFunction(
            () =>
              document.querySelectorAll(".ui-selection-drawing__line")
                .length === 1,
          );
          const part = await look();
          expect(part.ground).toEqual(part.letters);
        },
        { engine },
      ),
  );

test("a block too low for its sentence says it in a tooltip", () =>
  on("low-block", async (page) => {
    const words = page.locator(".ui-availability__words");
    expect(await words.evaluate((each) => each.clientHeight)).toBe(0);
    await page.keyboard.press("Tab");
    const hint = page.locator(".ui-tooltip");
    await hint.waitFor();
    expect(await hint.textContent()).toBe("Unavailable: Grace, Daniel");
  }));

test("a title of one line shows all of it in a tooltip where it is cut, and only there", () =>
  on("cut title", async (page) => {
    const [cut, short] = [
      page.locator(".ui-card__title").first(),
      page.locator(".ui-card__title").last(),
    ];
    const hint = page.locator(".ui-tooltip");
    await short.hover();
    await page.waitForTimeout(600);
    expect(await hint.count()).toBe(0);
    await cut.hover();
    await hint.waitFor();
    expect(await hint.textContent()).toBe(
      "A title that goes on for longer than its card",
    );
  }));

test("a list in a drawer scrolls under a slanted flick, and a swipe aside still closes it", () =>
  on(
    "side drawer",
    async (page) => {
      const client = await page.context().newCDPSession(page);
      const drag = async (
        from: number,
        ways: readonly (readonly [number, number])[],
      ) => {
        const send = (
          type: "touchStart" | "touchMove" | "touchEnd",
          touchPoints: { x: number; y: number }[],
        ) => client.send("Input.dispatchTouchEvent", { type, touchPoints });
        await send("touchStart", [{ x: from, y: 500 }]);
        for (const [x, y] of ways)
          await send("touchMove", [{ x: from + x, y: 500 + y }]);
        await send("touchEnd", []);
      };
      const list = page.locator(".ui-drawer__body");
      await list.waitFor();
      await drag(200, [
        [-13, -13],
        [-15, -60],
        [-17, -120],
        [-19, -180],
      ]);
      await page.waitForFunction(
        () => document.querySelector(".ui-drawer__body")!.scrollTop > 80,
      );
      // A touch on a list that still moves only stops it.
      await page.waitForSelector(".ui-drawer__scroll:not([data-scrolling])");
      await drag(360, [
        [-20, -4],
        [-120, -8],
        [-220, -12],
        [-320, -16],
      ]);
      await list.waitFor({ state: "detached" });
    },
    {
      options: {
        viewport: { width: 390, height: 780 },
        hasTouch: true,
        isMobile: true,
      },
    },
  ));

test("a row gives way under a resting finger, and under a flick nothing of it moves", () =>
  on(
    "pressed rows",
    async (page) => {
      const client = await page.context().newCDPSession(page);
      const send = (
        type: "touchStart" | "touchMove" | "touchEnd",
        ...touchPoints: { x: number; y: number }[]
      ) => client.send("Input.dispatchTouchEvent", { type, touchPoints });
      await page.waitForSelector(".ui-scroll-area__viewport");
      const moving = () =>
        page.evaluate(
          () =>
            document
              .getAnimations()
              .filter(
                ({ effect }) =>
                  effect instanceof KeyframeEffect &&
                  effect.target?.matches(".ui-press"),
              ).length,
        );
      const flick = async () => {
        for (const y of [470, 420, 350, 260])
          await send("touchMove", { x: 40, y });
        await send("touchEnd");
      };

      // Safari on a phone can have `:active` from the first touch, Chrome only once the finger rests.
      await client.send("DOM.enable");
      await client.send("CSS.enable");
      const { root } = await client.send("DOM.getDocument");
      const { nodeId } = await client.send("DOM.querySelector", {
        nodeId: root.nodeId,
        selector: ".ui-press",
      });
      const force = (...forcedPseudoClasses: string[]) =>
        client.send("CSS.forcePseudoState", { nodeId, forcedPseudoClasses });
      await force("active");
      expect(await moving()).toBe(0);
      await force();

      await send("touchStart", { x: 40, y: 500 });
      await flick();
      await page.waitForFunction(
        () =>
          document.querySelector(".ui-scroll-area__viewport")!.scrollTop > 80,
      );
      await page.waitForSelector(".ui-scroll-area:not([data-scrolling])");

      await send("touchStart", { x: 40, y: 500 });
      await page.waitForSelector(".ui-press[data-held]");
      await flick();
      expect(await moving()).toBe(0);
    },
    {
      options: {
        viewport: { width: 390, height: 780 },
        hasTouch: true,
        isMobile: true,
        reducedMotion: "no-preference",
      },
    },
  ));

test("a person has one drawing, on a server too and when the picture fails", () =>
  on("broken-picture", async (page) => {
    const drawn = page.locator(".ui-avatar-mochi");
    await drawn.nth(1).waitFor();
    const [one, other] = await drawn.evaluateAll((all) =>
      all.map((each) => each.getAttribute("class")),
    );
    expect(other).toBe(one);
    expect(fromServer("broken-picture")).toContain(one!);
  }));

const moving = { options: { reducedMotion: "no-preference" } } as const;

// Runs in the page: what the case does in its first frames, or in those after a change of the box around it.
async function firstFrames([name, style]: readonly [
  CaseName | undefined,
  Readonly<Record<string, string>>,
]) {
  if (name !== undefined) {
    window.behaviour.leave();
    window.behaviour.show(name);
  }
  const around = () => document.getElementById("around");
  while (around() === null) await new Promise((done) => setTimeout(done));
  Object.assign(around()!.style, style);
  for (let frame = 0; frame < 2; frame += 1)
    await new Promise(requestAnimationFrame);
  const form = around()!
    .querySelector("[data-form]")
    ?.getAttribute("data-form");
  return [form, around()!.getAnimations({ subtree: true }).length > 0];
}

test("a row of names moves when they fold, and never when it appears", () =>
  on(
    "short names",
    async (page) => {
      const row = (style: Record<string, string>, name?: CaseName) =>
        page.evaluate(firstFrames, [name, style] as const);
      expect(await row({}, "short names")).toEqual(["full", false]);
      expect(await row({ width: "500px" })).toEqual(["full", false]);
      expect(await row({ width: "120px" })).toEqual(["short", true]);
      await row({ display: "none", width: "600px" });
      expect(await row({ display: "" })).toEqual(["full", false]);
    },
    moving,
  ));

test("a slider and a queue of messages stand finished when they appear", () =>
  on(
    "first places",
    async (page) => {
      const seen = await page.evaluate(firstFrames, [
        "first places",
        {},
      ] as const);
      expect(seen[1]).toBe(false);
    },
    moving,
  ));

test("the buttons of a card go below its text in the document too, and keep the focus", () =>
  on("card actions", async (page) => {
    const order = (wanted: string) =>
      page.waitForFunction(
        (wanted) =>
          [...document.querySelectorAll("a, button")]
            .map((each) => each.textContent)
            .join() === wanted,
        wanted,
      );
    await order("Skip,Confirmed,Terms");
    await page.getByRole("button", { name: "Confirmed" }).focus();
    await page.setViewportSize({ width: 320, height: 700 });
    await order("Terms,Skip,Confirmed");
    expect(await focused(page)).toBe("Confirmed");
    await page.setViewportSize({ width: 900, height: 700 });
    await order("Skip,Confirmed,Terms");
    expect(await focused(page)).toBe("Confirmed");
  }));

test("the bar of a text keeps its place, leaves the last line clear and goes once all is decided", () =>
  on("bar over text", async (page) => {
    const bar = page.getByRole("group", { name: "suggestions" });
    const atRest = await bar.boundingBox();
    await page.getByRole("button", { name: "Next change" }).click();
    await bar.getByText("1 / 2").first().waitFor();
    expect(await bar.boundingBox()).toEqual(atRest);
    const roomAtEnd = () =>
      page.evaluate(() => {
        const last = document.getElementById("last")!;
        const view = last.closest(".ui-scroll-area__viewport")!;
        view.scrollTop = view.scrollHeight;
        return (
          view.getBoundingClientRect().bottom -
          last.getBoundingClientRect().bottom
        );
      });
    const withBar = await roomAtEnd();
    expect(withBar).toBeGreaterThan(atRest!.height + 16);
    await page.setViewportSize({ width: 390, height: 700 });
    await page.getByRole("button", { name: "Decide on all" }).click();
    expect(await focused(page)).toBe("Discard suggestions");
    await page.keyboard.press("Escape");
    expect(await focused(page)).toBe("Decide on all");
    await page.keyboard.press("Enter");
    await page.mouse.click(20, 20);
    await page.getByRole("button", { name: "Next change" }).waitFor();
    await page.getByRole("button", { name: "Decide on all" }).click();
    await page.getByRole("button", { name: "Accept all" }).click();
    await page.getByRole("status").getByText("All changes reviewed").waitFor();
    await bar.waitFor({ state: "hidden" });
    expect(await roomAtEnd()).toBeLessThan(withBar - atRest!.height);
  }));

// Public test numbers.
const filled = [
  ["Card number", "4242424242424242", "4242 4242 4242 4242"],
  ["Card number", "4242 4242 4242 4242", "4242 4242 4242 4242"],
  ["Card number", "４２４２-4242-4242-4242", "4242 4242 4242 4242"],
  ["Card number", "500000000009", "5000 0000 0009"],
  ["Card number", "4222222222222", "4222 2222 2222 2"],
  ["Card number", "378282246310005", "3782 822463 10005"],
  ["Card number", "6205 5000 0000 0000 004", "6205 5000 0000 0000 004"],
  ["Expiration date", "12/28", "12/28"],
  ["Expiration date", "12/2028", "12/28"],
  ["Security code", "1234", "1234"],
  ["Postal code", "1500001", "150-0001"],
  ["Postal code", "150-0001", "150-0001"],
  ["Verification code", "123 456", "123456"],
  ["Member number", "4242424242424242", "4242 4242 4242 4242"],
] as const;

const wholeCard = [
  ["Security code", "1234", "1234"],
  ["Card number", "378282246310005", "3782 822463 10005"],
  ["Name on card", "Mika Sato", "Mika Sato"],
  ["Expiration date", "12/2028", "12/28"],
] as const;

for (const engine of ["chrome", "webkit"] as const) {
  test.concurrent(`a field keeps all that is filled in, in ${engine}`, () =>
    on(
      "filled fields",
      async (page) => {
        const lost = await page.evaluate(async (filled) => {
          const { fillers, fillField } = window.behaviour;
          const lost: string[] = [];
          for (const [label, text, wanted] of filled)
            for (const way of fillers) {
              const found = await fillField(label, text, way);
              if (found !== wanted)
                lost.push(`${label}, ${text}, ${way}: ${found}`);
              await fillField(label, "", "at once");
            }
          return lost;
        }, filled);
        expect(lost).toEqual([]);
      },
      { engine },
    ),
  );
  test.concurrent(`a whole card is filled in any order, in ${engine}`, () =>
    on(
      "filled fields",
      async (page) => {
        const lost = await page.evaluate(async (card) => {
          const { fillers, fillField } = window.behaviour;
          const lost: string[] = [];
          const fields = card.map(([label]) =>
            [...document.querySelectorAll("input")].find(
              ({ labels }) => labels?.[0]?.textContent === label,
            )!,
          );
          const compare = (way: string) =>
            card.forEach(([label, , wanted], at) => {
              const found = fields[at]!.value;
              if (found !== wanted) lost.push(`${label}, ${way}: ${found}`);
            });
          for (const way of fillers) {
            for (const [label, text] of card) await fillField(label, text, way);
            compare(way);
            for (const [label] of card) await fillField(label, "", "at once");
          }
          // All in one go, and the focus stays where it was.
          fields[2]!.focus();
          card.forEach(([, text], at) => {
            const field = fields[at]!;
            Reflect.set(HTMLInputElement.prototype, "value", text, field);
            field.dispatchEvent(new Event("input", { bubbles: true }));
          });
          await new Promise(requestAnimationFrame);
          compare("in one go");
          if (document.activeElement !== fields[2]) lost.push("the focus");
          return lost;
        }, wholeCard);
        expect(lost).toEqual([]);
      },
      { engine },
    ),
  );
}

test.concurrent("each of several cards on a page gets a whole number", () =>
  on("two cards", async (page) => {
    const numbers = page.getByLabel("Card number");
    const wanted = ["", "", ""];
    for (const at of wanted.keys()) {
      await numbers
        .nth(at)
        .evaluate((field: HTMLInputElement) =>
          window.behaviour.shareOut(field, "4242424242424242"),
        );
      wanted[at] = "4242 4242 4242 4242";
      expect(
        await numbers.evaluateAll((all) =>
          all.map((field) => (field as HTMLInputElement).value),
        ),
      ).toEqual(wanted);
    }
    // A form around the fields stays the one they belong to.
    expect(
      await numbers.evaluateAll((all) =>
        all.map(
          (field) => (field as HTMLInputElement).form === field.closest("form"),
        ),
      ),
    ).toEqual([false, false, true]);
  }),
);

test.concurrent("the caret stays by its digit in a grouped number", () =>
  on("filled fields", async (page) => {
    const field = page.getByLabel("Card number");
    const caretTo = (at: number) =>
      field.evaluate(
        (input: HTMLInputElement, at) => input.setSelectionRange(at, at),
        at,
      );
    const expectShown = async (wanted: string) =>
      expect(
        await field.evaluate(
          ({ value, selectionStart }: HTMLInputElement) =>
            `${value.slice(0, selectionStart!)}|${value.slice(selectionStart!)}`,
        ),
      ).toBe(wanted);
    await field.pressSequentially("424242424");
    await expectShown("4242 4242 4|");
    await caretTo(5);
    await page.keyboard.press("Backspace");
    await expectShown("424|4 2424");
    await page.keyboard.type("2");
    await expectShown("4242| 4242 4");
    await page.keyboard.press("Delete");
    await expectShown("4242| 2424");
    await page.keyboard.type("4");
    await expectShown("4242 4|242 4");
  }),
);

test.concurrent(
  "the words in hand keep their place in a whole passage, and the focus goes on with them",
  () =>
    on("changes in text", async (page) => {
      const mark = (id: string) => page.locator(`[data-change="${id}"]`);
      const topOf = (id: string) =>
        mark(id).evaluate((each) =>
          Math.round(each.getBoundingClientRect().top),
        );
      const card = page.getByRole("group", { name: "Proposed change" });
      const second = await topOf("second");
      await mark("second").click();
      await card.waitFor();
      await page.waitForTimeout(400);
      expect(await topOf("second")).toBe(second);
      expect(
        await mark("second").evaluate(
          (each) =>
            each.parentElement?.querySelector(".ui-change-card") === null &&
            each.parentElement.nextElementSibling?.querySelector(
              ".ui-change-card",
            ) !== null,
        ),
      ).toBe(true);
      await page.keyboard.press("Escape");
      await card.waitFor({ state: "detached" });
      expect(await mark("second").getAttribute("aria-expanded")).toBe("false");

      await mark("first").click();
      await page.waitForTimeout(400);
      await page.getByRole("button", { name: "Take this sentence" }).click();
      await page.waitForTimeout(400);
      expect(await mark("first").textContent()).toBe("The first one.");
      expect(await mark("second").getAttribute("aria-expanded")).toBe("true");
      await page.keyboard.press("Control+Enter");
      await page.waitForTimeout(400);
      expect(await mark("third").getAttribute("aria-expanded")).toBe("true");
      expect(
        await page.evaluate(
          () => (document.activeElement as HTMLElement).dataset["change"],
        ),
      ).toBe("third");

      await page.keyboard.press("Control+z");
      await page.getByRole("button", { name: "Take this sentence" }).waitFor();
      expect(await mark("second").getAttribute("aria-expanded")).toBe("true");
    }),
);

test.concurrent.each(["chrome", "webkit"] as const)(
  "the buttons of a long change stay in view, and the keys go on to the next one in %s",
  (engine) =>
    on(
      "changes in code",
      async (page) => {
        const reason = (id: string) => page.locator(`[data-change="${id}"]`);
        const card = page.getByRole("group", { name: "Proposed change" });
        const buttons = card.getByRole("button");
        await reason("long").focus();
        await page.keyboard.press("Enter");
        await card.waitFor();
        for (const share of [0.2, 0.5, 0.8]) {
          const off = await page.evaluate(async (share) => {
            const view = document.querySelector<HTMLElement>(
              ".ui-scroll-area__viewport",
            )!;
            view.scrollTop = (view.scrollHeight - view.clientHeight) * share;
            await new Promise((done) => setTimeout(done, 100));
            const foot = document.querySelector(".ui-code-changes__foot")!;
            const change = foot.parentElement!.getBoundingClientRect();
            return (
              Math.min(change.bottom, view.getBoundingClientRect().bottom) -
              foot.getBoundingClientRect().bottom
            );
          }, share);
          expect(Math.abs(off)).toBeLessThan(6);
        }

        await card.getByRole("radio", { name: "1st" }).click();
        expect(await card.textContent()).toContain("Its test failed.");
        expect(await buttons.allTextContents()).toEqual(["Back to the 2nd"]);
        await buttons.click();
        await page.getByRole("button", { name: "Accept" }).click();
        expect(await reason("short").getAttribute("aria-expanded")).toBe(
          "true",
        );
        expect(
          await reason("short").evaluate(
            (each) => each === document.activeElement,
          ),
        ).toBe(true);
      },
      { engine },
    ),
);

test.concurrent(
  "the end of a conversation is the end of what is there once something has folded",
  () =>
    on("folds in chat", async (page) => {
      const beginning = () =>
        page.evaluate(() => {
          const view = document.querySelector(".ui-chat-thread__view")!;
          return view.scrollTop;
        });
      await page.getByRole("button", { name: "Fold" }).click();
      await page.waitForTimeout(100);
      expect(await beginning()).toBeGreaterThan(400);
      await page.getByRole("button", { name: "End" }).click();
      await page.waitForTimeout(100);
      expect(await beginning()).toBeLessThan(60);
    }),
);

test.concurrent("the questions of a conversation lead to their message", () =>
  on("questions in chat", async (page) => {
    const button = page.getByRole("button", { name: "Your questions" });
    const current = page.locator('[role="menuitem"][aria-current]');
    await button.press("Enter");
    await current.and(page.locator(":focus")).waitFor();
    expect(await current.textContent()).toBe("And a table for six?");
    const isInView = await current.evaluate((each) => {
      const menu = each.closest(".ui-menu")!;
      const { bottom } = menu.getBoundingClientRect();
      return (
        menu.scrollTop > 0 && each.getBoundingClientRect().bottom <= bottom
      );
    });
    expect(isInView).toBe(true);
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press("Enter");
    const item = page.locator('[data-message="second"]');
    await item.and(page.locator(":focus")).waitFor();
    expect(await item.getAttribute("data-found")).toBe("");
    const clear = await item.evaluate(
      (each) =>
        each.getBoundingClientRect().top -
        each.closest(".ui-chat-thread__view")!.getBoundingClientRect().top,
    );
    expect(clear).toBeGreaterThan(40);
    await button.click();
    expect(await current.textContent()).toBe("Is there parking?");
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "One" }).click();
    await button.waitFor({ state: "detached" });
  }),
);

test.concurrent("numbers in a text become its sources", () =>
  on("cited text", async (page) => {
    const text = page.locator(".ui-message__content");
    const numbers = text.locator(".ui-inline-citation");
    expect(await numbers.allTextContents()).toEqual(["1", "1"]);
    await page.getByRole("button", { name: "More" }).click();
    expect(await numbers.allTextContents()).toEqual(["1", "1", "2"]);
    expect(await text.locator("code").textContent()).toBe("a[1]");
    expect(
      await text.locator("p").evaluate((each) => {
        for (const mark of each.querySelectorAll("[data-unspoken]"))
          mark.remove();
        return each.textContent;
      }),
    ).toBe("Two rooms are free. a[1]");
    expect(await text.locator("li").textContent()).toBe("Call first");
  }),
);

test.concurrent(
  "code is copied as it is now, and lines that come and go are named",
  () =>
    on("changes in code", async (page) => {
      const change = page.locator(".ui-code-changes__change").last();
      expect(
        await change
          .locator(".ui-code-changes__line .ui-spoken")
          .allTextContents(),
      ).toEqual(["Removed ", "Added "]);
      const copied = await page.evaluate(() => {
        const box = document.querySelector(".ui-code-changes")!;
        getSelection()!.selectAllChildren(box);
        const clipboardData = new DataTransfer();
        box.dispatchEvent(
          new ClipboardEvent("copy", {
            clipboardData,
            bubbles: true,
            cancelable: true,
          }),
        );
        return clipboardData.getData("text/plain").split("\n");
      });
      expect(copied.slice(0, 2)).toEqual(["top", "line 3 and on"]);
      expect(copied.slice(-2)).toEqual(["middle", "new end"]);
    }),
);

test.concurrent.each(["chrome", "webkit"] as const)(
  "traced words are pressed without a mark and marked by a drag in %s",
  (engine) =>
    on(
      "traced",
      async (page) => {
        const [first, second] = ["a", "b"].map((id) =>
          page.locator(`[data-thread=${id}] .ui-statement__words`).first(),
        );
        const marked = () =>
          page.evaluate(() => getSelection()?.toString() ?? "");
        const sheets = page.locator(".ui-statement-source");
        const isOpen = () =>
          page.locator("[data-thread=a][aria-expanded=true]").count();

        for (const clickCount of [1, 2, 3]) {
          await first!.click({ clickCount, position: { x: 30, y: 10 } });
          expect(await marked()).toBe("");
        }

        await page.keyboard.press("Escape");
        await sheets.waitFor({ state: "detached" });
        const from = (await first!.boundingBox())!;
        const to = (await second!.boundingBox())!;
        await page.mouse.move(from.x + 40, from.y + 10);
        await page.mouse.down();
        await page.mouse.move(to.x + 40, to.y + 10, { steps: 5 });
        await page.mouse.up();
        expect(await marked()).toContain("Words between.");
        expect(await sheets.count()).toBe(0);

        await page.mouse.click(5, 600);
        await page.mouse.move(from.x + 40, from.y + 10);
        await page.mouse.down();
        await page.mouse.move(from.x + 120, from.y + 10, { steps: 5 });
        await page.mouse.up();
        expect(await marked()).not.toBe("");
        expect(await isOpen()).toBe(0);
      },
      { engine },
    ),
);

test.concurrent("a sentence lies on its sheet until that has faded", () =>
  on("traced", async (page) => {
    await page.locator("[data-thread=a]").focus();
    await press(page, "Enter");
    const isOnSheet = () =>
      page.evaluate(() => {
        const layerOf = (selector: string) =>
          Number(getComputedStyle(document.querySelector(selector)!).zIndex);
        return (
          layerOf("[data-thread=a]") >
          layerOf(".ui-statement-source[data-closing], .ui-statement-source")
        );
      });
    expect(await isOnSheet()).toBe(true);
    await page.clock.install();
    await page.clock.pauseAt(Date.now() + 1000);
    await press(page, "ArrowDown");
    await page
      .locator(".ui-statement-source[data-closing]")
      .waitFor({ state: "attached" });
    expect(await page.locator(".ui-statement-source").count()).toBe(2);
    expect(await isOnSheet()).toBe(true);
    await page.clock.runFor(200);
    expect(await page.locator("[data-on-sheet]").count()).toBe(1);
  }),
);

test.concurrent(
  "a key moves a row past a fixed one, and Escape puts it back",
  () =>
    on("errands in order", async (page, told) => {
      await page.getByRole("button", { name: "Move Post" }).focus();
      await page.keyboard.press("Space");
      await page.keyboard.press("ArrowDown");
      await page.getByText("Post, place 3 of 4").waitFor();
      await page.keyboard.press("Escape");
      expect(await told()).toEqual([]);
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("Space");
      await expectTold(page, ["Baker Bank Post Florist"]);
      await expectFocus(page, "button Move Post");
    }),
);

test.concurrent("a hand moves a row by its grip, and Escape puts it back", () =>
  on("errands in order", async (page, told) => {
    const pull = async () => {
      const grip = page.getByRole("button", { name: "Move Florist" });
      const { x, y } = (await grip.boundingBox())!;
      await page.mouse.move(x + 14, y + 14);
      await page.mouse.down();
      await page.mouse.move(x + 14, y - 100, { steps: 4 });
      await page.locator('[data-lifted="hand"]').waitFor();
    };
    await pull();
    await page.keyboard.press("Escape");
    await page.mouse.up();
    expect(await page.locator("[data-lifted]").count()).toBe(0);
    expect(await told()).toEqual([]);
    await pull();
    await page.waitForTimeout(100);
    await page.mouse.up();
    await expectTold(page, ["Florist Bank Post Baker"]);
    await expectFocus(page, "button Move Florist");
  }),
);

test.each(["chrome", "webkit"] as const)(
  "a field that takes the focus is never below the footer that stays, in %s",
  (engine) =>
    on(
      "long card",
      async (page) => {
        const foot = page.getByRole("button", { name: "Send" }).locator("..");
        const top = async () => (await foot.boundingBox())!.y;
        const stuck = await top();
        for (let line = 1; line <= 12; line++) {
          const field = page.getByLabel(`Line ${line}`, { exact: true });
          await (line === 1 ? field.focus() : page.keyboard.press("Tab"));
          expect(await field.evaluate((e) => e.matches(":focus"))).toBe(true);
          await page.evaluate(
            () =>
              new Promise((done) =>
                requestAnimationFrame(() => requestAnimationFrame(done)),
              ),
          );
          const box = (await field.boundingBox())!;
          expect(box.y + box.height).toBeLessThanOrEqual(await top());
        }
        expect(await top()).toBeGreaterThanOrEqual(stuck);
      },
      { engine },
    ),
);

test("answers given earlier are there at once, in the words of the questions", () =>
  on(
    "earlier answers",
    async (page) => {
      expect(await page.getByRole("listitem").allInnerTexts()).toEqual([
        "Which train?\nThe night train",
        "What should the hotel have?\nA short walk\nA quiet room",
        "Anything else?\nSkipped",
      ]);
      expect(await page.getByRole("button").count()).toBe(0);
    },
    { options: { reducedMotion: "no-preference" } },
  ));
