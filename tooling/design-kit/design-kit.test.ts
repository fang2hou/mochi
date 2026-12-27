import { expect, test } from "bun:test";
import { Locals } from "./kit/locals";
import { colorNames } from "./kit/palette";
import { scaledPath } from "./kit/paths";
import { lengthNamed, lengthsOf, markedColor } from "./marks";

test("a path in another size keeps its flags and says where it begins", () => {
  expect(scaledPath("m6 9 6 6 6-6", 2)).toBe("M12 18l12 12l12 -12");
  expect(scaledPath("M4 4a2 2 0 01.5.5z", 2)).toBe("M8 8a4 4 0 0 1 1 1z");
});

test("a value is named by the fewest properties that decide on it", () => {
  const locals = new Locals<number>();
  for (const size of ["small", "large"])
    for (const state of ["rest", "hover"])
      locals.note("Part/height", { size, state }, size, 1);
  expect([...locals.settle().keys()]).toEqual([
    "Part/height/small",
    "Part/height/large",
  ]);
});

test("a marked length is found again, and no other one is taken for it", () => {
  const tokens = lengthsOf({
    colors: [],
    goldColors: [],
    shadows: [],
    lengths: [
      { name: "--space-4", value: "8px" },
      { name: "--group-gap", value: "8px" },
    ],
  });
  expect(tokens.map(({ marked }) => lengthNamed(tokens, marked)?.name)).toEqual(
    ["--space-4", "--group-gap"],
  );
  expect(lengthNamed(tokens, 8)).toBeUndefined();
});

test("every colour token has a mark of its own", () => {
  const marks = Array.from({ length: 400 }, (_, index) =>
    markedColor(index).join(),
  );
  expect(new Set(marks).size).toBe(marks.length);
});

test("three tokens that begin alike are a group", () => {
  const names = colorNames([
    "--color-ai",
    "--color-ai-tint",
    "--color-ai-line",
    "--color-row-hover",
  ]);
  expect([...names.values()]).toEqual([
    "color/ai",
    "color/ai/tint",
    "color/ai/line",
    "color/row-hover",
  ]);
});
