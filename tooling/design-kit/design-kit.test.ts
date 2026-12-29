import { shownAtFirst } from "./kit/components";
import type { SeenLayer } from "./seen";
import { expect, test } from "bun:test";
import {
  cornersApart,
  drawnRadius,
  smoothedOutline,
  smoothing,
  squircleOutline,
} from "./kit/corner";
import { colorOf } from "./kit/colors";
import { followed, ruleFor } from "./kit/follow";
import { Locals } from "./kit/locals";
import { inDensities } from "./kit/measures";
import { colorNames, Palette } from "./kit/palette";
import { closedPath, movedPath, scaledPath } from "./kit/paths";
import { cornersOf } from "./kit/drawn";
import { Script } from "./kit/script";
import { lengthNamed, lengthsOf, markedColor } from "./marks";
import { looks } from "./open-stage";
import { decisionsOf } from "./own";
import { gradientOf } from "./stage/values";

test("a path in another size keeps its flags and says where it begins", () => {
  expect(scaledPath("m6 9 6 6 6-6", 2)).toBe("M12 18l12 12l12 -12");
  expect(scaledPath("M4 4a2 2 0 01.5.5z", 2)).toBe("M8 8a4 4 0 0 1 1 1z");
});

test("a path is where its place on the page puts it", () => {
  expect(movedPath("M2 0V10", [2, 0, 0, 0.5, 3, 4])).toBe("M7 4L7 9");
});

test("every piece of an area is closed, also one the drawing leaves open", () => {
  expect(closedPath("m1 1h2v2zM5 5L6 6L5 7")).toBe(
    "M1 1L3 1L3 3ZM5 5L6 6L5 7Z",
  );
});

test("layers are made in the step of the one around them, and counted all the same", () => {
  const script = new Script();
  const outer = script.create({ type: "frame" });
  const inner = script.create({ type: "frame", parent: outer });
  script.create({ type: "text", parent: inner });
  expect(script.create({ type: "text", parent: outer })).toBe(outer + 3);
  const [step, ...others] = script.steps();
  expect(others).toEqual([]);
  expect(step?.expected).toEqual([2, 3, 4, 5]);
  expect(step?.params).toMatchObject({
    children: [{ children: [{ type: "text" }] }, { type: "text" }],
  });
});

test("two corners on a side too short for them give way alike", () => {
  const ground = {
    background: undefined,
    shade: undefined,
    line: undefined,
    outerLine: undefined,
    shadow: undefined,
    radius: 30,
    corners: [30, 30, 0, 0],
    isSquircle: false,
  };
  const layer = {
    name: "sheet",
    box: [0, 0, 40, 100],
    width: "fixed",
    height: "fixed",
    opacity: 1,
    clips: false,
    children: [],
    ground,
  } as const;
  expect(cornersOf(layer)).toEqual([20, 20, 0, 0]);
});

test("a colour in oklab is the one a screen shows", () => {
  const { red, green, blue, alpha } = colorOf("oklab(1 0 0 / 0.5)");
  expect([red, green, blue].map(Math.round)).toEqual([255, 255, 255]);
  expect(alpha).toBe(0.5);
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

// A radius as the browser has it, and the box: a button, a card, a sheet, a field and a swatch too low for theirs.
const boxes = [
  [18.5, 120, 36],
  [62.9, 400, 200],
  [85.1, 800, 600],
  [25.9, 320, 40],
  [85.1, 88, 88],
] as const;

test("a corner lies less than a quarter of a pixel beside that of the browser", () => {
  for (const [css, width, height] of boxes) {
    const drawn = drawnRadius(css, width, height);
    expect(
      cornersApart(
        squircleOutline(css, width, height),
        smoothedOutline(drawn, smoothing, width, height),
      ),
    ).toBeLessThan(0.25);
  }
});

test("the measure for corners sees the wrong smoothing, and a radius the box has no room for", () => {
  const off = (index: number, radius: number, smooth: number) => {
    const [css, width, height] = boxes[index] ?? boxes[0];
    return cornersApart(
      squircleOutline(css, width, height),
      smoothedOutline(radius, smooth, width, height),
    );
  };
  expect(off(2, 85.1 / 1.85, 0.6)).toBeGreaterThan(0.5);
  expect(off(3, 25.9 / 1.85, 0.6)).toBeGreaterThan(0.5);
  expect(off(4, 85.1 / 1.85, 0.6)).toBeGreaterThan(0.5);
});

test("a rule gives the first style exactly and follows the others", () => {
  const inputs = new Map([
    ["main", ["#204060", "#802040", "#208040"]],
    ["ground", ["#f0f0f0", "#f8f0e8", "#e8f0f8"]],
  ]);
  // Half way between the main colour and white.
  const samples = ["#90a0b0", "#c090a0", "#90c0a0"];
  const rule = ruleFor(samples, inputs);
  for (const [index, sample] of samples.entries()) {
    const made = followed(rule, (name) => inputs.get(name)?.[index] ?? "");
    const apart = [1, 3, 5].map((at) =>
      Math.abs(
        Number.parseInt(made.slice(at, at + 2), 16) -
          Number.parseInt(sample.slice(at, at + 2), 16),
      ),
    );
    expect(Math.max(...apart)).toBeLessThanOrEqual(index === 0 ? 1 : 3);
  }
});

test("what deletes keeps its colour, even where it is that of the main button", () => {
  const seen = looks.map((_, index) => {
    const main = `rgb(${120 + index} 30 ${index * 5})`;
    const value = (name: string) =>
      /accent-ink|danger/.test(name) ? main : `rgb(${index} ${index} ${index})`;
    return {
      goldColors: [],
      lengths: [],
      shadows: [],
      colors: [
        "accent-ink",
        "accent-fill",
        "accent-tint",
        "text",
        "text-strong",
        "text-2",
        "desk",
        "surface",
        "border",
        "danger-solid",
        "switch",
      ].map((name) => ({ name: `--color-${name}`, value: value(name) })),
    };
  });
  const rules = new Palette(seen).rules();
  expect(rules.get("light/color/accent/ink")).toEqual({
    kind: "same",
    as: "input light/main",
  });
  expect(rules.get("light/color/danger-solid")?.kind).toBe("fixed");
  expect(rules.get("dark/color/switch")).toMatchObject({
    from: "input dark/main",
  });
});

test("a compact control loses what a roomy one gains", () => {
  expect(inDensities("control", 36)).toEqual([36, 32, 40]);
  expect(inDensities("control", 20)).toEqual([20, 18, 22]);
  expect(inDensities("room", 16)).toEqual([16, 12, 20]);
});

test("three decisions are read, and anything else is refused", () => {
  expect(decisionsOf(["#1f6f78", "#f6c98a", " -0.5"])).toEqual({
    main: "#1f6f78",
    highlight: "#f6c98a",
    warmth: -0.5,
  });
  expect(() => decisionsOf(["teal", "#f6c98a", "0"])).toThrow();
  expect(() => decisionsOf(["#1f6f78", "#f6c98a", "2"])).toThrow();
  expect(() => decisionsOf(["#1f6f78", "#f6c98a"])).toThrow();
});

test("what is optional is there at first where it has a row, or where nothing else is", () => {
  const layer = (own: object, children: readonly unknown[] = []) =>
    ({ children, ...own }) as unknown as SeenLayer;
  const title = layer({ text: {}, shownProperty: "show title" });
  const close = layer({ shownProperty: "close" });
  expect(shownAtFirst([layer({}, [title, close, layer({})])])).toEqual([
    "show title",
  ]);
  expect(shownAtFirst([layer({}, [title, layer({ text: {} })])])).toEqual([]);
  const column = { layout: { direction: "vertical" } };
  const rows = [
    layer({ text: {} }),
    layer({ text: {}, shownProperty: "note" }),
  ];
  expect(shownAtFirst([layer(column, rows)])).toEqual(["note"]);
});

test("a gradient towards a corner has its middle in the two others, whatever the size", () => {
  for (const [width, height] of [
    [128, 44],
    [44, 128],
  ] as const) {
    const drawn = gradientOf(
      "linear-gradient(to top right, rgb(0, 0, 0), rgb(255, 0, 0))",
      width,
      height,
    );
    if (drawn === undefined) throw new Error("No gradient");
    const [x, y] = drawn.from;
    const [a, b] = [drawn.to[0] - x, drawn.to[1] - y];
    const shareAt = (u: number, v: number) =>
      ((u - x) * a + (v - y) * b) / (a * a + b * b);
    expect(shareAt(0, 0)).toBeCloseTo(0.5);
    expect(shareAt(1, 1)).toBeCloseTo(0.5);
    expect(shareAt(0, 1)).toBeCloseTo(0);
    expect(shareAt(1, 0)).toBeCloseTo(1);
  }
});
