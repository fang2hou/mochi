import { expect, test } from "bun:test";
import {
  clientCalls,
  contractProblems,
  hoversOverChosen,
  importsOf,
  layerOrder,
  needsClientDirective,
  rulesOf,
  sceneProblems,
} from "./registry-contracts";

test("imports are found in every form", () => {
  const source = `
import type { A } from "react";
import { b } from "./b";
import "./a.css";
export { c } from "./c";
const d = import("./d");
`;
  expect(importsOf(source)).toEqual(["react", "./b", "./a.css", "./c", "./d"]);
});

test("a folder that keeps the contracts has no problems", () => {
  const files = new Map([
    ["a.tsx", 'import "./a.css";\nimport { b } from "./b";'],
    ["a.css", `${layerOrder}\n`],
    ["b.ts", "export const b = 1;"],
  ]);
  expect(contractProblems(files)).toEqual([]);
});

test("each broken contract is named", () => {
  const files = new Map([
    ["a.tsx", 'import { b } from "./b.ts";\nimport { c } from "./c";'],
    ["a.css", ".a {}"],
    ["b.ts", 'import { x } from "../x";'],
  ]);
  expect(contractProblems(files)).toHaveLength(5);
});

test("a box that holds blocks and keeps its padding to itself is named", () => {
  const sheet = (rules: string) =>
    contractProblems(new Map([["a.css", `${layerOrder}\n${rules}`]]));
  const inside = ".ui-a > * { --block-inset: var(--space-8); }";
  expect(sheet(inside)).toHaveLength(1);
  expect(sheet(`${inside} .ui-a { --section-air: var(--space-10); }`)).toEqual(
    [],
  );
});

test("a hover that a finger would leave behind and a control without its touch class are named", () => {
  const code = 'import "./a.css";\nconst a = `ui-a ${pressClass}`;';
  const sheet = (rules: string) =>
    contractProblems(
      new Map([
        ["a.tsx", code],
        ["a.css", `${layerOrder}\n${rules}`],
      ]),
    );
  expect(
    sheet(
      "@media (hover: hover) { .ui-a:hover { top: 0; } } .ui-a { cursor: pointer; }",
    ),
  ).toEqual([]);
  expect(sheet(".ui-a:hover { top: 0; }")).toHaveLength(1);
  expect(sheet(".ui-b { cursor: pointer; }")).toHaveLength(1);
});

test("an animation without end that never rests is named", () => {
  const part = (code: string) =>
    contractProblems(
      new Map([
        ["a.tsx", `${code}import "./a.css";`],
        ["a.css", `${layerOrder}\n.ui-a { animation: turn 1s infinite; }`],
        ["rest-unseen.ts", ""],
      ]),
    );
  expect(part('import "./rest-unseen";\n')).toEqual([]);
  expect(part("")).toHaveLength(1);
});

test("an ink that changes with the state of its control is named", () => {
  const sheet = (rules: string) =>
    contractProblems(
      new Map([
        ["a.tsx", 'import "./a.css";'],
        ["a.css", `${layerOrder}\n${rules}`],
      ]),
    );
  expect(
    sheet(
      ".ui-a { --press-ink: currentColor; } .ui-a:is(:active, [data-held]) { --press-shade: 8%; }",
    ),
  ).toEqual([]);
  expect(
    sheet(".ui-a:is(:active, [data-held]) { --press-ink: currentColor; }"),
  ).toHaveLength(1);
});

test("a hover that takes the ground of the chosen one away is named", () => {
  const found = (hover: string) =>
    hoversOverChosen(
      rulesOf(
        `${hover} { background: grey; } .ui-a__row[data-selected] { background: gold; }`,
      ),
    );
  expect(found(".ui-a__item:hover > .ui-a__row:is(a, button)")).toHaveLength(1);
  expect(found("button.ui-a__row:hover")).toHaveLength(1);
  expect(found(".ui-a__row:hover")).toEqual([]);
  expect(found(".ui-a__row:hover:not(:disabled, [data-selected])")).toEqual([]);
});

test("a pressed look that a short tap would not show is named", () => {
  const sheet = (selector: string) =>
    contractProblems(
      new Map([["a.css", `${layerOrder}\n${selector} { opacity: 0.5; }`]]),
    );
  expect(sheet(".ui-a:is(:active, [data-held])")).toEqual([]);
  expect(sheet(".ui-a:active")).toHaveLength(1);
});

test("content that waits until its place is empty is named", () => {
  const sheet = (rules: string) =>
    contractProblems(new Map([["a.css", `${layerOrder}\n${rules}`]]));
  const third = "calc(var(--duration-screen) / 3)";
  expect(
    sheet(
      ".ui-a { transition: opacity var(--duration-screen) var(--ease), translate 1s var(--ease); } .ui-b { transition: opacity var(--fade-in) 400ms; }",
    ),
  ).toEqual([]);
  expect(
    sheet(`.ui-a { transition: opacity ${third} var(--ease) ${third}; }`),
  ).toHaveLength(1);
  expect(
    sheet(`.ui-a { animation: ui-in 240ms var(--ease) ${third} backwards; }`),
  ).toHaveLength(1);
  expect(
    sheet(".ui-a { transition-delay: var(--duration-fade-in); }"),
  ).toHaveLength(1);
});

test("a line that the content could cover or carry away is named", () => {
  const sheet = (rules: string) =>
    contractProblems(
      new Map([
        ["a.tsx", 'import "./a.css";\nconst a = "ui-a ui-lined";'],
        ["a.css", `${layerOrder}\n${rules}`],
      ]),
    );
  const line = "box-shadow: inset 0 0 0 1px var(--color-border);";
  expect(sheet(`.ui-lined::after { ${line} } .ui-radio { ${line} }`)).toEqual(
    [],
  );
  expect(sheet(`.ui-a { ${line} }`)).toHaveLength(1);
  expect(sheet(".ui-a { overflow-y: auto; }")).toHaveLength(1);
  expect(sheet(".ui-a { overflow: clip; }")).toEqual([]);
});

test("a box in the page that keeps a finished scroll is named", () => {
  const sheet = (rules: string) =>
    contractProblems(new Map([["a.css", `${layerOrder}\n${rules}`]]));
  expect(
    sheet(
      ".ui-a { overscroll-behavior: contain auto; } .ui-a { overscroll-behavior-x: contain; } .ui-dialog { overscroll-behavior: contain; }",
    ),
  ).toEqual([]);
  expect(sheet(".ui-a { overscroll-behavior: contain; }")).toHaveLength(1);
  expect(sheet(".ui-a { overscroll-behavior-y: none; }")).toHaveLength(1);
});

test("a sheet that decides by itself what can be marked is named", () => {
  const sheet = (name: string, rules: string) =>
    contractProblems(new Map([[name, `${layerOrder}\n${rules}`]]));
  const none = "{ -webkit-user-select: none; user-select: none; }";
  expect(sheet("base.css", `.ui-chrome ${none}`)).toEqual([]);
  expect(sheet("a.css", `.ui-a[data-swiping] ${none}`)).toEqual([]);
  expect(sheet("a.css", `.ui-a ${none}`)).toHaveLength(1);
});

test("a rule that has the whole page worked out anew is named", () => {
  const sheet = (selector: string) =>
    contractProblems(
      new Map([["a.css", `${layerOrder}\n${selector} { color: red; }`]]),
    );
  expect(sheet(":where(:not(:root))::selection")).toEqual([]);
  expect(sheet(".ui-a ::highlight(ui-a)")).toEqual([]);
  expect(sheet(".ui-a > :nth-child(2)")).toEqual([]);
  expect(sheet(".ui-a > :nth-child(2) > .ui-b")).toEqual([]);
  expect(sheet("::selection")).toHaveLength(1);
  expect(sheet("::highlight(ui-a)")).toHaveLength(1);
  expect(sheet(".ui-a tr:nth-child(n) > :first-child")).toHaveLength(1);
});

test("a scene without a part, a sheet without a scene and a scene that loads a demo are named", () => {
  const parts = new Set(["a", "b"]);
  const problems = (files: Readonly<Record<string, string>>) =>
    sceneProblems(new Map(Object.entries(files)), parts);
  expect(problems({ "a.tsx": 'import "./a.css";', "a.css": "" })).toEqual([]);
  expect(problems({ "c.tsx": "" })).toHaveLength(1);
  expect(problems({ "b.css": "" })).toHaveLength(1);
  expect(problems({ "a.tsx": 'import A from "../demos/a";' })).toHaveLength(1);
  const both = { "a.tsx": "", "b.tsx": "", "a.css": ".pv-one {}" };
  expect(problems({ ...both, "b.css": ".pv-one > i {}" })).toHaveLength(1);
  expect(problems({ ...both, "b.css": ".pv-two {}" })).toEqual([]);
});

test("a selection drawn in a scene has round corners", () => {
  const problems = (body: string) =>
    sceneProblems(
      new Map([
        ["a.tsx", ""],
        ["a.css", `.pv-one { ${body} }`],
      ]),
      new Set(["a"]),
    );
  const ground = "background: var(--color-selection);";
  expect(problems(ground)).toHaveLength(1);
  expect(problems(`border-radius: var(--radius-tag); ${ground}`)).toEqual([]);
});

test("only values from React, Motion and Base UI ask for the client directive", () => {
  expect(needsClientDirective('import { useState } from "react";')).toBe(true);
  expect(
    needsClientDirective('import { type ReactNode, use } from "react";'),
  ).toBe(true);
  expect(
    needsClientDirective('import { Menu } from "@base-ui/react/menu";'),
  ).toBe(true);
  expect(needsClientDirective('import type { Ref } from "react";')).toBe(false);
  expect(needsClientDirective('import { useId } from "react";')).toBe(false);
  expect(needsClientDirective('import { type Ref } from "react";')).toBe(false);
  expect(
    needsClientDirective('import type { LucideIcon } from "lucide-react";'),
  ).toBe(false);
});

test("a part drawn on a server calls nothing of a client file", () => {
  const files = new Map([
    ["card.tsx", 'import { classes } from "./part";\n'],
    ["part.ts", 'import { useNow } from "./now";\n'],
    ["now.ts", '"use client";\n'],
    ["list.tsx", 'import { Row, type rowOf } from "./row";\n'],
    ["row.tsx", '"use client";\n'],
  ]);
  expect(clientCalls("card.tsx", files)).toEqual(["useNow of now.ts"]);
  expect(clientCalls("list.tsx", files)).toEqual([]);
});
