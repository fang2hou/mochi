import { expect, test } from "bun:test";
import {
  fitForms,
  fittingOpen,
  heldUnder,
  isHeldAt,
  type SegmentAsk,
  type SegmentForms,
  wishedLength,
  wishedOpen,
} from "./segment-forms";

const name = (width: number) => ({ width, padding: 8, gaps: 0, gapCount: 0 });
const item = (full: number, short?: number): SegmentForms => ({
  full: name(full),
  short: short === undefined ? undefined : name(short),
});
const ask = (given: Partial<SegmentAsk> = {}): SegmentAsk => ({
  shorten: "auto",
  chosen: 0,
  pointed: -1,
  ...given,
});
const row = [item(90, 40), item(80, 40), item(110, 40), item(60)];
const shown = (open: readonly boolean[]) =>
  open.map((isOpen) => (isOpen ? "F" : "s")).join("");
const openIn = (
  room: number,
  given?: Partial<SegmentAsk>,
  before?: readonly boolean[],
) => shown(fittingOpen(row, ask(given), 0, room, before));
const total = (widths: readonly number[]) =>
  widths.reduce((all, width) => all + width, 0);

test("without room for all of them the names go short together", () => {
  expect(openIn(340)).toBe("FFFF");
  expect(openIn(338)).toBe("sssF");
  expect(openIn(338, { chosen: 2 })).toBe("sssF");
});

test("the names come back a little later than they go", () => {
  const short = [false, false, false, true];
  expect(openIn(341, {}, short)).toBe("sssF");
  expect(openIn(348, {}, short)).toBe("FFFF");
});

test("where the others are short anyway, the chosen name goes last", () => {
  const given = { shorten: "others", chosen: 0 } as const;
  expect(openIn(230, given)).toBe("FssF");
  expect(openIn(228, given)).toBe("sssF");
  expect(openIn(260, { ...given, pointed: 2 })).toBe("ssFF");
  expect(openIn(235, { ...given, pointed: 2 })).toBe("FssF");
});

test("what is pointed at opens, others make room, and without room it stays", () => {
  expect(openIn(268, { pointed: 2 })).toBe("ssFF");
  expect(openIn(200, { pointed: 2 })).toBe("sssF");
});

test("each way of shortening leaves its own names in full", () => {
  const all = (given: Partial<SegmentAsk>) =>
    shown(wishedOpen(row, ask(given)));
  expect(all({ shorten: "others" })).toBe("FssF");
  expect(all({ shorten: "all" })).toBe("sssF");
  expect(all({ shorten: "all", pointed: 1 })).toBe("sFsF");
});

test("short names are equally wide, and so are those in full", () => {
  const names = [item(90, 30), item(110, 40), item(50)];
  const open = [true, false, true];
  const wish = wishedLength(names, open, 4, "equal");
  const { places } = fitForms(names, open, 4, wish, "equal");
  expect(places.map(({ width }) => width)).toEqual([110, 40, 50]);
  expect(wishedLength(names, open, 4, "own")).toBe(188);
});

test("under a resting pointer an item only grows, wherever the way is cut short", () => {
  const names = [item(90, 40), item(80, 30), item(150, 44), item(70, 36)];
  let seed = 5;
  const random = () => (seed = (seed * 48_271) % 2_147_483_647) / 2_147_483_647;
  const fitted = (given: Partial<SegmentAsk>) => {
    const open = wishedOpen(names, ask({ shorten: "others", ...given }));
    const room = wishedLength(names, open, 4, "own");
    const { places } = fitForms(names, open, 4, room, "own");
    return { open, widths: places.map(({ width }) => width) };
  };
  let now: readonly number[] = fitted({}).widths;
  for (let turn = 0; turn < 500; turn++) {
    const pointed = Math.floor(random() * 5) - 1;
    const chosen = Math.floor(random() * 4);
    const wanted = fitted({ pointed, chosen });
    const { widths } =
      pointed < 0 ? wanted : heldUnder(pointed, now, names, wanted);
    if (pointed >= 0) {
      const before = (all: readonly number[]) => total(all.slice(0, pointed));
      const after = (all: readonly number[]) => total(all.slice(pointed + 1));
      expect(before(widths)).toBeLessThanOrEqual(before(now) + 0.02);
      expect(after(widths)).toBeLessThanOrEqual(after(now) + 0.02);
      expect(total(widths)).toBeGreaterThanOrEqual(total(now) - 0.02);
    }
    const share = random();
    now = now.map((width, at) => width + ((widths[at] ?? 0) - width) * share);
  }
});

test("a row is held under a name and not under a button of another kind", () => {
  const names = [item(90, 40), item(60), { ...item(34), isButton: true }];
  const held = [-1, 0, 1, 2].map((pointed) => isHeldAt(names, pointed));
  expect(held).toEqual([false, true, true, false]);
});
