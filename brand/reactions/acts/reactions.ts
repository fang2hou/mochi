import {
  dough,
  type Flavour,
  flavours,
  glinting,
  painted,
  placed,
  shape,
  type Sign,
  sign,
  through,
  within,
} from "../parts";
import { confirming, marvelling, saluting, thanking, working } from "./acts";

export interface Frame {
  readonly art: string;
  // In hundredths of a second, as a GIF counts.
  readonly hold: number;
}

export interface Reaction {
  readonly name: string;
  readonly word: string;
  // The first one is also the still picture.
  readonly alone: readonly Frame[];
  readonly spoken: readonly Frame[];
}

const box = shape(
  through(
    [64, 1],
    [104, 3],
    [123, 16],
    [127, 64],
    [123, 112],
    [104, 125],
    [64, 127],
    [24, 125],
    [5, 112],
    [1, 64],
    [5, 16],
    [24, 3],
  ),
);

const { blue, gold, matcha, strawberry } = flavours;

// The word in puffy signs over the act, on the deep tone of its flavour. The act stands before the word.
function speaking(
  flavour: Flavour,
  [first, second]: readonly [Sign, Sign],
  act: string,
): string {
  const word =
    sign(first, { x: 10, y: 8, wide: 52, tall: 54 }) +
    sign(second, { x: 66, y: 8, wide: 52, tall: 54 });
  return (
    painted(flavour.ink, box) +
    dough(word, flavour, 3) +
    glinting(word) +
    within("box", box, act)
  );
}

const low = (act: string, x = 64, size = 0.72, y = 47) =>
  placed({ x: x - 64 * size, y, wide: size }, act);

const still = (art: string): readonly Frame[] => [{ art, hold: 0 }];

const beats = [
  { left: 18, right: 0, sweat: 0, hold: 10 },
  { left: 8, right: 8, sweat: 2, hold: 5 },
  { left: 0, right: 18, sweat: 4, hold: 10 },
  { left: 8, right: 8, sweat: 1, hold: 5 },
] as const;

const lights = [
  { turn: 0, far: 63, up: 0, hold: 16 },
  { turn: 6.4, far: 59, up: -2, hold: 12 },
  { turn: 12.9, far: 63, up: 2, hold: 16 },
  { turn: 19.3, far: 59, up: -1, hold: 12 },
] as const;

const lid = painted(
  flavours.white.dough,
  sign("中", { x: 41, y: 82, wide: 46, tall: 39 }),
);

export const reactions: readonly Reaction[] = [
  {
    name: "mochi-kansha",
    word: "感謝",
    alone: still(thanking),
    spoken: still(
      speaking(strawberry, ["感", "謝"], low(thanking, 64, 0.66, 55)),
    ),
  },
  {
    name: "mochi-taiouchuu",
    word: "対応中",
    alone: beats.map(({ left, right, sweat, hold }) => ({
      art: working(left, right, sweat),
      hold,
    })),
    spoken: beats.map(({ left, right, sweat, hold }) => ({
      art: speaking(
        gold,
        ["対", "応"],
        low(working(left, right, sweat, lid), 64, 0.68, 44),
      ),
      hold,
    })),
  },
  {
    name: "mochi-kakunin",
    word: "確認しました",
    alone: still(confirming(76)),
    spoken: still(
      speaking(blue, ["確", "認"], low(confirming(63), 64, 0.66, 59)),
    ),
  },
  {
    name: "mochi-ryoukai",
    word: "了解です",
    alone: still(saluting),
    spoken: still(speaking(matcha, ["了", "解"], low(saluting, 66, 0.74, 50))),
  },
  {
    name: "mochi-saikou",
    word: "最高です",
    alone: lights.map(({ turn, far, up, hold }) => ({
      art: marvelling(turn, far, up),
      hold,
    })),
    spoken: lights.map(({ turn, far, up, hold }) => ({
      art: speaking(
        gold,
        ["最", "高"],
        low(marvelling(turn, far, up), 64, 0.62, 52),
      ),
      hold,
    })),
  },
];
