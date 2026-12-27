import {
  apart,
  contrast,
  hexOfOklch,
  oklchOf,
  type Oklch,
  type Rgba,
  rgbaOf,
} from "../skill/scripts/theme-colours";

// The colours of one drawing on a dark ground. A colour keeps its hue and gets only as much more light as it needs to
// be seen there; one that is seen already stays. What is black or nearly so turns light, with a trace of its hue, and
// a second grey stays a grey beside it.

const greyBelow = 0.04;
const nearBlack = 0.32;
const trace = 0.025;
const lightest = 0.95;
const greyStep = 0.26;
const leastStep = 0.1;
const sameFamily = 40;

const leastSeen = 3.2;
const wished = 3.3;
// A field whose sign is bright, such as blue under yellow: only its edge has to be made out, and the two stay apart.
const wishedForField = 2.4;

const seen = (colour: string, ground: Rgba) => contrast(rgbaOf(colour), ground);

function raised(colour: Oklch, ground: Rgba, target: number): string {
  const chroma = colour.chroma;
  let lightness = colour.lightness;
  while (
    lightness < 1 &&
    seen(hexOfOklch({ ...colour, chroma, lightness }), ground) < target
  )
    lightness += 0.002;
  return hexOfOklch({ ...colour, chroma, lightness });
}

export function onDark(
  colours: readonly string[],
  ground: Rgba,
  fields: readonly string[] = [],
): ReadonlyMap<string, string> {
  const sorted = colours
    .map((hex) => ({ hex, was: oklchOf(rgbaOf(hex)) }))
    .sort((one, other) => one.was.lightness - other.was.lightness);
  const isInk = ({ lightness, chroma }: Oklch) =>
    chroma < greyBelow || lightness < nearBlack;
  const result = new Map<string, string>();

  const inks = sorted.filter(({ was }) => isInk(was));
  const darkest = inks[0]?.was.lightness ?? 0;
  let above = Number.POSITIVE_INFINITY;
  for (const { hex, was } of inks) {
    const lightness = Math.min(
      lightest - Math.min(was.lightness - darkest, greyStep),
      above - leastStep,
    );
    above = lightness;
    const chroma = Math.min(was.chroma, trace);
    result.set(hex, hexOfOklch({ ...was, lightness, chroma }));
  }

  let below: Oklch | undefined;
  for (const { hex, was } of sorted) {
    if (isInk(was)) continue;
    const isField = fields.includes(hex);
    let dark = hex;
    if (seen(hex, ground) < (isField ? wishedForField : leastSeen))
      dark = raised(was, ground, isField ? wishedForField : wished);
    const now = oklchOf(rgbaOf(dark));
    if (
      below !== undefined &&
      apart(below.hue, now.hue) < sameFamily &&
      now.lightness - below.lightness < leastStep
    )
      dark = hexOfOklch({ ...was, lightness: below.lightness + leastStep });
    if (dark !== hex) below = oklchOf(rgbaOf(dark));
    result.set(hex, dark);
  }
  return result;
}
