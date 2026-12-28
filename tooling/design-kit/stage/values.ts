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

const splitList = (value: string) => {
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
