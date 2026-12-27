import {
  bead,
  dough,
  type Flavour,
  flavours,
  painted,
  placed,
  shape,
  shine,
  shining,
  string,
  through,
} from "../parts";
import type { Direction } from "./direction";

const { blue, gold, matcha, sesame, strawberry, white } = flavours;

type Corners = readonly (readonly [number, number])[];

const calm: Corners = [
  [64, 3],
  [100, 6],
  [121, 26],
  [126, 64],
  [122, 102],
  [101, 122],
  [64, 125],
  [27, 122],
  [6, 102],
  [2, 64],
  [7, 26],
  [28, 6],
];
const squeezed: Corners = [
  [64, 14],
  [102, 9],
  [122, 28],
  [119, 64],
  [125, 102],
  [104, 124],
  [64, 122],
  [24, 124],
  [3, 102],
  [9, 64],
  [6, 28],
  [26, 9],
];

const sunk: Corners = [
  [64, 17],
  [98, 20],
  [117, 40],
  [123, 74],
  [126, 106],
  [106, 124],
  [64, 125],
  [22, 124],
  [2, 106],
  [5, 74],
  [11, 40],
  [30, 20],
];

const close = (
  flavour: Flavour,
  form: Corners,
  features: string,
  glint = "M13 38Q16 22 30 15",
) =>
  dough(shape(through(...form)), flavour, 8) +
  shining(glint, 8) +
  painted(flavour.ink, features);

const stroke = 11;
const line = (d: string) => string(d, stroke);
const spark = (x: number, y: number) =>
  placed(
    { x, y },
    '<path d="M0 -20L6 -7L20 -6L9 4L13 18L0 10L-13 18L-9 4L-20 -6L-6 -7Z" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>',
  );
const looking = (x: number) =>
  dough(bead(x, 62, 27), white, 5) +
  painted(blue.ink, bead(x - 7, 55, 16)) +
  painted(shine, bead(x - 13, 48, 5));
// A twisted headband, indigo on white, for somebody who means it.
const headband =
  dough(
    string("M14 37Q58 25 104 34", 20) +
      '<path d="M100 34L117 17L119 33L118 49Z" stroke="currentColor" stroke-width="7" stroke-linejoin="round"/>',
    white,
    4,
  ) +
  painted(
    blue.ink,
    string("M20 42L29 28M40 38L49 24M62 36L71 23M83 38L92 25", 6),
  );

// So close that there is nothing but the face.
export const faces: Direction = {
  kansha: close(
    strawberry,
    sunk,
    placed(
      { x: 62, y: 78, turn: -7 },
      line("M-44 -6Q-29 12 -14 -6") +
        line("M14 -6Q29 12 44 -6") +
        line("M-14 23Q0 36 14 23"),
    ),
    "M17 52Q20 36 34 30",
  ),
  taiouchuu:
    close(
      sesame,
      squeezed,
      bead(38, 73, 13) + bead(90, 73, 13) + line("M46 98Q66 109 84 94"),
    ) + headband,
  mimashita: close(
    blue,
    calm,
    looking(35) + looking(93) + line("M54 104Q64 111 74 104"),
  ),
  ryoukai: close(
    matcha,
    calm,
    bead(36, 58, 14) +
      line("M78 64Q92 44 107 64") +
      line("M42 88Q64 114 86 88"),
  ),
  sugoi: close(
    gold,
    calm,
    spark(35, 54) +
      spark(93, 54) +
      '<path d="M38 84Q64 92 90 84Q92 116 64 116Q36 116 38 84Z"/>',
  ),
};
