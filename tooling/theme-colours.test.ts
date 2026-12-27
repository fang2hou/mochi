import { expect, test } from "bun:test";
import {
  colour,
  type Decisions,
  difference,
  edges,
  goldEdges,
  goldLetters,
  inkAndGold,
  leastBetweenSeries,
  leastDifference,
  leastForEdges,
  leastForLetters,
  letters,
  sides,
  themeOf,
  tooLow,
} from "../skill/scripts/theme-colours";
import { looks, plain } from "./token-colours";

test("ink and gold come out as they are", () => {
  const { page, gold, effects } = themeOf(plain, inkAndGold);
  expect([...page]).toEqual([...plain.page]);
  for (const [name, value] of plain.gold)
    expect([name, gold.get(name)?.dark]).toEqual([name, value.dark]);
  expect(effects).toEqual(plain.effects);
});

const awkward: Readonly<Record<string, Decisions>> = {
  "pale yellow": { main: "#fff6b0", highlight: "#fffbe0", warmth: 1 },
  "pure blue": { main: "#0000ff", warmth: -1 },
  "near black": { main: "#020202", highlight: "#000000", warmth: 0 },
  "neon green": { main: "#39ff14", highlight: "#39ff14", warmth: 0.5 },
  grey: { main: "#808080", warmth: 0 },
  white: { main: "#ffffff", highlight: "#ffffff", warmth: -1 },
  "pure red": { main: "#ff0000", highlight: "#00ffff", warmth: 1 },
};

for (const [name, decisions] of Object.entries(awkward))
  test(`${name} gives a theme that can be read`, () => {
    const { page, gold } = themeOf(plain, decisions);
    const inGold = new Map([...page, ...gold]);
    for (const side of sides) {
      expect(tooLow(page, letters, side, leastForLetters)).toEqual([]);
      expect(tooLow(page, edges, side, leastForEdges)).toEqual([]);
    }
    expect(tooLow(inGold, goldLetters, "dark", leastForLetters)).toEqual([]);
    expect(tooLow(inGold, goldEdges, "dark", leastForEdges)).toEqual([]);
  });

// Also for eyes that do not tell red from green. An ink stands apart by having no hue at all.
test("the button that deletes is not taken for a main button with a colour", () => {
  const coloured = [
    ...looks.filter(({ name }) =>
      ["technology", "strawberry", "matcha"].includes(name),
    ),
    ...["#c8102e", "#2e7d32", "#e0592a", "#8a1f5c"].map((main) => ({
      name: main,
      onPage: themeOf(plain, { main, warmth: 0 }).page,
    })),
  ];
  for (const { name, onPage } of coloured)
    for (const side of sides)
      expect([
        name,
        side,
        difference(
          colour(onPage, "accent-ink", side),
          colour(onPage, "danger-solid", side),
        ) >= leastDifference,
      ]).toEqual([name, side, true]);
  expect(coloured.length).toBe(7);
});

test("in the dark every eye tells warning and success from a main colour", () => {
  for (const { name, onPage } of looks)
    for (const role of ["warning", "success"])
      expect([
        name,
        role,
        difference(
          colour(onPage, "accent-ink", "dark"),
          colour(onPage, role, "dark"),
        ) >= 0.06,
      ]).toEqual([name, role, true]);
});

test("beside a red main colour the days off leave red to danger", () => {
  for (const main of ["#d02a47", "#c8102e", "#ff0000"]) {
    const { page } = themeOf(plain, { main, warmth: 0.5 });
    for (const side of sides)
      expect(colour(page, "day-off", side)).toEqual(
        colour(page, "text-3", side),
      );
  }
});

test("every eye tells the series of a chart apart", () => {
  for (const { name, onPage } of looks)
    for (const side of sides) {
      const series = [1, 2, 3, 4, 5].map((each) =>
        colour(onPage, `series-${each}`, side),
      );
      const alike = series.flatMap((one, at) =>
        series
          .slice(at + 1)
          .filter((other) => difference(one, other) < leastBetweenSeries),
      );
      expect([name, side, alike]).toEqual([name, side, []]);
    }
});
