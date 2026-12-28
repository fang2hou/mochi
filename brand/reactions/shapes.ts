import type { Curve, Point } from "../../registry/ui/soft-shape";
import { signs } from "./signs";

export type Sign = keyof typeof signs;
export type Shape = readonly (readonly Point[])[];
export type Warp = (point: Point) => Point;

export const canvas = 128;

// Long lines are cut into pieces, so that a warp bends them too.
const longest = 45;
const curvePieces = 5;

function flattened(path: string): Shape {
  const rings: Point[][] = [];
  let ring: Point[] = [];
  let last: Point = { x: 0, y: 0 };
  const line = (to: Point) => {
    const pieces = Math.max(
      1,
      Math.ceil(Math.hypot(to.x - last.x, to.y - last.y) / longest),
    );
    for (let piece = 1; piece <= pieces; piece++)
      ring.push({
        x: last.x + ((to.x - last.x) * piece) / pieces,
        y: last.y + ((to.y - last.y) * piece) / pieces,
      });
    last = to;
  };
  for (const [, letter = "", rest = ""] of path.matchAll(/([A-Z])([^A-Z]*)/g)) {
    const [a = 0, b = 0, c = 0, d = 0] = [...rest.matchAll(/-?\d+/g)].map(
      Number,
    );
    if (letter === "M") {
      last = { x: a, y: b };
      ring = [last];
      rings.push(ring);
    } else if (letter === "L") line({ x: a, y: b });
    else if (letter === "H") line({ x: a, y: last.y });
    else if (letter === "V") line({ x: last.x, y: a });
    else if (letter === "Z") line(ring[0] ?? last);
    else if (letter === "Q") {
      const from = last;
      for (let piece = 1; piece <= curvePieces; piece++) {
        const t = piece / curvePieces;
        const [u, v, w] = [(1 - t) ** 2, 2 * t * (1 - t), t * t];
        last = {
          x: u * from.x + v * a + w * c,
          y: u * from.y + v * b + w * d,
        };
        ring.push(last);
      }
    } else throw new Error(`${letter} is not known here`);
  }
  return rings;
}

const known = new Map<Sign, Shape>();

export const boxOf = (sign: Sign) => {
  const [left, low, wide, tall] = signs[sign].box;
  return { left, low, wide, tall } as const;
};

// In a square of 1 by 1 that stands on its lower edge, its middle at 0.
export function shapeOf(sign: Sign): Shape {
  const found = known.get(sign);
  if (found !== undefined) return found;
  const { wide, tall } = boxOf(sign);
  const shape = flattened(signs[sign].path).map((ring) =>
    ring.map(({ x, y }) => ({ x: x / wide - 0.5, y: y / tall })),
  );
  known.set(sign, shape);
  return shape;
}

// How long the edge of its strokes is, in ems: 3 for a simple sign, 12 for one that is full of strokes.
export function fullnessOf(sign: Sign): number {
  const { wide, tall } = boxOf(sign);
  const lengths = shapeOf(sign).flatMap((ring) =>
    ring.map((point, index) => {
      const next = ring[(index + 1) % ring.length] ?? point;
      return Math.hypot((next.x - point.x) * wide, (next.y - point.y) * tall);
    }),
  );
  return lengths.reduce((sum, length) => sum + length, 0) / 1000;
}

const pieces = 96;
export const ringOf = (curve: Curve): readonly Point[] =>
  Array.from({ length: pieces }, (_, index) =>
    curve((index * 2 * Math.PI) / pieces),
  );

const number = (value: number) => value.toFixed(2);

export const pathOf = (shape: Shape, warp: Warp = (point) => point): string =>
  shape
    .map(
      (ring) =>
        `M${ring
          .map((point) => {
            const { x, y } = warp(point);
            return `${number(x)} ${number(y)}`;
          })
          .join("L")}Z`,
    )
    .join("");

export interface Stand {
  // The middle of its foot in the picture, whose y goes down.
  readonly x: number;
  readonly y: number;
  readonly wide: number;
  readonly tall: number;
  readonly squash?: number;
  readonly lean?: number;
  // By how much its upper end faces aside, as it does in a bow, in radians.
  readonly bend?: number;
  // The share of its height that stays upright then.
  readonly waist?: number;
  // How much of what it loses in height it gains around; 0.5 is all of it.
  readonly spread?: number;
  // By how much it is rolled over its side, in radians.
  readonly roll?: number;
}

const bendSteps = 24;

// Stands dough of 1 by 1 at its place. It keeps its volume: what it loses in height it gains around.
export function standing({
  x,
  y,
  wide,
  tall,
  squash = 1,
  lean = 0,
  bend = 0,
  waist = 0,
  spread = 0.5,
  roll = 0,
}: Stand): Warp {
  const height = tall * squash;
  const width = wide / squash ** spread;
  const middle = height * 0.46;
  return (point) => {
    let along = 0;
    let up = 0;
    let turn = 0;
    if (bend === 0) up = point.y * height;
    else
      for (let step = 0; step < bendSteps; step++) {
        const share = ((step + 0.5) / bendSteps) * point.y;
        turn = bend * clampedRise(share, waist);
        along += (Math.sin(turn) * point.y * height) / bendSteps;
        up += (Math.cos(turn) * point.y * height) / bendSteps;
      }
    const aside = point.x * width;
    const across = along + aside * Math.cos(turn) + lean * up;
    const above = up - aside * Math.sin(turn);
    if (roll === 0) return { x: x + across, y: y - above };
    const high = above - middle;
    return {
      x: x + across * Math.cos(roll) + high * Math.sin(roll),
      y: y - middle - (high * Math.cos(roll) - across * Math.sin(roll)),
    };
  };
}

function clampedRise(share: number, waist: number): number {
  const over = Math.min(Math.max((share - waist) / (1 - waist), 0), 1);
  return over * (2 - over);
}
