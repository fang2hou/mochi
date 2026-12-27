import {
  apart,
  contrast,
  hexOfOklch,
  leastForEdges,
  oklchOf,
  type Oklch,
  type Rgba,
  rgbaOf,
} from "../skill/scripts/theme-colours";

// The colours of one drawing on dark grounds. A colour keeps its hue and gets only as much more light as it needs to
// be seen there; one that is seen already stays. A neutral is mirrored: what is darkest on light is lightest on dark,
// and a second tone stays a tone of its own.

const greyBelow = 0.04;
const lightest = 0.95;
const nearBlack = 0.3;
const lightnessOfNearBlack = 0.75;
const leastStep = 0.1;
const sameFamily = 40;
const red = 25;
const redReach = 10;

const isGrey = ({ chroma }: Oklch) => chroma < greyBelow;

const least = (colour: string, grounds: readonly Rgba[]) =>
  Math.min(...grounds.map((ground) => contrast(rgbaOf(colour), ground)));

// Three to one, to the one decimal a contrast is given in.
export const stands = (colour: string, grounds: readonly Rgba[]) =>
  least(colour, grounds) >= leastForEdges - 0.05;

const mostChroma = (colour: Oklch) =>
  oklchOf(rgbaOf(hexOfOklch({ ...colour, chroma: 0.4 }))).chroma;

// A red that gets lighter and keeps its amount of chroma turns towards pink, so it keeps its share of what the screen
// has. Any other hue is still itself with the amount it had, and would glare with more.
function at(lightness: number, colour: Oklch): string {
  const moved = { ...colour, lightness };
  if (isGrey(colour) || apart(colour.hue, red) > redReach)
    return hexOfOklch(moved);
  const share = Math.min(colour.chroma / mostChroma(colour), 1);
  return hexOfOklch({ ...moved, chroma: share * mostChroma(moved) });
}

function raised(
  colour: Oklch,
  grounds: readonly Rgba[],
  from = colour.lightness,
): string {
  let lightness = from;
  while (lightness < 1 && least(at(lightness, colour), grounds) < leastForEdges)
    lightness += 0.002;
  return at(lightness, colour);
}

export function onDark(
  colours: readonly string[],
  grounds: readonly Rgba[],
): ReadonlyMap<string, string> {
  const sorted = colours
    .map((hex) => ({ hex, was: oklchOf(rgbaOf(hex)) }))
    .sort((one, other) => one.was.lightness - other.was.lightness);
  const result = new Map<string, string>();

  const greys = sorted.filter(({ was }) => isGrey(was));
  const darkest = greys[0]?.was.lightness ?? 0;
  let above = Number.POSITIVE_INFINITY;
  for (const { hex, was } of greys) {
    const mirrored = Math.min(
      lightest - (was.lightness - darkest),
      above - leastStep,
    );
    const dark = raised(was, grounds, mirrored);
    above = oklchOf(rgbaOf(dark)).lightness;
    result.set(hex, dark);
  }

  let below: Oklch | undefined;
  for (const { hex, was } of sorted) {
    if (isGrey(was)) continue;
    let dark = hex;
    if (was.lightness < nearBlack) dark = at(lightnessOfNearBlack, was);
    else if (!stands(hex, grounds)) dark = raised(was, grounds);
    const now = oklchOf(rgbaOf(dark));
    if (
      below !== undefined &&
      apart(below.hue, now.hue) < sameFamily &&
      now.lightness - below.lightness < leastStep
    )
      dark = at(below.lightness + leastStep, was);
    if (dark !== hex) below = oklchOf(rgbaOf(dark));
    result.set(hex, dark);
  }
  return result;
}
