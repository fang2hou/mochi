import {
  type Curve,
  mochi,
  mochiHeight,
  mochiWidth,
  oval,
  pathOf,
} from "../../registry/ui/soft-shape";
import { signs } from "./signs";

export const canvas = 128;

export interface Flavour {
  readonly dough: string;
  // The deeper tone along the edge, and the one at the foot.
  readonly edge: string;
  readonly foot: string;
  readonly ink: string;
}

// As `voice-avatar.css` works them out for each theme in the light, and for the white one on the dark side.
export const flavours = {
  gold: { dough: "#ffd257", edge: "#f6bb44", foot: "#efae38", ink: "#3e2c18" },
  blue: { dough: "#8dcff6", edge: "#71bde9", foot: "#66b3df", ink: "#1c3666" },
  strawberry: {
    dough: "#fdadb3",
    edge: "#ef969e",
    foot: "#e58c94",
    ink: "#5e2026",
  },
  matcha: {
    dough: "#c2d27a",
    edge: "#b2bf5a",
    foot: "#a9b44e",
    ink: "#274102",
  },
  white: { dough: "#faf3e3", edge: "#e9d9bb", foot: "#e6d4b2", ink: "#3e2c18" },
  // The red of a sign that says danger, on the dark side.
  red: { dough: "#f5695e", edge: "#dd544b", foot: "#c5413a", ink: "#5e2026" },
  // The brown of what is baked: the second series of a chart.
  baked: { dough: "#c08d4a", edge: "#b07d3b", foot: "#a3722d", ink: "#3e2c18" },
  // A screen: the warm greys of the library.
  slate: { dough: "#746e65", edge: "#696259", foot: "#554f46", ink: "#2a241d" },
} as const satisfies Record<string, Flavour>;

export const shine = "#faf3e3";

const number = (value: number) => Number(value.toFixed(2)).toString();

interface Turn {
  readonly x?: number;
  readonly y?: number;
  readonly turn?: number;
  readonly wide?: number;
  readonly tall?: number;
}

export const placed = (
  { x = 0, y = 0, turn = 0, wide = 1, tall = wide }: Turn,
  art: string,
) =>
  `<g transform="translate(${number(x)} ${number(y)}) rotate(${number(turn)}) scale(${wide.toFixed(4)} ${tall.toFixed(4)})">${art}</g>`;

export const shape = (d: string) => `<path d="${d}"/>`;

export const string = (d: string, width: number, colour = "currentColor") =>
  `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${number(width)}" stroke-linecap="round" stroke-linejoin="round"/>`;

// A closed curve through points of one's own.
export function through(
  ...points: readonly (readonly [number, number])[]
): string {
  const curve: Curve = (turn) => {
    const at = Math.round((turn * points.length) / (2 * Math.PI));
    const [x, y] = points[at % points.length] ?? [0, 0];
    return { x, y };
  };
  return pathOf(curve, points.length);
}

// The light of the mochi on the site, for any form: an even body, and a soft shade that stays close to the edge and is
// broadest at the foot. What is turned is turned inside, so the light always comes from above.
export function dough(
  form: string,
  { dough: body, edge, foot }: Flavour,
  depth = 6,
): string {
  const id = `dough-${body.slice(1)}-${number(depth).replace(".", "-")}`;
  return `<filter id="${id}" filterUnits="userSpaceOnUse" x="-32" y="-32" width="192" height="192" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="${number(depth * 0.42)}"/><feComponentTransfer result="within"><feFuncA type="linear" slope="1.8" intercept="-0.8"/></feComponentTransfer><feFlood flood-color="${edge}"/><feComposite in2="within" operator="out" result="around"/><feOffset in="SourceAlpha" dy="${number(-depth)}"/><feGaussianBlur stdDeviation="${number(depth * 0.42)}" result="above"/><feFlood flood-color="${foot}"/><feComposite in2="above" operator="out" result="below"/><feMerge result="shade"><feMergeNode in="around"/><feMergeNode in="below"/></feMerge><feComposite in="shade" in2="SourceAlpha" operator="in" result="shaded"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shaded"/></feMerge></filter><g filter="url(#${id})" fill="${body}" color="${body}">${form}</g>`;
}

// A glint along the upper left of every stroke, where there is no room for the arc.
export function glinting(form: string): string {
  return `<filter id="glint" filterUnits="userSpaceOnUse" x="-32" y="-32" width="192" height="192" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="2"/><feComponentTransfer result="core"><feFuncA type="linear" slope="7" intercept="-5"/></feComponentTransfer><feOffset dx="1.8" dy="2.2" result="moved"/><feFlood flood-color="${shine}"/><feComposite in2="core" operator="in"/><feComposite in2="moved" operator="out"/><feGaussianBlur stdDeviation="0.4"/></filter><g filter="url(#glint)">${form}</g>`;
}

const pieces = 40;

export interface Stand {
  readonly x: number;
  readonly foot: number;
  readonly wide: number;
  readonly tall: number;
}

const outline = ({ x, foot, wide, tall }: Stand, out = 0): string => {
  const curve = mochi({
    wide: wide / mochiWidth,
    tall: tall / mochiHeight,
    out,
  });
  return pathOf((turn) => {
    const point = curve(turn);
    return { x: point.x - mochiWidth / 2 + x, y: point.y - mochiHeight + foot };
  }, pieces);
};

export const standing = (stand: Stand) => shape(outline(stand));

// An arc and a dot along the outline, at the places they have on the site.
export function gloss(stand: Stand, size = 1): string {
  const d = outline(stand, -7.5 * size);
  const part = (length: number, from: number) =>
    `<path d="${d}" pathLength="100" fill="none" stroke="${shine}" stroke-width="${number(6 * size)}" stroke-linecap="round" stroke-dasharray="${length} ${100 - length}" stroke-dashoffset="${-from}"/>`;
  return part(7, 86) + part(0.01, 80.6);
}

export const shining = (d: string, width = 6) => string(d, width, shine);

export const bead = (x: number, y: number, radius: number) =>
  shape(
    pathOf(
      oval({ x, y }, { wide: radius * 2, over: radius, under: radius }),
      20,
    ),
  );

export type Sign = keyof typeof signs;

interface Place {
  readonly x: number;
  readonly y: number;
  readonly wide: number;
  readonly tall: number;
}

// By its ink it fills its place, in the colour around it.
export function sign(name: Sign, { x, y, wide, tall }: Place): string {
  const { path, wide: from, tall: high } = signs[name];
  return `<path d="${path}" transform="translate(${number(x)} ${number(y)}) scale(${(wide / from).toFixed(5)} ${(tall / high).toFixed(5)})"/>`;
}

export const painted = (colour: string, art: string) =>
  `<g fill="${colour}" color="${colour}">${art}</g>`;

export const within = (name: string, form: string, art: string) =>
  `<clipPath id="${name}">${form}</clipPath><g clip-path="url(#${name})">${art}</g>`;

export const picture = (art: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${canvas} ${canvas}" width="${canvas}" height="${canvas}">${art}</svg>`;
