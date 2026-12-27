// Colours as a screen has them and as the eye sees them, in OKLCH.

export type Rgba = readonly [number, number, number, number];

export const linear = (channel: number) => {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};
export const encoded = (value: number) =>
  255 *
  (value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055);

export function hexOf([red, green, blue, alpha]: Rgba): string {
  const channels =
    alpha < 1 ? [red, green, blue, alpha * 255] : [red, green, blue];
  return `#${channels.map((each) => Math.round(each).toString(16).padStart(2, "0")).join("")}`;
}

export function rgbaOf(hex: string): Rgba {
  const short = /^#[\da-f]{3}$/i.test(hex);
  const pairs = short
    ? [...hex.slice(1)].map((each) => each + each)
    : (/^#(?:[\da-f]{6}|[\da-f]{8})$/i.test(hex) &&
        hex.slice(1).match(/../g)) ||
      [];
  if (pairs.length === 0) throw new Error(`${hex} is no color in hex`);
  const [red = 0, green = 0, blue = 0, alpha = 255] = pairs.map((pair) =>
    Number.parseInt(pair, 16),
  );
  return [red, green, blue, alpha / 255];
}

export function over(top: Rgba, ground: Rgba): Rgba {
  const alpha = top[3];
  const mix = (index: 0 | 1 | 2) =>
    top[index] * alpha + ground[index] * (1 - alpha);
  return [mix(0), mix(1), mix(2), 1];
}

export const luminance = ([red, green, blue]: Rgba) =>
  0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue);

export function contrast(first: Rgba, second: Rgba): number {
  const [one, other] = [luminance(first), luminance(second)];
  return (Math.max(one, other) + 0.05) / (Math.min(one, other) + 0.05);
}

export interface Oklch {
  readonly lightness: number;
  readonly chroma: number;
  readonly hue: number;
}

export function oklabOf(colour: Rgba): readonly [number, number, number] {
  const [red, green, blue] = [
    linear(colour[0]),
    linear(colour[1]),
    linear(colour[2]),
  ];
  const long = Math.cbrt(
    0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue,
  );
  const middle = Math.cbrt(
    0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue,
  );
  const short = Math.cbrt(
    0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue,
  );
  return [
    0.2104542553 * long + 0.793617785 * middle - 0.0040720468 * short,
    1.9779984951 * long - 2.428592205 * middle + 0.4505937099 * short,
    0.0259040371 * long + 0.7827717662 * middle - 0.808675766 * short,
  ];
}

export const round = (hue: number) => ((hue % 360) + 360) % 360;
// The short way from one hue to another.
export const turn = (from: number, to: number) => round(to - from + 180) - 180;
export const apart = (one: number, other: number) => Math.abs(turn(one, other));
export const between = (from: number, to: number, share: number) =>
  from + turn(from, to) * share;
export const clamp = (value: number, least: number, most: number) =>
  Math.min(Math.max(value, least), most);

export function oklchOf(colour: Rgba): Oklch {
  const [lightness, a, b] = oklabOf(colour);
  return {
    lightness,
    chroma: Math.hypot(a, b),
    hue: round((Math.atan2(b, a) * 180) / Math.PI),
  };
}

function channelsOf({ lightness, chroma, hue }: Oklch) {
  const angle = (hue * Math.PI) / 180;
  const a = chroma * Math.cos(angle);
  const b = chroma * Math.sin(angle);
  const long = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const middle = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const short = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * long - 3.3077115913 * middle + 0.2309699292 * short,
    -1.2684380046 * long + 2.6097574011 * middle - 0.3413193965 * short,
    -0.0041960863 * long - 0.7034186147 * middle + 1.707614701 * short,
  ] as const;
}

const onScreen = (colour: Oklch) =>
  channelsOf(colour).every((each) => each >= -0.0005 && each <= 1.0005);

// As much of the wished chroma as a screen has at this lightness and hue.
function strongest(colour: Oklch): Oklch {
  if (onScreen(colour)) return colour;
  let [least, most] = [0, colour.chroma];
  for (let step = 0; step < 16; step++) {
    const chroma = (least + most) / 2;
    if (onScreen({ ...colour, chroma })) least = chroma;
    else most = chroma;
  }
  return { ...colour, chroma: least };
}

export function hexOfOklch(colour: Oklch, alpha = 1): string {
  const [red, green, blue] = channelsOf(
    strongest({ ...colour, lightness: clamp(colour.lightness, 0, 1) }),
  ).map((each) => encoded(clamp(each, 0, 1)));
  return hexOf([red ?? 0, green ?? 0, blue ?? 0, alpha]);
}

export function distance(one: Rgba, other: Rgba): number {
  const [first, second] = [oklabOf(one), oklabOf(other)];
  return Math.hypot(...first.map((each, at) => each - (second[at] ?? 0)));
}
