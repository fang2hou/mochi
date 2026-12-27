import type { SeenTokens } from "./seen";

export const squircleExtent = 1.85;

const step = 1e-4;
const wideStep = 1e-3;

const pixels = (value: string) => Number.parseFloat(value);

export const isCorner = (name: string) => /^--(surface-)?radius-/.test(name);

const isDrawn = (name: string) =>
  /^--(surface-radius|radius-button)/.test(name);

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
  tokens.find(
    ({ marked, value: plain }) =>
      Math.abs(marked - value) < (plain > 200 ? wideStep : step) * 0.4,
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
