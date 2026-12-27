import { Glob } from "bun";
import { expect, test } from "bun:test";
import { join } from "node:path";
import { compile, __unstable__loadDesignSystem } from "tailwindcss";
import { renamedTokens } from "../registry/setup/mochi.mjs";
import { rulesOf } from "./registry-contracts";
import { sizedByThePage, tailwindTheme, tokenNames } from "./tailwind";

const folder = join(import.meta.dir, "../registry/ui");
const tokens = await Bun.file(join(folder, "tokens.css")).text();
const names = tokenNames(tokens);
const theme = tailwindTheme(names);

const loadStylesheet = async (id: string) => {
  const path =
    id === "tailwindcss"
      ? join(import.meta.dir, "../node_modules/tailwindcss/index.css")
      : join(folder, id);
  return { path, base: folder, content: await Bun.file(path).text() };
};
const entry = '@import "tailwindcss";\n@import "./tailwind.css";\n';
const cssOf = async (sheet: string, ...classes: readonly string[]) =>
  (await compile(sheet, { base: folder, loadStylesheet })).build([...classes]);

const own = (prefix: string) =>
  names
    .filter((name) => name.startsWith(prefix))
    .map((name) => name.slice(prefix.length));

test("every color, radius and size of a text is a utility and offered by an editor", async () => {
  const system = await __unstable__loadDesignSystem(entry, {
    base: folder,
    loadStylesheet,
  });
  const offered = new Set(system.getClassList().map(([name]) => name));
  const wanted = [
    ...own("--color-").map((name) => `bg-${name}`),
    ...own("--radius-").map((name) => `rounded-${name}`),
    ...own("--text-").map((name) => `text-${name}`),
  ];
  expect(wanted.length).toBeGreaterThan(90);
  expect(wanted.filter((name) => !offered.has(name))).toEqual([]);
  for (const name of wanted)
    expect(system.candidatesToCss([name])[0]).toContain("var(--");
});

test("Tailwind's own names keep their values", async () => {
  const defaults = await Bun.file(
    join(import.meta.dir, "../node_modules/tailwindcss/theme.css"),
  ).text();
  const theirs = new Set(tokenNames(defaults));
  expect(names.filter((name) => theirs.has(name))).toEqual([]);
  const css = await cssOf(entry, "text-sm", "ease-out");
  expect(css).toContain("--text-sm: 0.875rem;");
  expect(css).toContain("--ease-out: cubic-bezier(0, 0, 0.2, 1);");
});

test("no size of a text has the name of a color", () => {
  const colors = new Set(own("--color-"));
  expect(own("--text-").filter((name) => colors.has(name))).toEqual([]);
});

test("no token has an old name", () => {
  expect(names.filter((name) => name in renamedTokens)).toEqual([]);
});

test("the tokens stay with the element, and a name of the project goes first", async () => {
  const css = await cssOf(
    `${entry} @theme inline { --color-border: var(--border); }`,
    "bg-surface",
    "border-border",
    "rounded-t-card",
  );
  expect(css).toContain("background-color: var(--color-surface);");
  expect(css).not.toContain("--color-surface: var(--color-surface)");
  expect(css).toContain("border-color: var(--border);");
  expect(css).toContain("corner-shape: squircle;");
});

test("every size of a text has its line", () => {
  expect(
    own("--text-").filter((name) => !theme.has(`--text-${name}--line-height`)),
  ).toEqual([]);
});

test("the page keeps its font, its size and its scrolling", async () => {
  const css = await Bun.file(join(folder, "tailwind.css")).text();
  const ofThePage = rulesOf(css).filter(
    ({ selector }) =>
      !/^@|ui-/.test(selector) && /\b(?:html|body|root)\b|\*/.test(selector),
  );
  expect(ofThePage.length).toBeGreaterThan(0);
  for (const { body } of ofThePage)
    expect(body).not.toMatch(
      /(?:^|[\s;])(?:font|background|overflow|height|scrollbar|touch|user-select)/,
    );
});

test("the parts sized by the page are parts", async () => {
  const sheets = await Promise.all(
    [...new Glob("*.css").scanSync(folder)]
      .filter((name) => name !== "tailwind.css")
      .map((name) => Bun.file(join(folder, name)).text()),
  );
  const all = sheets.join("\n");
  expect(
    sizedByThePage.filter(
      (name) => !new RegExp(`\\.ui-${name}(?![\\w-])`).test(all),
    ),
  ).toEqual([]);
});
