import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { darkOf, grownAlike } from "../skill/scripts/dark-side";
import {
  colour,
  contrast,
  difference,
  oklchOf,
  rgbaOf,
} from "../skill/scripts/theme-colours";

import { plain } from "./token-colours";

const files = [
  "payment-marks",
  "payment-marks-china",
  "payment-marks-japan",
  "payment-marks-us",
  "point-marks",
];
// The brand itself has a version for dark grounds.
const brandsOwn = ["visa", "mastercard", "klarna"];
const whiteByTheBrand = ["visa"];
// Letters on a field: both stay as they are.
const fields = ["jcb", "unionPay", "amex", "shopPay", "dBarai", "iD"];

// A field whose sign is bright, beside which it has to stay deep.
const underBright = new Map([["#004098", "#1752ac"]]);

const page = colour(plain.page, "surface", "dark");

interface Paint {
  readonly light: string;
  readonly dark: string;
}

const marks = files.flatMap((file) =>
  readFileSync(new URL(`../registry/ui/${file}.tsx`, import.meta.url), "utf8")
    .split(/^const (?=\w+: Drawings)/m)
    .slice(1)
    .map((part) => ({
      name: /^\w+/.exec(part)?.[0] ?? "",
      paints: [
        ...part.matchAll(/paint: "(?:light-dark\((#\w+), (#\w+)\)|(#\w+))"/g),
      ].map(([, light, dark, both = ""]): Paint => ({
        light: light ?? both,
        dark: dark ?? both,
      })),
    })),
);

const tonesOf = (colours: readonly string[]) => {
  const tones: string[] = [];
  for (const each of colours)
    if (tones.every((tone) => difference(rgbaOf(tone), rgbaOf(each)) > 0.03))
      tones.push(each);
  return tones.length;
};

const hasHue = (hex: string) => {
  const { lightness, chroma } = oklchOf(rgbaOf(hex));
  return chroma > 0.04 && lightness > 0.32;
};

for (const { name, paints } of marks) {
  test(`${name}: as many tones on dark as on light, and no hue is lost`, () => {
    expect(tonesOf(paints.map(({ dark }) => dark))).toBeGreaterThanOrEqual(
      tonesOf(paints.map(({ light }) => light)),
    );
    if (!whiteByTheBrand.includes(name))
      expect(
        paints.filter(({ light, dark }) => hasHue(light) && !hasHue(dark)),
      ).toEqual([]);
  });

  if (brandsOwn.includes(name)) continue;
  test(`${name}: its colours on dark are those of the method`, () => {
    for (const { light, dark } of paints) {
      if (light === "#fff" || (light === dark && fields.includes(name)))
        continue;
      if (underBright.has(light)) {
        expect(dark).toBe(underBright.get(light) ?? "");
        continue;
      }
      expect([light, dark]).toEqual([
        light,
        darkOf(light, "mark", { dark: [page] }),
      ]);
      expect(contrast(rgbaOf(dark), page)).toBeGreaterThan(3.1);
    }
  });

  test(`${name}: what differs in the light differs in the dark`, () => {
    expect(
      grownAlike(
        paints.map(({ light, dark }) => ({
          name: light,
          light: rgbaOf(light),
          dark: rgbaOf(dark),
        })),
      ),
    ).toEqual([]);
  });
}

test("every mark is read", () => {
  expect(marks.length).toBe(36);
});
