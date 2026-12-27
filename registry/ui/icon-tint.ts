export type IconColor = `#${string}`;

const linear = (value: number) =>
  value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;

// The light of a colour, in numbers the sheet of `Icon` can weigh against the ground.
export function tintStyle(color: IconColor): Readonly<Record<string, number>> {
  const digits = color.slice(1);
  const full = digits.length < 6 ? digits.replace(/./g, "$&$&") : digits;
  const [red = 0, green = 0, blue = 0] = [0, 2, 4].map((at) =>
    linear(Number.parseInt(full.slice(at, at + 2), 16) / 255),
  );
  const light = 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  const rounded = (value: number) => Number(value.toFixed(5));
  return {
    "--tint-red": rounded(red),
    "--tint-green": rounded(green),
    "--tint-blue": rounded(blue),
    "--tint-light": rounded(Math.max(light, 0.0001)),
  };
}
