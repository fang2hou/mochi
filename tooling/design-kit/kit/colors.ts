export interface Color {
  readonly red: number;
  readonly green: number;
  readonly blue: number;
  readonly alpha: number;
}

export const clear: Color = { red: 0, green: 0, blue: 0, alpha: 0 };

/** Reads the forms in which the browser says a colour, with the channels from 0 to 255. */
export function colorOf(text: string): Color {
  const numbers = (text.match(/-?[\d.]+(e-?\d+)?/g) ?? []).map(Number);
  const [red = 0, green = 0, blue = 0, alpha = 1] = numbers;
  if (/^rgba?\(/.test(text)) return { red, green, blue, alpha };
  if (text.startsWith("color(srgb "))
    return { red: red * 255, green: green * 255, blue: blue * 255, alpha };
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
