import { expect, test } from "bun:test";
import {
  looseElements,
  withLayeredElements,
  withLayeredReset,
} from "../registry/setup/loose-rules";
import {
  agentNote,
  agentPointer,
  setsPage,
  withImport,
  withNewNames,
  withNote,
  withScriptImports,
} from "../registry/setup/mochi.mjs";

test("the import goes below the others and is written once", () => {
  const sheet =
    '/* @import "old.css"; */\n@import "tailwindcss";\n@import "tw-animate-css";\n\nbody {\n  margin: 0;\n}\n';
  const once = withImport(sheet, "./ui/tailwind.css");
  expect(once).toBe(
    sheet.replace(
      '"tw-animate-css";',
      '"tw-animate-css";\n@import "./ui/tailwind.css";',
    ),
  );
  expect(withImport(once, "./ui/tailwind.css")).toBe(once);
});

test("the note keeps what stands around it, and a second run replaces only the note", () => {
  const theirs = "# Ours\n\nUse tabs.\n";
  const once = withNote(theirs, agentNote("src/ui", false));
  expect(once.startsWith(theirs)).toBe(true);
  expect(withNote(once, agentNote("src/ui", false))).toBe(once);
  const later = withNote(`${once}\nMore.\n`, agentNote("src/kit", false));
  expect(later).toContain("`src/kit`");
  expect(later).not.toContain("`src/ui`");
  expect(later.endsWith("\nMore.\n")).toBe(true);
});

test("the note is short, and speaks of the page only where mochi has it", () => {
  expect(agentNote("src/ui", true).split("\n").length).toBeLessThanOrEqual(25);
  expect(agentNote("src/ui", true)).toContain("does not scroll");
  expect(agentNote("src/ui", false)).not.toContain("does not scroll");
});

test("a file read in place of AGENTS.md gets a pointer, not a copy, and an old copy gives way", () => {
  expect(agentPointer(".junie/AGENTS.md")).toContain("\n@../AGENTS.md\n");
  const before = withNote("# Ours\n", agentNote("src/ui", false));
  const after = withNote(before, agentPointer("CLAUDE.md"));
  expect(after).toStartWith("# Ours\n");
  expect(after).toContain("\n@AGENTS.md\n");
  expect(after).not.toContain("Tokens only");
});

test("old names become new ones, but not in a theme of Tailwind", () => {
  const source = `@theme inline { --color-accent: var(--accent); }
.a { font-size: var(--text-sm); color: var(--color-accent); border-color: var(--color-accent-line); }
<p className="text-sm bg-(--color-accent)" />`;
  const once = withNewNames(source);
  expect(once).toBe(`@theme inline { --color-accent: var(--accent); }
.a { font-size: var(--text-note); color: var(--color-accent-ink); border-color: var(--color-accent-line); }
<p className="text-sm bg-(--color-accent-ink)" />`);
  expect(withNewNames(once)).toBe(once);
});

test("a rule for the page counts only outside the layers", () => {
  expect(setsPage(":root { --a: 1; }\nbody { background: red; }")).toBe(true);
  expect(
    setsPage("@layer base { a { top: 0; } body { background: red; } }"),
  ).toBe(false);
});

test("the sheets come above those of the project, once, in the hand of the file", () => {
  const entry =
    "import { StrictMode } from 'react'\nimport {\n  App,\n} from './App'\nimport './index.css'\n\nstart()\n";
  const once = withScriptImports(entry, ["./ui/parts-base.css"]);
  expect(once).toBe(
    entry.replace(
      "import './index.css'",
      "import './ui/parts-base.css'\nimport './index.css'",
    ),
  );
  const more = ["./ui/parts-base.css", "./ui/theme-matcha.css"];
  expect(withScriptImports(once, more)).toContain(
    "parts-base.css'\nimport './ui/theme-matcha.css'\nimport './index.css'",
  );
  expect(withScriptImports(once, more.slice(0, 1))).toBe(once);
  expect(withScriptImports('"use client";\n\nstart();\n', ["./a.css"])).toBe(
    '"use client";\n\nimport "./a.css";\nstart();\n',
  );
});

test("a reset for all elements goes into a layer, and rules for elements are named", () => {
  const css =
    "a {\n  color: inherit;\n}\n\n/* all */\n*,\n*::before {\n  margin: 0;\n}\n\n.a * { margin: 1px; }\n@layer base { h2 { margin: 0; } }\n";
  const once = withLayeredReset(css);
  expect(once).toBe(
    css.replace(
      "*,\n*::before {\n  margin: 0;\n}",
      "@layer base {\n  *,\n  *::before {\n    margin: 0;\n  }\n}",
    ),
  );
  expect(withLayeredReset(once)).toBe(once);
  expect(withLayeredReset("* { box-sizing: border-box; }")).not.toContain(
    "@layer",
  );
  expect(looseElements(`${css}h1, .b h2 { margin: 0; }`)).toEqual(["a", "h1"]);
});

test("rules for bare elements go into a layer alone, not one that names a class or is important", () => {
  const css =
    "h1,\nh2 {\n  color: red;\n}\ncode, .b { top: 0; }\np { margin: 0 !important; }\n@layer base { a { top: 0; } }\n";
  const once = withLayeredElements(css);
  expect(once).toBe(
    css.replace(
      "h1,\nh2 {\n  color: red;\n}",
      "@layer base {\n  h1,\n  h2 {\n    color: red;\n  }\n}",
    ),
  );
  expect(withLayeredElements(once)).toBe(once);
  expect(looseElements(once)).toEqual(["code", "p"]);
});
