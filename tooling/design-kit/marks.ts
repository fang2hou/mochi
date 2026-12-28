import { cornerNames } from "./own";
import type { SeenTokens } from "./seen";

export const squircleExtent = 1.85;

/** How round everything is. The first is the library as it is. */
export const mochiCorners = [6, 8, 10, 12, 14, 16, 16, 16, 16] as const;
export const cornerScales = [
  { name: "Soft", values: [4, 5, 6, 7, 8, 9, 9, 9, 9] },
  { name: "Square", values: [1, 2, 2, 2, 2, 3, 3, 3, 3] },
] as const;

const step = 1e-4;
const wideStep = 1e-3;

const pixels = (value: string) => Number.parseFloat(value);

export const isCorner = (name: string) => /^--(surface-)?radius-/.test(name);

const isDrawn = (name: string) =>
  /^--(surface-radius|radius-button)/.test(name);

/** Which of the corners in `mochiCorners` a token is, or none for a bar. */
export function cornerIndexOf(name: string, value: string): number {
  if (!isCorner(name)) return -1;
  // Several corners are equal here and may differ in another style.
  const role = name.replace(/^.*-/, "").replace("low", "card");
  if (/^(section|card|dialog|sheet)$/.test(role))
    return cornerNames.findIndex((each) => each === role);
  const own = Math.round(
    Number.parseFloat(value) / (isDrawn(name) ? squircleExtent : 1),
  );
  return mochiCorners.findIndex((each) => each === own);
}

export const withCorners = (
  tokens: SeenTokens,
  corners: readonly number[],
): SeenTokens => ({
  ...tokens,
  lengths: tokens.lengths.map(({ name, value }) => {
    const corner = corners[cornerIndexOf(name, value)];
    return corner === undefined
      ? { name, value }
      : {
          name,
          value: `${corner * (isDrawn(name) ? squircleExtent : 1)}px`,
        };
  }),
});

export interface MarkedLength {
  readonly name: string;
  /** The value a designer sees: a corner without the reach a squircle needs in the browser. */
  readonly value: number;
  readonly marked: number;
}

/** Each length a little longer than it is, by an amount of its own that no layout notices. */
export const lengthsOf = ({ lengths }: SeenTokens): readonly MarkedLength[] =>
  lengths.map(({ name, value }, index) => {
    const own = pixels(value) / (isDrawn(name) ? squircleExtent : 1);
    const plain = Math.round(own * 1000) / 1000;
    return {
      name,
      value: plain,
      marked: plain + (index + 1) * (plain > 200 ? wideStep : step),
    };
  });

export const lengthNamed = (
  tokens: readonly MarkedLength[],
  value: number,
): MarkedLength | undefined =>
  tokens.find(({ marked, value: plain }) =>
    // The browser lays a box out in steps of 1/64 px, so a wide one is known by its size alone.
    plain > 200
      ? Math.abs(plain - value) < 0.1
      : Math.abs(marked - value) < step * 0.4,
  );

export const byLength = (tokens: SeenTokens) =>
  `:root{${lengthsOf(tokens)
    .map(
      ({ name, marked }) =>
        `${name}:${isDrawn(name) ? marked * squircleExtent : marked}px!important`,
    )
    .join(";")}}`;

const stepsOf = (index: number) =>
  [index % 12, Math.floor(index / 12) % 12, Math.floor(index / 144)].map(
    (each) => 10 + each * 20,
  );

/** Each colour as one that no other token has. */
export const markedColor = (index: number) =>
  stepsOf(index) as [red: number, green: number, blue: number];

const colorSheet = (
  selector: string,
  names: readonly { readonly name: string }[],
  from: number,
) =>
  `${selector}{${names
    .map(
      ({ name }, index) =>
        `${name}:rgb(${markedColor(from + index).join(" ")})!important`,
    )
    .join(";")}}`;

export const sheetOf = (tokens: SeenTokens) =>
  [
    colorSheet(":root,.dark,.light,[class*='ui-theme-']", tokens.colors, 0),
    colorSheet(
      `.ui-gold-ground,.ui-surface-area[data-tone="accent"]`,
      tokens.goldColors,
      tokens.colors.length,
    ),
    byLength(tokens),
  ].join("\n");
