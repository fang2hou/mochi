import { cornerNames, type Style } from "../own";
import type { Palette } from "./palette";
import type { Script } from "./script";

const sides = ["light", "dark"] as const;

/** What a designer changes, by the token whose place it has in the library. */
export const colorInputs = {
  main: [
    "color/accent/ink",
    "What one acts with: the main button, what is switched on, the ring of the focus.",
  ],
  highlight: [
    "color/accent/fill",
    "What is looked at next. The ground of a chosen row is worked out from it.",
  ],
  ground: ["color/desk", "The page behind everything."],
  surface: ["color/surface", "Cards, dialogs and fields on the page."],
  line: ["color/border", "The line around a card or a field."],
  text: [
    "color/text/strong",
    "Titles; quieter letters are worked out from it.",
  ],
} as const;

export const inputNames = sides.flatMap((side) =>
  Object.keys(colorInputs).map((name) => `${side}/${name}`),
);

export type StyleIds = ReadonlyMap<string, string>;

const cornerWords: Readonly<Record<(typeof cornerNames)[number], string>> = {
  tag: "Badges and the smallest buttons.",
  compact: "Buttons of 28 px.",
  button: "Buttons and tools.",
  inside: "Blocks, large fields and option cards inside a card.",
  control: "Fields, menus and grouped buttons.",
  section: "A part of a page.",
  card: "Cards.",
  dialog: "Dialogs.",
  sheet: "The largest grounds.",
};

export interface StyleValue {
  readonly name: string;
  readonly type: "color" | "number" | "string";
  readonly values: readonly (string | number)[];
  readonly about: string;
  readonly scopes: readonly string[];
}

/** The first collection: a mode for each style, a value for each thing one may decide. */
export function styleValues(
  palette: Palette,
  styles: readonly Style[],
): readonly StyleValue[] {
  const of = (
    name: string,
    type: StyleValue["type"],
    about: string,
    scopes: readonly string[],
    value: (style: Style, index: number) => string | number,
  ): StyleValue => ({ name, type, about, scopes, values: styles.map(value) });
  return [
    ...sides.flatMap((side) =>
      Object.entries(colorInputs).map(([name, [token, about]]) =>
        of(
          `${side}/${name}`,
          "color",
          about,
          [],
          (_, index) => palette.ownValues(side, token)[index] ?? "",
        ),
      ),
    ),
    ...cornerNames.map((name, index) =>
      of(
        `corner/${name}`,
        "number",
        cornerWords[name],
        [],
        ({ corners }) => corners[index] ?? 0,
      ),
    ),
    of("line/thin", "number", "Lines at rest.", [], ({ line }) => line),
    of(
      "line/strong",
      "number",
      "The line of a field one types in, or whose value is wrong.",
      [],
      ({ strongLine }) => strongLine,
    ),
    of(
      "shadow/drop",
      "number",
      "How far below a menu or a dialog its shadow lies.",
      [],
      ({ shadow }) => shadow.drop,
    ),
    of(
      "shadow/blur",
      "number",
      "How soft that shadow is. Both at 0: no shadow.",
      [],
      ({ shadow }) => shadow.blur,
    ),
    of(
      "type/reading",
      "string",
      "The font of everything one reads and presses.",
      [],
      ({ reading }) => reading,
    ),
    of(
      "type/figures",
      "string",
      "The font of large figures.",
      [],
      ({ figures }) => figures,
    ),
    of(
      "type/code",
      "string",
      "The font of code. The site takes that of the system: Menlo on a Mac, Consolas on Windows.",
      [],
      ({ code }) => code,
    ),
  ];
}

export function writeStyle(
  script: Script,
  palette: Palette,
  styles: readonly Style[],
): { readonly id: string; readonly ids: StyleIds } {
  const titles = styles.map(({ title }) => title);
  const id = script.collection("Style", titles);
  return {
    id,
    ids: new Map(
      styleValues(palette, styles).map(
        ({ name, type, values, about, scopes }) => [
          name,
          script.variable(
            {
              collection: id,
              name,
              type,
              values: Object.fromEntries(
                titles.map((title, index) => [title, values[index]]),
              ),
            },
            { description: about, scopes },
          ),
        ],
      ),
    ),
  };
}
