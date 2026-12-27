import {
  contrast,
  hexOfOklch,
  luminance,
  oklabOf,
  oklchOf,
  type Oklch,
  type Rgba,
  rgbaOf,
} from "./theme-colours";

// The dark value of a colour, from its light one and what it is there for. Its hue stays. Its lightness goes as far as
// it has to and no further, and its chroma gives way where the screen has less.

export type DarkRole = "ground" | "edge" | "text" | "control" | "mark";

const enough = { edge: 3, text: 4.5, control: 3, mark: 3.3 } as const;

// A step between two grounds looks smaller in the dark than its contrast says.
const deeperStep = 1.3;
const mostChromaOfGround = 0.055;
const dimmed = 0.95;
const isBright = 0.75;
// White letters of this contrast glare.
const mostForInk = 15;
const mostForMark = 12;
const finest = 0.002;

const greyBelow = 0.045;
const nearBlack = 0.32;
const trace = 0.025;

export const isInk = ({ lightness, chroma }: Oklch) =>
  chroma < greyBelow || lightness < nearBlack;

const white: Rgba = [255, 255, 255, 1];

export interface Paper {
  // The paper it stands on in the light, and every ground it has to be seen on in the dark, the page first.
  readonly light?: Rgba;
  readonly dark: readonly [Rgba, ...Rgba[]];
}

function moved(
  colour: Oklch,
  from: number,
  holds: (rgba: Rgba) => boolean,
): string {
  let lightness = from;
  while (lightness < 1 && !holds(rgbaOf(hexOfOklch({ ...colour, lightness }))))
    lightness += finest;
  return hexOfOklch({ ...colour, lightness });
}

export function darkOf(hex: string, role: DarkRole, paper: Paper): string {
  const light = rgbaOf(hex);
  const was = oklchOf(light);
  const own = contrast(light, paper.light ?? white);
  const [page] = paper.dark;
  const base = oklchOf(page).lightness;
  const lighterThanPage = (least: number) => (rgba: Rgba) =>
    luminance(rgba) >= luminance(page) && contrast(rgba, page) >= least;

  // A ground, and a line that only parts, stands out from the page as much as it does in the light.
  if (role === "ground" || (role === "edge" && own < enough.edge))
    return moved(
      { ...was, chroma: Math.min(was.chroma, mostChromaOfGround) },
      base,
      lighterThanPage(own ** deeperStep),
    );

  const least = enough[role];
  const seen = (rgba: Rgba) =>
    paper.dark.every((ground) => contrast(rgba, ground) >= least);

  // A bright area is seen already, and as it stands it would glare.
  if (role === "control" && was.lightness > isBright)
    return hexOfOklch({ ...was, lightness: was.lightness * dimmed });

  // Ink has no hue to keep: it turns round, and keeps its rank among the inks.
  if (isInk(was)) {
    const most = role === "mark" ? mostForMark : mostForInk;
    const wished = lighterThanPage(Math.min(Math.max(own, least), most));
    return moved(
      { ...was, chroma: Math.min(was.chroma, trace) },
      base,
      (rgba) => wished(rgba) && seen(rgba),
    );
  }
  return moved(was, role === "text" ? base : was.lightness, seen);
}

export function distance(one: Rgba, other: Rgba): number {
  const [first, second] = [oklabOf(one), oklabOf(other)];
  return Math.hypot(...first.map((each, at) => each - (second[at] ?? 0)));
}

export const toldApart = 0.04;

// Two colours that can be told apart in the light and no longer in the dark.
export function grownAlike<Name>(
  colours: readonly {
    readonly name: Name;
    readonly light: Rgba;
    readonly dark: Rgba;
  }[],
): readonly (readonly [Name, Name, number])[] {
  return colours.flatMap((one, at) =>
    colours.slice(at + 1).flatMap((other) => {
      const now = distance(one.dark, other.dark);
      return distance(one.light, other.light) >= toldApart && now < toldApart
        ? [[one.name, other.name, now] as const]
        : [];
    }),
  );
}
