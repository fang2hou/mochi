import { type Rgba, rgbaOf } from "../../skill/scripts/theme-colours";

export {
  contrast,
  hexOf,
  over,
  type Rgba,
} from "../../skill/scripts/theme-colours";

let context: CanvasRenderingContext2D | null | undefined;

// The browser parses the value, so hex, rgb() and oklch() of a colour proposal all work. A canvas loses the hue of what is
// nearly transparent, so rgb() is read as it stands.
export function parseColour(value: string): Rgba {
  if (/^#(?:[\da-f]{6}|[\da-f]{8})$/i.test(value)) return rgbaOf(value);
  if (/^rgba?\(/.test(value)) {
    const [red = 0, green = 0, blue = 0, alpha = 1] = (
      value.match(/[\d.]+/g) ?? []
    ).map(Number);
    return [red, green, blue, alpha];
  }
  context ??= document
    .createElement("canvas")
    .getContext("2d", { willReadFrequently: true });
  if (context === null) return [0, 0, 0, 1];
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = "#000";
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  const [red = 0, green = 0, blue = 0, alpha = 255] = context.getImageData(
    0,
    0,
    1,
    1,
  ).data;
  return [red, green, blue, alpha / 255];
}

// What tokens are worth where `element` stands: `light-dark()` has decided by then. All probes come and go at once, for
// each time the page changes its styles are worked out anew.
export function coloursOf(
  tokens: readonly string[],
  element: Element,
): readonly Rgba[] {
  const probes = document.createElement("span");
  const each = tokens.map((token) => {
    const probe = document.createElement("i");
    probe.style.color = `var(${token})`;
    return probe;
  });
  probes.append(...each);
  element.parentElement?.append(probes);
  const values = each.map((probe) => getComputedStyle(probe).color);
  probes.remove();
  return values.map(parseColour);
}

export const grade = (ratio: number) =>
  ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : ratio >= 3 ? "large" : "low";
