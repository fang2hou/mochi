import { expect, test } from "bun:test";
import { join } from "node:path";
import { rulesOf } from "./registry-contracts";

const roots = rulesOf(
  await Bun.file(join(import.meta.dir, "../registry/ui/tokens.css")).text(),
).filter(({ selector }) => /(?:^|,\s*):root/.test(selector));

const stepsOf = (prefix: string, isTouch: boolean) =>
  new Map(
    roots
      .filter(
        ({ around }) =>
          around.some((each) => each.includes("pointer: coarse")) === isTouch,
      )
      .flatMap(({ body }) => [
        ...body.matchAll(new RegExp(`--${prefix}-(\\w+): ([\\d.]+)px`, "g")),
      ])
      .map(([, name = "", size]) => [name, Number(size)] as const),
  );

const growthOf = (prefix: string) => {
  const touch = stepsOf(prefix, true);
  return [...stepsOf(prefix, false)].map(
    ([name, size]) => (touch.get(name) ?? size) / size,
  );
};

test("two texts keep their relation on every screen", () => {
  const growth = growthOf("text");
  expect(growth).toHaveLength(10);
  expect(Math.max(...growth) / Math.min(...growth)).toBeLessThan(1.021);
});

test("a line grows with its letters", () => {
  const growth = growthOf("leading");
  expect(growth).toHaveLength(9);
  for (const each of growth)
    expect(Math.abs(each / (16 / 14) - 1)).toBeLessThan(0.025);
});

test("a field has 16 px under a finger", () => {
  expect(stepsOf("text", true).get("body")).toBe(16);
});
