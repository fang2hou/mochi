import { leaf } from "./dyes";
import type { Mark } from "./mochi";
import {
  boxOf,
  canvas,
  fullnessOf,
  type Shape,
  shapeOf,
  type Sign,
} from "./shapes";
import { clamp, mix } from "./springs";

const tick: Shape = [
  [
    { x: -0.5, y: 0.52 },
    { x: -0.36, y: 0.66 },
    { x: -0.13, y: 0.36 },
    { x: 0.37, y: 1 },
    { x: 0.5, y: 0.87 },
    { x: -0.11, y: 0 },
  ],
];

// The room for one sign: alone, as one of two beside each other, or in two rows.
const cells = {
  one: { wide: 84, tall: 84 },
  pair: { wide: 47, tall: 80 },
  rows: { wide: 44, tall: 45 },
  three: { wide: 34, tall: 45 },
} as const;
const between = 1.5;
const ruled = 940;

interface Row {
  readonly marks: readonly Mark[];
  readonly tall: number;
}

function rowOf(
  signs: readonly Sign[],
  { wide, tall }: { readonly wide: number; readonly tall: number },
  isBelow: boolean,
): Row {
  const isLatin = signs.every((sign) => /[A-Z]/u.test(sign));
  const across = ((isLatin ? 1.28 : 1) * wide) / ruled;
  const up = tall / ruled;
  let next = 0;
  const marks = signs.map((sign, index): Mark => {
    const box = boxOf(sign);
    // The fuller the sign, the finer its strokes, or they run together.
    const thick = isLatin
      ? 5
      : mix(3, 0.3, clamp((fullnessOf(sign) - 5) / 5.5));
    // Letters are set by their own widths, ideographs and kana in squares.
    const from = isLatin ? next : index * (wide + between) + box.left * across;
    next += box.wide * across + 5;
    return {
      shape: shapeOf(sign),
      from:
        isBelow || signs.length === 1
          ? "mouth"
          : index < signs.length / 2
            ? "left"
            : "right",
      x: from + (box.wide / 2) * across,
      y: -(box.low + box.tall / 2) * up,
      wide: box.wide * across - thick,
      tall: box.tall * up - thick,
      thick,
    };
  });
  const left = Math.min(...marks.map((mark) => mark.x - mark.wide / 2));
  const right = Math.max(...marks.map((mark) => mark.x + mark.wide / 2));
  const top = Math.min(...marks.map((mark) => mark.y - mark.tall / 2));
  const foot = Math.max(...marks.map((mark) => mark.y + mark.tall / 2));
  return {
    marks: marks.map((mark) => ({
      ...mark,
      x: mark.x - (left + right) / 2,
      y: mark.y - top,
    })),
    tall: foot - top,
  };
}

// Sets one or two rows into the true middle of the picture, by their ink. A tick stands for a row of its own.
export function set(rows: readonly string[]): readonly Mark[] {
  const lines = rows.map((row, index): Row => {
    if (row === "✓")
      return {
        marks: [
          {
            shape: tick,
            from: "mouth",
            x: 0,
            y: 15,
            wide: 42,
            tall: 27,
            thick: 5,
            colour: leaf,
          },
        ],
        tall: 30,
      };
    const signs = [...row] as Sign[];
    const cell =
      rows.length > 1
        ? signs.length > 2
          ? cells.three
          : cells.rows
        : signs.length > 2
          ? cells.three
          : signs.length > 1
            ? cells.pair
            : cells.one;
    return rowOf(signs, cell, index > 0);
  });
  const gap = 5;
  const tall =
    lines.reduce((sum, line) => sum + line.tall, 0) + gap * (lines.length - 1);
  let top = (canvas - tall) / 2;
  return lines.flatMap((line) => {
    const from = top;
    top += line.tall + gap;
    return line.marks.map((mark) => ({
      ...mark,
      x: canvas / 2 + mark.x,
      y: from + mark.y,
    }));
  });
}
