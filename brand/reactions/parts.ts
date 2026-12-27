import {
  type Curve,
  mochi,
  mochiHeight,
  mochiWidth,
  oval,
  type Oval,
  pathOf,
  type Point,
} from "../../registry/ui/soft-shape";
import { signs } from "./signs";

export const canvas = 128;
export const ink = "#362717";
export const paper = "#ffffff";

export interface Flavour {
  readonly dough: string;
  readonly shade: string;
  readonly rim: string;
}

// The rice cake and the doughs of the themes, each with a rim that holds it on white.
export const flavours = {
  plain: { dough: "#fffcf5", shade: "#ecdfc6", rim: "#7d5c33" },
  honey: { dough: "#fad47c", shade: "#e9b248", rim: "#8a5a12" },
  matcha: { dough: "#a9c96a", shade: "#8aad49", rim: "#48651d" },
  strawberry: { dough: "#ffd3d9", shade: "#f5abb7", rim: "#a8405a" },
  soda: { dough: "#d6e8fb", shade: "#aecbec", rim: "#3f6596" },
} as const satisfies Record<string, Flavour>;

export const rim = 5;
const bodyPieces = 40;
const smallPieces = 20;

const number = (value: number) => Number(value.toFixed(2)).toString();

export const at = (x: number, y: number, art: string, turn = 0) =>
  `<g transform="translate(${number(x)} ${number(y)})${turn === 0 ? "" : ` rotate(${number(turn)})`}">${art}</g>`;

export const filled = (d: string, fill: string) =>
  `<path d="${d}" fill="${fill}"/>`;

export const line = (d: string, colour: string, width: number) =>
  `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${number(width)}" stroke-linecap="round" stroke-linejoin="round"/>`;

// The same thing twice, the lower one as the rim of the upper one.
const rimmed = (d: string, fill: string, colour: string, width: number) =>
  `<path d="${d}" fill="${fill}" stroke="${colour}" stroke-width="${number(width * 2)}" stroke-linejoin="round" paint-order="stroke"/>`;

export const thing = (d: string, fill: string, colour: string, width = rim) =>
  rimmed(d, fill, colour, width);

export interface Stand {
  readonly x: number;
  readonly foot: number;
  readonly wide: number;
  readonly tall: number;
}

export const standing =
  ({ x, foot, wide, tall }: Stand): Curve =>
  (turn) => {
    const point = mochi({
      wide: wide / mochiWidth,
      tall: tall / mochiHeight,
      out: 0,
    })(turn);
    return { x: point.x - mochiWidth / 2 + x, y: point.y - mochiHeight + foot };
  };

// A closed curve through points of one's own, evenly many for each.
export const through = (...points: readonly (readonly [number, number])[]) => {
  const curve: Curve = (turn) => {
    const [x, y] = points[
      Math.round((turn * points.length) / (2 * Math.PI)) % points.length
    ] ?? [0, 0];
    return { x, y };
  };
  return pathOf(curve, points.length);
};

let clips = 0;

export function within(d: string, art: string): string {
  const id = `c${clips++}`;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${art}</g>`;
}

// Dough with its shade at the foot: all of it in the shade, and the same form a little higher in the light.
export function dough(
  d: string,
  { dough: light, shade, rim: edge }: Flavour,
  lift = 7,
): string {
  return (
    rimmed(d, shade, edge, rim) + within(d, at(0, -lift, filled(d, light)))
  );
}

export const body = (stand: Stand, flavour: Flavour) =>
  dough(pathOf(standing(stand), bodyPieces), flavour, stand.tall * 0.12);

// Dough that was pulled into a string.
export const rope = (
  d: string,
  width: number,
  { dough: light, shade, rim: edge }: Flavour,
) =>
  line(d, edge, width + rim * 2) +
  line(d, shade, width) +
  at(-1, -3, line(d, light, width - 7));

const drop = (middle: Point, form: Oval, fill: string) =>
  filled(pathOf(oval(middle, form), smallPieces), fill);

export type Eyes = "open" | "happy" | "shut" | "tight" | "pleading";
export type Mouth = "smile" | "open" | "small" | "sad" | "none";

export interface Face {
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly eyes: Eyes;
  readonly mouth: Mouth;
  readonly apart?: number;
  readonly turn?: number;
}

function eye(kind: Eyes, side: -1 | 1): string {
  switch (kind) {
    case "open":
      return drop({ x: 0, y: 0 }, { wide: 10, over: 7, under: 7 }, ink);
    case "happy":
      return line("M-7 3.5Q0 -8 7 3.5", ink, 5);
    case "shut":
      return line("M-7 -2Q0 6 7 -2", ink, 5);
    case "tight":
      return line(`M${-5 * side} -6L${5 * side} 0L${-5 * side} 6`, ink, 5);
    case "pleading":
      return (
        drop({ x: 0, y: 0 }, { wide: 21, over: 12, under: 12 }, ink) +
        drop({ x: -3.5, y: -4.5 }, { wide: 9, over: 4.5, under: 4.5 }, paper) +
        drop({ x: 4, y: 5 }, { wide: 5, over: 2.5, under: 2.5 }, paper)
      );
  }
}

const mouths: Readonly<Record<Mouth, string>> = {
  smile: line("M-6 0Q0 6 6 0", ink, 4.5),
  open: filled("M-9 -2Q0 1 9 -2Q9 11 0 11Q-9 11 -9 -2Z", ink),
  small: line("M-3 1Q0 -1.5 3 1", ink, 4.5),
  sad: line("M-6 3Q0 -4 6 3", ink, 4.5),
  none: "",
};

export const face = ({ x, y, size, eyes, mouth, apart = 17, turn = 0 }: Face) =>
  at(
    x,
    y,
    `<g transform="scale(${number(size)})">${at(-apart, 0, eye(eyes, -1))}${at(apart, 0, eye(eyes, 1))}${at(0, 9, mouths[mouth])}</g>`,
    turn,
  );

export type Sign = keyof typeof signs;

export interface Place {
  readonly x: number;
  readonly y: number;
  readonly wide: number;
  readonly tall: number;
}

// A sign fills its place with its ink. Its light edge holds it on a dark ground.
export function sign(
  name: Sign,
  { x, y, wide, tall }: Place,
  colour: string,
  edge = 5,
): string {
  const { path, wide: from, tall: high } = signs[name];
  const across = wide / from;
  const down = tall / high;
  return `<g transform="translate(${number(x)} ${number(y)}) scale(${across.toFixed(5)} ${down.toFixed(5)})"><path d="${path}" fill="${colour}" stroke="${paper}" stroke-width="${number((edge * 2) / Math.sqrt(across * down))}" stroke-linejoin="round" paint-order="stroke"/></g>`;
}

export const picture = (art: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${canvas} ${canvas}" width="${canvas}" height="${canvas}">${art}</svg>`;
