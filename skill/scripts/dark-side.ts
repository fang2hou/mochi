import {
  contrast,
  distance,
  hexOfOklch,
  luminance,
  oklchOf,
  type Oklch,
  type Rgba,
  rgbaOf,
} from "./colour-math";

// The dark value of a colour, from its light one and what it is there for. Its hue stays. Its lightness goes as far as
// it has to and no further, and its chroma gives way where the screen has less.

export type DarkRole = "ground" | "edge" | "text" | "control" | "sign" | "mark";

// What it has to reach on each of its grounds. A brand's mark has the colours of its brand and gets the least help.
const enough = { edge: 3, text: 4.5, control: 3, sign: 3, mark: 3.3 } as const;
// Letters and signs with a hue go a little further on the page itself, or they look dull there.
const clearOnPage: Partial<Record<DarkRole, number>> = { text: 6, sign: 6 };

// Orange and gold turn brown and olive when they are deep, and green turns dull, though the hue is the same.
const lively = [
  { from: 45, to: 110, leastLightness: 0.76 },
  { from: 110, to: 175, leastLightness: 0.74 },
] as const;
const livelyFrom = (hue: number) =>
  lively.find(({ from, to }) => hue >= from && hue < to)?.leastLightness ?? 0;

// A step between two grounds looks smaller in the dark than its contrast says.
const deeperStep = 1.3;
const mostChromaOfGround = 0.055;
// A line is thin, so it keeps a little more, or the red one and the orange one look the same.
const mostChromaOfLine = 0.065;
const dimmed = 0.95;
const isBright = 0.75;
// White letters of this contrast glare.
const mostForInk = 15;
const colourOfLine = 0.03;
const leastForColouredLine = 2.2;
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
  if (role === "ground" || (role === "edge" && own < enough.edge)) {
    const step = own ** deeperStep;
    const isColouredLine = role === "edge" && was.chroma >= colourOfLine;
    return moved(
      {
        ...was,
        chroma: Math.min(
          was.chroma,
          role === "edge" ? mostChromaOfLine : mostChromaOfGround,
        ),
      },
      base,
      lighterThanPage(
        isColouredLine ? Math.max(step, leastForColouredLine) : step,
      ),
    );
  }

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
  const clear = clearOnPage[role] ?? least;
  const reached = (rgba: Rgba) => seen(rgba) && contrast(rgba, page) >= clear;
  if (role === "mark" && reached(light)) return hex;
  return moved(
    was,
    Math.max(
      role === "text" ? base : was.lightness,
      role === "mark" ? 0 : livelyFrom(was.hue),
    ),
    reached,
  );
}

export const toldApart = 0.03;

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
