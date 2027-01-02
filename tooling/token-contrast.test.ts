import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { grownAlike } from "../skill/scripts/dark-side";
import {
  colour,
  contrast,
  distance,
  edges,
  goldEdges,
  goldLetters,
  hexOfOklch,
  leastForEdges,
  leastForLetters,
  letters,
  oklabOf,
  over,
  rgbaOf,
  type Rgba,
  sides,
  tooLow,
} from "../skill/scripts/theme-colours";
import { looks, plain } from "./token-colours";

// Each group holds what stands side by side and is told apart by its colour.
const roles = ["danger", "warning", "success", "ai"];
const groups = [
  ["accent-ink", ...roles],
  ["accent-ink", "danger-solid"],
  ["accent-tint", ...roles.map((role) => `${role}-tint`)],
  ["danger-sign", "warning-sign", "success-sign", "ai-strong"],
  ["danger-line", "warning-line", "ai-line"],
];

// The grounds of lines that go and come, and how much of its sign each has where a word changed.
const codeGrounds = [
  ...readFileSync(
    join(import.meta.dirname, "../registry/ui/code-changes.css"),
    "utf8",
  ).matchAll(
    /color-mix\(\s*in oklab,\s*var\(--color-([\w-]+)\) (\d+)%,\s*var\(--color-([\w-]+)\)/g,
  ),
].map(
  ([, sign = "", share, line = ""]) =>
    [line, sign, Number(share) / 100] as const,
);
const codeInks = [
  "text",
  ...["comment", "keyword", "string", "constant", "name"].map(
    (kind) => `code-${kind}`,
  ),
];

function mixed(sign: Rgba, ground: Rgba, share: number): Rgba {
  const [one, other] = [oklabOf(sign), oklabOf(ground)];
  const [lightness = 0, a = 0, b = 0] = one.map(
    (each, at) => each * share + (other[at] ?? 0) * (1 - share),
  );
  const hue = (Math.atan2(b, a) * 180) / Math.PI;
  return rgbaOf(hexOfOklch({ lightness, chroma: Math.hypot(a, b), hue }));
}

test("the grounds of changed code are found", () => {
  expect(codeGrounds.length).toBe(2);
});

for (const { name, onPage, onGold, inGold } of looks) {
  test(`${name}: what differs in the light differs in the dark`, () => {
    for (const group of groups)
      expect(
        grownAlike(
          group.map((token) => ({
            name: token,
            light: colour(onPage, token, "light"),
            dark: colour(onPage, token, "dark"),
          })),
        ),
      ).toEqual([]);
  });

  test(`${name}: the chosen row is not taken for the one under the pointer`, () => {
    for (const hover of ["row-hover", "list-hover"])
      expect(
        distance(
          colour(onPage, "accent-tint", "light"),
          colour(onPage, hover, "light"),
        ),
      ).toBeGreaterThan(0.03);
  });

  for (const side of sides) {
    test(`${name}: letters can be read, ${side}`, () => {
      expect(tooLow(onPage, letters, side, leastForLetters)).toEqual([]);
    });
    test(`${name}: edges can be seen, ${side}`, () => {
      expect(tooLow(onPage, edges, side, leastForEdges)).toEqual([]);
    });
  }

  test(`${name}: code can be read where lines and words go and come`, () => {
    for (const side of sides)
      for (const [line, sign, share] of codeGrounds) {
        const ground = colour(onPage, line, side);
        const word = mixed(colour(onPage, sign, side), ground, share);
        const read = (ink: string, on: Rgba) =>
          contrast(colour(onPage, ink, side), on);
        for (const ink of codeInks)
          expect(
            read(ink, ground),
            `${ink} on ${line}, ${side}`,
          ).toBeGreaterThanOrEqual(leastForLetters);
        expect(read("text", word)).toBeGreaterThanOrEqual(leastForLetters);
      }
  });

  test(`${name}: letters can be read on gold, dark`, () => {
    expect(tooLow(inGold, goldLetters, "dark", leastForLetters)).toEqual([]);
    expect(tooLow(inGold, goldEdges, "dark", leastForEdges)).toEqual([]);
  });

  // The head of a strong notice is a dark piece on either side, so its letters and its signs are those of the dark.
  test(`${name}: a strong notice can be read`, () => {
    for (const side of sides)
      for (const plate of ["warning-deep", "danger-deep"]) {
        const ground = colour(onPage, plate, side);
        const on = (token: string) =>
          contrast(colour(onPage, token, "dark"), ground);
        for (const ink of ["text-strong", "text", "text-2"])
          expect(on(ink)).toBeGreaterThanOrEqual(leastForLetters);
        expect(on("accent-ink")).toBeGreaterThanOrEqual(leastForEdges);
      }
    expect(
      Math.min(
        ...sides.map((side) =>
          contrast(
            colour(onPage, "warning-sign", "dark"),
            colour(onPage, "warning-deep", side),
          ),
        ),
      ),
    ).toBeGreaterThanOrEqual(leastForEdges);
  });

  // A word changes its ink while the edge of the thumb goes over it, and is half on either ground when it is half way.
  test(`${name}: a word can be made out while the thumb passes it`, () => {
    for (const side of sides)
      for (const tokens of [onPage, inGold]) {
        const seen = (token: string) =>
          over(colour(tokens, token, side), colour(tokens, "surface", side));
        const [red, green, blue] = colour(tokens, "on-thumb", side);
        const half = over([red, green, blue, 0.5], seen("text-2"));
        for (const ground of ["track", "thumb"])
          expect(contrast(half, seen(ground))).toBeGreaterThan(2.6);
      }
  });

  test(`${name}: a gold ground changes nothing in the light`, () => {
    for (const [token, { light }] of onGold)
      expect([token, light]).toEqual([token, onPage.get(token)?.light ?? ""]);
    expect(onGold.size).toBeGreaterThan(0);
  });

  test(`${name}: every colour has its value`, () => {
    expect([...onPage.keys()]).toEqual([...plain.page.keys()]);
  });
}
