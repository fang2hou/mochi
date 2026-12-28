export interface Color {
  readonly red: number;
  readonly green: number;
  readonly blue: number;
  readonly alpha: number;
}

export const clear: Color = { red: 0, green: 0, blue: 0, alpha: 0 };

function fromOklab(light: number, a: number, b: number) {
  const [l, m, s] = [
    light + 0.3963377774 * a + 0.2158037573 * b,
    light - 0.1055613458 * a - 0.0638541728 * b,
    light - 0.0894841775 * a - 1.291485548 * b,
  ].map((each) => each ** 3) as [number, number, number];
  const [red, green, blue] = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map(
    (each) =>
      255 *
      (each <= 0.0031308 ? 12.92 * each : 1.055 * each ** (1 / 2.4) - 0.055),
  ) as [number, number, number];
  return { red, green, blue };
}

/** Reads the forms in which the browser says a colour, with the channels from 0 to 255. */
export function colorOf(text: string): Color {
  const numbers = (text.match(/-?[\d.]+(e-?\d+)?/g) ?? []).map(Number);
  const [red = 0, green = 0, blue = 0, alpha = 1] = numbers;
  if (/^rgba?\(/.test(text)) return { red, green, blue, alpha };
  if (text.startsWith("color(srgb "))
    return { red: red * 255, green: green * 255, blue: blue * 255, alpha };
  if (text.startsWith("oklab("))
    return { ...fromOklab(red, green, blue), alpha };
  if (text.startsWith("oklch(")) {
    const turn = (blue * Math.PI) / 180;
    return {
      ...fromOklab(red, green * Math.cos(turn), green * Math.sin(turn)),
      alpha,
    };
  }
  throw new Error(`This colour cannot be read: ${text}`);
}

const pair = (value: number) =>
  Math.round(Math.min(255, Math.max(0, value)))
    .toString(16)
    .padStart(2, "0");

export const hexOf = ({ red, green, blue, alpha }: Color) =>
  `#${pair(red)}${pair(green)}${pair(blue)}${alpha >= 0.999 ? "" : pair(alpha * 255)}`;

export const isSame = (a: Color, [red, green, blue]: readonly number[]) =>
  Math.abs(a.red - (red ?? 0)) < 1 &&
  Math.abs(a.green - (green ?? 0)) < 1 &&
  Math.abs(a.blue - (blue ?? 0)) < 1;
