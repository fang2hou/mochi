import { expect, test } from "bun:test";
import { linesFor, problemsOf, withoutExcused } from "../registry/setup/check";
import { namesOf, type Source, sourceOf } from "../registry/setup/known-names";

const parts: readonly Source[] = [
  sourceOf(
    "ui/tokens.css",
    ":root { --squircle-extent: 1; --color-surface: #fff; --color-accent-ink: #000; --text-note: 13px; --duration-press: 80ms; }",
    "tokens",
  ),
  sourceOf(
    "ui/tailwind.css",
    "@theme { --color-surface: var(--color-surface); --radius-card: 16px; }",
    "tailwind",
  ),
  sourceOf(
    "ui/card.css",
    '.ui-card { background: var(--color-surface); } .ui-card__title {} .ui-card--quiet {} .ui-card[data-tone="accent"] {}',
    "card",
  ),
  sourceOf(
    "ui/card.tsx",
    `export type CardTone = "plain" | "accent";
export interface CardProps {
  readonly tone?: CardTone;
}
export function Card({ tone }: CardProps) {
  return <div className="ui-card" data-tone={tone === "accent" ? "accent" : "plain"} />;
}`,
    "card",
  ),
];

function found(path: string, text: string, others: readonly Source[] = []) {
  const all = [...parts, ...others, sourceOf(path, text)];
  return withoutExcused(
    problemsOf(all, namesOf(all), (from) => from === "./ui/card", []).filter(
      (each) => each.path === path,
    ),
    () => text,
  ).map(({ rule, instead, isHint }) =>
    isHint ? `hint ${rule}` : `${rule}: ${instead}`,
  );
}

test("a class in no sheet is named, with the one that was meant", () => {
  expect(found("a.tsx", '<p className="ui-crad" />')).toEqual([
    "class: ui-card",
  ]);
  expect(found("a.tsx", '<p className="ui-card ui-card--quiet" />')).toEqual(
    [],
  );
  const own = sourceOf("own.css", ".ui-crad { margin: 0; }");
  expect(found("a.tsx", '<p className="ui-crad" />', [own])).toEqual([]);
});

test("a token nobody defines is named, and an old name points at rename", () => {
  expect(found("a.css", ".a { color: var(--color-surfce); }")).toEqual([
    "token: --color-surface",
  ]);
  expect(found("a.css", ".a { color: var(--color-accent); }")[0]).toMatch(
    /^token: --color-accent-ink; `rename`/,
  );
  expect(
    found("a.css", ".a { --mine: 1px; margin: var(--mine) var(--theirs); }"),
  ).toEqual([]);
});

test("a utility of ours that names no token is named, and one of Tailwind is not", () => {
  expect(found("a.tsx", '<p className="hover:bg-surfce/50" />')).toEqual([
    "utility: bg-surface",
  ]);
  expect(
    found("a.tsx", '<p className="bg-surface text-left rounded-card" />'),
  ).toEqual([]);
});

test("a value or a variant a part does not know is named", () => {
  expect(found("a.css", '.ui-card[data-tone="acent"] { margin: 0; }')).toEqual([
    'value: "accent"',
  ]);
  expect(found("a.css", '.ui-card[data-tone="accent"] { margin: 0; }')).toEqual(
    [],
  );
  const card = (tone: string) =>
    `import { Card } from "./ui/card";\n<Card onClick={() => 1} tone="${tone}" />`;
  expect(found("a.tsx", card("loud"))).toEqual(['variant: "plain", "accent"']);
  expect(found("a.tsx", card("plain"))).toEqual([]);
});

test("the insides of a part are its own; its root and what takes a class are not", () => {
  expect(found("a.css", ".a .ui-card__title { margin: 0; }")).toHaveLength(1);
  expect(
    found("a.tsx", '<p className="ui-card__title">Title</p>'),
  ).toHaveLength(1);
  expect(
    found(
      "a.css",
      ".a > .ui-card { margin: 0; } .ui-card__title.mine { margin: 0; } .a:has(.ui-card__title) { margin: 0; }",
    ),
  ).toEqual([]);
});

test("a value by hand is a hint in a project, and an error in a part", () => {
  const css = ".a { font-size: 13px; transition: opacity 80ms; }";
  expect(found("a.css", css)).toEqual(["hint text-size", "hint duration"]);
  const part = sourceOf("ui/b.css", css, "b");
  const all = [...parts, part];
  expect(
    problemsOf(all, namesOf(all), () => false, []).map(({ isHint }) => isHint),
  ).toEqual([false, false]);
  expect(
    found("a.css", ".a { font-size: var(--text-note); margin: 13px; }"),
  ).toEqual([]);
});

test("a comment excuses the line below it, and a line says where and what instead", () => {
  const css = "/* mochi-ok: an old page */\n.a .ui-card__title { margin: 0; }";
  expect(found("a.css", css)).toEqual([]);
  expect(
    linesFor([
      {
        path: "a.css",
        line: 3,
        rule: "class",
        found: "ui-crad is in no sheet",
        instead: "ui-card",
        isHint: false,
      },
    ]),
  ).toEqual([
    "a.css:3  class  ui-crad is in no sheet → ui-card",
    "1 error, 0 hints",
  ]);
});

test("a name that only a later mochi has says that the copy is older", () => {
  const text = ".a { font-size: var(--text-body); }";
  const all = [
    ...parts,
    sourceOf("ui/fonts.css", ":root { --font-body: Outfit; }", "fonts"),
    sourceOf("a.css", text),
  ];
  const instead = (today: readonly string[]) =>
    problemsOf(all, namesOf(all, today), () => false, []).map(
      (each) => each.instead,
    );
  expect(instead(["--text-body"])[0]).toStartWith("this copy is older");
  expect(instead([])[0]).not.toStartWith("this copy is older");
});
