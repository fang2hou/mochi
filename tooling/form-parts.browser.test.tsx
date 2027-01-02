import { afterAll, expect, test } from "bun:test";
import { join } from "node:path";
import { chromium, type Page } from "playwright-core";
import type { FormCase } from "./form-parts-page";

const [built, browser] = await Promise.all([
  Bun.build({
    entrypoints: [join(import.meta.dir, "form-parts-page.tsx")],
    target: "browser",
    minify: true,
    define: { "process.env.NODE_ENV": '"production"' },
  }),
  chromium.launch({ channel: "chrome" }),
]);
// Closing takes long on a busy machine.
afterAll(() => browser.close(), 30_000);

const files = { css: "", js: "" };
for (const file of built.outputs)
  files[file.path.endsWith(".css") ? "css" : "js"] += await file.text();

async function open() {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(5000);
  await page.route("http://form.test/**", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<html lang="en"><body><div id="root"></div></body></html>`,
    }),
  );
  await page.goto("http://form.test/");
  await page.addStyleTag({ content: files.css });
  await page.addScriptTag({ content: files.js, type: "module" });
  await page.waitForFunction(() => "formCases" in window);
  return page;
}

const first = await open();
const cases = await first.evaluate(() => window.formCases);

function hands(page: Page) {
  // Two frames and a moment: the effects have run, and what follows a press is over.
  const settled = () =>
    page.evaluate(
      () =>
        new Promise<void>((done) => {
          requestAnimationFrame(() =>
            requestAnimationFrame(() => void setTimeout(() => done(), 60)),
          );
        }),
    );

  async function show({ part }: FormCase, kind: "held" | "free" | "required") {
    await page.keyboard.press("Escape");
    await page.evaluate(([name, how]) => window.show(name, how), [
      part,
      kind,
    ] as const);
    await page.waitForSelector(`#${part}-${kind}`);
    await settled();
  }

  async function take(steps: FormCase["steps"]) {
    for (const [kind, where, text] of steps) {
      const target = page.locator(where).first();
      if (kind === "press") await target.click();
      else if (kind === "files")
        await page.locator("input[type=file]").setInputFiles({
          name: where,
          mimeType: "text/plain",
          buffer: Buffer.from("note"),
        });
      else if (text?.startsWith("Arrow")) await target.press(text);
      else {
        await target.focus();
        await page.keyboard.press("ControlOrMeta+a");
        await page.keyboard.press("Delete");
        await page.keyboard.type(text ?? "");
      }
    }
  }

  const sent = () =>
    page.evaluate(() =>
      [...new FormData(document.querySelector("form")!).values()]
        .map((each: string | { readonly name: string }) =>
          typeof each === "string" ? each : each.name,
        )
        .filter((each) => each !== "")
        .join(),
    );

  // What the part shows as its value.
  const seen = () =>
    page.evaluate(() =>
      [
        ...document.querySelectorAll<HTMLElement>(
          "form :is([aria-checked=true], [aria-selected=true], [aria-pressed=true], [role=combobox], .ui-attachment, .ui-combobox-chip, input:not([aria-hidden=true]), textarea)",
        ),
      ]
        .map((each) =>
          each instanceof HTMLInputElement ||
          each instanceof HTMLTextAreaElement
            ? each.value
            : (each.getAttribute("aria-label") ?? "") + each.textContent,
        )
        .join("|"),
    );

  // What a screen reader says about the place of the focus.
  const read = () =>
    page.evaluate(() => {
      const form = document.querySelector("form")!;
      const words = (ids: string | null) =>
        (ids ?? "")
          .split(" ")
          .map((id) => document.getElementById(id)?.textContent ?? "")
          .join(" ");
      const names: string[] = [];
      const notes: string[] = [];
      const at = document.activeElement;
      for (let each = at; each && each !== form; each = each.parentElement) {
        names.push(
          words(each.getAttribute("aria-labelledby")),
          each.getAttribute("aria-label") ?? "",
          ...[...((each as HTMLInputElement).labels ?? [])].map(
            (label) => label.textContent ?? "",
          ),
        );
        notes.push(words(each.getAttribute("aria-describedby")));
      }
      return {
        isInside:
          form.contains(at) && !at!.matches("[type=submit], [type=reset]"),
        name: names.join(" "),
        notes: notes.join(" "),
        error:
          form.querySelector(
            ".ui-field__error:not(.ui-field__error--leaving, [data-ending-style])",
          )?.textContent ?? "",
      };
    });

  const button = (type: "submit" | "reset") =>
    page.click(`button[type=${type}]`);
  return { show, take, settled, sent, seen, read, button };
}

test.concurrent.each(cases.map((each) => [each.part, each] as const))(
  "%s in a form",
  async (_, given) => {
    const page = await open();
    const { show, take, settled, sent, seen, read, button } = hands(page);
    const [begin, next] = given.sends;
    const found: Record<string, unknown> = {};

    if (!given.hasOwnField) {
      await show(given, "free");
      await page.click("text=Label");
      await settled();
      const label = await read();
      const isOpen = await page.locator("[data-popup-open]").count();
      found["label"] =
        isOpen > 0 || (label.isInside && label.name.includes("Label"));
      found["description"] = isOpen > 0 || label.notes.includes("Hint");
    }

    for (const kind of ["free", "held"] as const) {
      await show(given, kind);
      const before = await sent();
      const look = await seen();
      await take(given.steps).catch(() => {
        found[`${kind} broken`] = true;
      });
      await settled();
      const after = await sent();
      await button("reset");
      await settled();
      found[`${kind} value`] = [before, after];
      found[`${kind} reset`] = await sent();
      found[`${kind} looks reset`] = (await seen()) === look;
    }

    if (!given.isNeverEmpty) {
      await show(given, "required");
      await button("submit");
      await settled();
      const wrong = await read();
      found["required"] = wrong.error !== "" && wrong.isInside;
      found["error"] = wrong.error !== "" && wrong.notes.includes(wrong.error);
      await button("reset");
      await settled();
      found["error reset"] = (await read()).error;
    }

    await page.close();
    expect(found).toEqual({
      ...(!given.hasOwnField && { label: true, description: true }),
      "free value": [begin, next],
      "free reset": begin,
      "free looks reset": true,
      "held looks reset": true,
      "held value": [begin, next],
      "held reset": begin,
      ...(!given.isNeverEmpty && {
        required: true,
        error: true,
        "error reset": "",
      }),
    });
  },
  15_000,
);

test("a form says what came of it", async () => {
  const page = await open();
  const { settled, button } = hands(page);
  await page.evaluate(() =>
    window.showForm([
      { errors: { two: "Taken", elsewhere: "No seat" } },
      "throws",
      {},
    ]),
  );
  const field = (name: string) => page.locator(`input[name=${name}]`);
  const look = async () => {
    await settled();
    return page.evaluate(() => ({
      focus: document.activeElement?.getAttribute("name"),
      errors: [
        ...document.querySelectorAll(
          ".ui-field__error:not(.ui-field__error--leaving)",
        ),
      ].map((each) => each.textContent),
      failure:
        document.querySelector(".ui-form__failure[data-shown]")?.textContent ??
        "",
    }));
  };

  await field("one").fill("a");
  await button("submit");
  const missing = await look();
  expect([missing.focus, missing.errors.length, missing.failure]).toEqual([
    "two",
    1,
    "",
  ]);

  await field("two").fill("b");
  await button("submit");
  expect(await look()).toEqual({
    focus: "two",
    errors: ["Taken"],
    failure: "No seat",
  });

  await field("two").fill("c");
  expect((await look()).errors).toEqual([]);
  await button("submit");
  expect((await look()).failure).toBe("Failed");

  await button("submit");
  expect((await look()).failure).toBe("");
  expect(await page.locator("[data-feedback=done]").count()).toBe(1);
  expect(await page.evaluate(() => window.sent)).toEqual([
    { one: "a", two: "b", many: 3, files: [] },
    { one: "a", two: "c", many: 3, files: [] },
    { one: "a", two: "c", many: 3, files: [] },
  ]);

  await button("reset");
  await settled();
  expect(await field("two").inputValue()).toBe("");
  await page.close();
}, 15_000);
