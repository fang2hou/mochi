import { expect, test } from "bun:test";
import { grownAlike } from "../skill/scripts/dark-side";
import {
  colour,
  contrast,
  distance,
  edges,
  goldEdges,
  goldLetters,
  leastForEdges,
  leastForLetters,
  letters,
  over,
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
        for (const ink of ["text-strong", "text"])
          expect(on(ink)).toBeGreaterThanOrEqual(leastForLetters);
        for (const edge of ["accent-ink", "text-2"])
          expect(on(edge)).toBeGreaterThanOrEqual(leastForEdges);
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
