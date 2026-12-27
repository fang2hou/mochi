import { expect, test } from "bun:test";
import { darkOf, grownAlike } from "../skill/scripts/dark-side";
import {
  apart,
  contrast,
  oklchOf,
  rgbaOf,
} from "../skill/scripts/theme-colours";

const page = rgbaOf("#1a1613");
const popover = rgbaOf("#2c2520");
const paper = { dark: [page, popover] } as const;
const onPage = (hex: string) => contrast(rgbaOf(hex), page);

test("a colour keeps its hue and goes no further than it has to", () => {
  for (const hex of ["#9e1618", "#28567e", "#ce2846"]) {
    const dark = rgbaOf(darkOf(hex, "text", paper));
    expect(apart(oklchOf(dark).hue, oklchOf(rgbaOf(hex)).hue)).toBeLessThan(3);
    expect(contrast(dark, popover)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(dark, page)).toBeGreaterThanOrEqual(6);
    expect(contrast(dark, page)).toBeLessThan(6.2);
  }
});

test("orange does not turn brown, nor green dull", () => {
  for (const [hex, least] of [
    ["#985000", 0.755],
    ["#bc670c", 0.755],
    ["#8e5700", 0.755],
    ["#34653c", 0.735],
  ] as const)
    for (const role of ["text", "sign"] as const)
      expect(
        oklchOf(rgbaOf(darkOf(hex, role, paper))).lightness,
      ).toBeGreaterThan(least);
});

test("a coloured line can still be seen", () => {
  for (const hex of ["#fdcba6", "#feb9b1", "#abcdd6"])
    expect(onPage(darkOf(hex, "edge", { dark: [page] }))).toBeGreaterThan(2.15);
});

test("a mark that is seen already stays as it is", () => {
  expect(darkOf("#ff9123", "mark", { dark: [page] })).toBe("#ff9123");
});

test("inks turn round and keep their rank", () => {
  const [strong = 0, middle = 0, quiet = 0] = [
    "#2a241d",
    "#554f46",
    "#746e65",
  ].map((hex) => onPage(darkOf(hex, "text", paper)));
  expect(strong).toBeGreaterThan(middle);
  expect(middle).toBeGreaterThan(quiet);
  expect(quiet).toBeGreaterThanOrEqual(4.5);
});

test("two colours that have grown alike are named", () => {
  const pair = (one: string, other: string) =>
    grownAlike([
      { name: "main", light: rgbaOf("#ce2846"), dark: rgbaOf(one) },
      { name: "danger", light: rgbaOf("#7f172a"), dark: rgbaOf(other) },
    ]).length;
  expect(pair("#ff9fa2", "#f8a8aa")).toBe(1);
  expect(pair("#f75366", "#f6868d")).toBe(0);
});
