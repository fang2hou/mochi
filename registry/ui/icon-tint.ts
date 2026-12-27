type Hex = `#${string}`;

// One colour, the stops of a gradient from top to bottom at equal distances, or the highlight of the theme, for what has
// no colour of its own.
export type IconColor = Hex | readonly [Hex, Hex, ...Hex[]] | "theme";

type TintStyle = Readonly<Record<string, number>>;

export interface IconTint {
  readonly style: TintStyle;
  // Without them the icon has one colour; those of the theme are worked out by the sheet.
  readonly stops?: readonly TintStyle[] | "theme";
}

const linear = (value: number) =>
  value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;

const rounded = (value: number) => Number(value.toFixed(5));

function partsOf(color: Hex) {
  const digits = color.slice(1);
  const full = digits.length < 6 ? digits.replace(/./g, "$&$&") : digits;
  const [red = 0, green = 0, blue = 0] = [0, 2, 4].map((at) =>
    linear(Number.parseInt(full.slice(at, at + 2), 16) / 255),
  );
  return {
    light: 0.2126 * red + 0.7152 * green + 0.0722 * blue,
    style: {
      "--tint-red": rounded(red),
      "--tint-green": rounded(green),
      "--tint-blue": rounded(blue),
    },
  };
}

const lightStyle = (light: number) => ({
  "--tint-light": rounded(Math.max(light, 0.0001)),
});

// The light of a colour, in numbers the sheet of `Icon` can weigh against the ground. A gradient is weighed as a whole,
// so all of its stops give way by the same share.
export function tintOf(color: IconColor): IconTint {
  if (color === "theme") return { style: {}, stops: "theme" };
  if (typeof color === "string") {
    const { light, style } = partsOf(color);
    return { style: { ...style, ...lightStyle(light) } };
  }
  const stops = color.map(partsOf);
  const spans = stops
    .slice(1)
    .map(({ light }, index) => (light + (stops[index]?.light ?? light)) / 2);
  return {
    style: lightStyle(
      spans.reduce((sum, light) => sum + light, 0) / spans.length,
    ),
    stops: stops.map(({ style }) => style),
  };
}
