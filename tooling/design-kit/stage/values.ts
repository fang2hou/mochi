import type { SeenGradient } from "../seen";

export const px = (value: string) => Number.parseFloat(value) || 0;

/** The computed length before layout rounds it, so that the mark a token carries is still there. */
export function lengthOf(element: Element, property: string): number {
  const typed = element.computedStyleMap().get(property);
  return typed instanceof CSSUnitValue && typed.unit === "px"
    ? typed.value
    : px(getComputedStyle(element).getPropertyValue(property));
}

export function keywordOf(element: Element, property: string) {
  const typed = element.computedStyleMap().get(property);
  if (typed instanceof CSSKeywordValue) return typed.value;
  if (typed instanceof CSSUnitValue)
    return typed.unit === "percent" ? "percent" : "length";
  return "length";
}

export const isClear = (color: string) =>
  color === "transparent" || /^rgba\(.*, 0\)$|\/ 0\)$/.test(color);

export const splitList = (value: string) => {
  const parts: string[] = [];
  let depth = 0;
  let begun = "";
  for (const letter of value) {
    if (letter === "(") depth += 1;
    if (letter === ")") depth -= 1;
    if (letter === "," && depth === 0) {
      parts.push(begun.trim());
      begun = "";
    } else begun += letter;
  }
  if (begun.trim() !== "") parts.push(begun.trim());
  return parts;
};

export interface Shadow {
  readonly color: string;
  readonly x: number;
  readonly y: number;
  readonly blur: number;
  readonly spread: number;
  readonly isInset: boolean;
}

export function shadowsOf(value: string): readonly Shadow[] {
  if (value === "none") return [];
  return splitList(value).flatMap((each) => {
    const isInset = each.endsWith(" inset");
    const [, color, lengths] =
      /^((?:[a-z-]+\([^)]*\))|#\w+|[a-z]+)\s+(.*?)(?: inset)?$/.exec(each) ??
      [];
    if (color === undefined || lengths === undefined || isClear(color))
      return [];
    const [x = 0, y = 0, blur = 0, spread = 0] = lengths.split(" ").map(px);
    return [{ color, x, y, blur, spread, isInset }];
  });
}

const probe = <Result>(read: (element: HTMLElement) => Result): Result => {
  const element = document.createElement("i");
  document.body.append(element);
  const result = read(element);
  element.remove();
  return result;
};

export const faded = (color: string, share: number) =>
  share >= 0.999
    ? color
    : probe((element) => {
        element.style.color = `rgb(from ${color} r g b / calc(alpha * ${share}))`;
        return getComputedStyle(element).color;
      });

interface Stop {
  readonly color: string;
  /** From the beginning of the gradient, in pixels. */
  readonly at: number;
}

/** The way of a gradient over a box: its direction, where it begins, and its stops. */
interface Way {
  readonly isRepeated: boolean;
  readonly across: readonly [x: number, y: number];
  readonly begins: readonly [x: number, y: number];
  readonly length: number;
  readonly stops: readonly Stop[];
}

const turns: Readonly<Record<string, number>> = {
  "to top": 0,
  "to right": 90,
  "to bottom": 180,
  "to left": 270,
};

/** Towards a corner the middle of the gradient runs through the two others, so its turn follows the box. */
function cornerTurn(head: string, width: number, height: number) {
  if (!/^to [a-z]+ [a-z]+$/.test(head)) return undefined;
  const steep = (Math.atan2(height, width) * 180) / Math.PI;
  const turn = head.includes("top") ? steep : 180 - steep;
  return head.includes("right") ? turn : -turn;
}

/** Reads `linear-gradient(…)` over a box of this size, as CSS lays it out. */
export function wayOf(
  image: string,
  width: number,
  height: number,
): Way | undefined {
  const [, repeated, inside = ""] =
    /^(repeating-)?linear-gradient\((.*)\)$/.exec(image) ?? [];
  if (inside === "") return undefined;
  const [head = "", ...rest] = splitList(inside);
  const angle = /^-?[\d.]+deg$/.test(head)
    ? px(head)
    : (turns[head] ?? cornerTurn(head, width, height));
  const given = angle === undefined ? [head, ...rest] : rest;
  const turn = ((angle ?? 180) * Math.PI) / 180;
  const across = [Math.sin(turn), -Math.cos(turn)] as const;
  const length = Math.abs(width * across[0]) + Math.abs(height * across[1]);
  const placeOf = (text: string) => {
    const share = /(-?[\d.]+)%/.exec(text)?.[1] ?? "0";
    const [, sign = "", more = "0"] = /([+-] )?(-?[\d.]+)px/.exec(text) ?? [];
    return (
      (Number(share) / 100) * length +
      Number(more) * (sign.startsWith("-") ? -1 : 1)
    );
  };
  const open: { color: string; at: number | undefined }[] = given.flatMap(
    (stop) => {
      const color = /^(?:[a-z-]+\([^)]*\)|[a-z]+)/.exec(stop)?.[0] ?? "";
      const places = stop
        .slice(color.length)
        .match(/calc\([^)]*\)|-?[\d.]+(?:px|%)/g);
      return (places ?? [undefined]).map((place) => ({
        color,
        at: place === undefined ? undefined : placeOf(place),
      }));
    },
  );
  const [first] = open;
  const last = open.at(-1);
  if (first === undefined || last === undefined) return undefined;
  first.at ??= 0;
  last.at ??= length;
  const stops: Stop[] = [];
  for (const [index, { color, at }] of open.entries()) {
    const before = stops.at(-1)?.at ?? 0;
    const next = open.findIndex(
      (each, i) => i > index && each.at !== undefined,
    );
    const place =
      at ?? before + ((open[next]?.at ?? length) - before) / (next - index + 1);
    stops.push({
      color,
      at: stops.length === 0 ? place : Math.max(before, place),
    });
  }
  return {
    isRepeated: repeated !== undefined,
    across,
    begins: [
      width / 2 - (across[0] * length) / 2,
      height / 2 - (across[1] * length) / 2,
    ],
    length,
    stops,
  };
}

/** Nothing has a colour in the browser, where it only thins out its neighbour; a design tool would mix in black. */
export const withoutClear = <Each extends { readonly color: string }>(
  stops: readonly Each[],
): readonly Each[] =>
  stops.map((stop, index) => {
    if (!isClear(stop.color)) return stop;
    const near = [stops[index - 1], stops[index + 1]].find(
      (each) => each !== undefined && !isClear(each.color),
    );
    return near === undefined ? stop : { ...stop, color: faded(near.color, 0) };
  });

export function gradientOf(
  image: string,
  width: number,
  height: number,
): SeenGradient | undefined {
  const way = wayOf(image, width, height);
  if (
    way === undefined ||
    way.isRepeated ||
    way.stops.every(({ color }) => isClear(color)) ||
    shadeOf(image) !== undefined
  )
    return undefined;
  const { across, length, stops } = way;
  // A design tool draws the bands square to the way in a box of one by one, and stretches them with it.
  const x = (across[0] * width) / length;
  const y = (across[1] * height) / length;
  const pointAt = (side: 1 | -1) => {
    const half = side / (2 * (x * x + y * y));
    return [0.5 + x * half, 0.5 + y * half] as const;
  };
  return {
    from: pointAt(-1),
    to: pointAt(1),
    stops: withoutClear(
      stops.map(({ color, at }) => ({
        color,
        at: Math.min(1, Math.max(0, at / length)),
      })),
    ),
  };
}

/** The colour of a ground that is one colour from end to end, as the shade of a pressed control is. */
export function shadeOf(image: string): string | undefined {
  const inside = /^linear-gradient\((.*)\)$/.exec(image)?.[1];
  if (inside === undefined) return undefined;
  const colors = splitList(inside)
    .map((stop) => /^((?:[a-z-]+\([^)]*\)))/.exec(stop)?.[1])
    .filter((color) => color !== undefined);
  const [first] = colors;
  return first !== undefined &&
    colors.every((color) => color === first) &&
    !isClear(first)
    ? first
    : undefined;
}
