import type { SeenDrawing, SeenLayer } from "../seen";
import { movedPath } from "../kit/paths";
import { isClear, px, shadowsOf } from "./values";

type Paths = SeenDrawing["paths"];

const tidy = (value: number) => Math.round(value * 100) / 100;

const cornerNames = ["top-left", "top-right", "bottom-right", "bottom-left"];

const shapesOf = (style: CSSStyleDeclaration) =>
  cornerNames.map((corner) => style.getPropertyValue(`corner-${corner}-shape`));

const isBittenOut = (shape: string) => /scoop|superellipse\(-1\)/.test(shape);

/** A box with a corner bitten out, which no radius says. */
export const hasBites = (style: CSSStyleDeclaration) =>
  shapesOf(style).some(isBittenOut);

/** The outline of a box whose corners are round, bitten out or both. */
export function biteOutline(
  style: CSSStyleDeclaration,
  width: number,
  height: number,
): string {
  const steps = 12;
  const points = cornerNames.flatMap((corner, index) => {
    const radius = Math.min(
      px(style.getPropertyValue(`border-${corner}-radius`)),
      width / 2,
      height / 2,
    );
    const isBite = isBittenOut(shapesOf(style)[index] ?? "");
    return Array.from({ length: steps + 1 }, (_, step) => {
      const angle = (step / steps) * (Math.PI / 2);
      const [a, b] = [Math.cos(angle), Math.sin(angle)];
      const reach = isBite ? radius : radius / (a ** 4 + b ** 4) ** 0.25;
      // From the end of one edge to the begin of the next, counted from the corner.
      const [along, away] = isBite
        ? [reach * b, reach * a]
        : [radius - reach * a, radius - reach * b];
      const [x, y] = [
        [along, away],
        [width - away, along],
        [width - along, height - away],
        [away, height - along],
      ][index] ?? [0, 0];
      return `${tidy(x ?? 0)} ${tidy(y ?? 0)}`;
    });
  });
  return `M${points.join("L")}Z`;
}

/** The dashed line along the upper edge of a box: a dash is three times as long as thick, and so is its gap. */
export function seamOf(
  style: CSSStyleDeclaration,
  width: number,
): Paths[number] | undefined {
  const thick = px(style.borderTopWidth);
  if (
    style.borderTopStyle !== "dashed" ||
    style.borderBottomStyle === "dashed" ||
    thick === 0
  )
    return undefined;
  return {
    d: `M0 ${thick / 2}L${tidy(width)} ${thick / 2}`,
    stroke: style.borderTopColor,
    fill: undefined,
    width: thick,
    isBlunt: true,
    dashes: [3 * thick, 3 * thick],
  };
}

/** Pieces of `::before` and `::after` that lie over a ground and are cut off at its edge: round ones, and a rim around a hole. */
export function coversOf(
  element: Element,
  { box: [, , width, height] }: Pick<SeenLayer, "box">,
): Paths {
  return ["::before", "::after"].flatMap((pseudo) => {
    const style = getComputedStyle(element, pseudo);
    if (
      style.content === "none" ||
      style.display === "none" ||
      style.position !== "absolute" ||
      style.opacity === "0"
    )
      return [];
    const rim = shadowsOf(style.boxShadow).find(
      ({ blur, spread, isInset }) => !isInset && blur === 0 && spread > 0,
    );
    if (rim !== undefined && isClear(style.backgroundColor)) {
      const [left, top] = [px(style.left), px(style.top)];
      const inside = biteOutline(
        style,
        width - left - px(style.right),
        height - top - px(style.bottom),
      );
      return [
        {
          d: `M0 0H${tidy(width)}V${tidy(height)}H0Z${movedPath(inside, [1, 0, 0, 1, left, top])}`,
          stroke: undefined,
          fill: rim.color,
          width: 0,
          hasHoles: true as const,
        },
      ];
    }
    if (style.borderTopLeftRadius !== "50%" || isClear(style.backgroundColor))
      return [];
    const [wide, high] = [px(style.width), px(style.height)];
    const [move = 0, down = 0] =
      style.translate === "none" ? [] : style.translate.split(" ").map(px);
    const [x, y] = [px(style.left) + move, px(style.top) + down];
    if (x >= width || y >= height || x + wide <= 0 || y + high <= 0) return [];
    const [rx, ry] = [wide / 2, high / 2].map(tidy);
    return [
      {
        d: `M${tidy(x)} ${tidy(y + high / 2)}A${rx} ${ry} 0 1 1 ${tidy(x + wide)} ${tidy(y + high / 2)}A${rx} ${ry} 0 1 1 ${tidy(x)} ${tidy(y + high / 2)}Z`,
        stroke: undefined,
        fill: style.backgroundColor,
        width: 0,
      },
    ];
  });
}
