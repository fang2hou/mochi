import type { Variant } from "../description";
import type {
  SeenDrawing,
  SeenGradient,
  SeenLayer,
  SeenSet,
  SeenTokens,
} from "../seen";
import { squircleExtent } from "../marks";
import { drawnRadius } from "./corner";
import { type Length, type Measures, zero } from "./measures";
import type { Named, Palette } from "./palette";

export interface DrawnLine {
  readonly color: Named;
  readonly width: Length;
  readonly isOutside: boolean;
  readonly sides: readonly boolean[] | undefined;
}

export interface DrawnGradient {
  readonly seen: SeenGradient;
  readonly stops: readonly Named[];
}

interface DrawnPath {
  readonly stroke: Named | undefined;
  readonly fill: Named | undefined;
  readonly gradient: DrawnGradient | undefined;
}

/** A layer whose values know their names. */
export interface Drawn {
  readonly seen: SeenLayer;
  readonly fills: readonly Named[];
  readonly gradient: DrawnGradient | undefined;
  readonly line: DrawnLine | undefined;
  readonly radius: Length;
  /** From the top left with the clock, where they are not alike. */
  readonly corners: readonly Length[] | undefined;
  /** The CSS name of the token its shadow comes from. */
  readonly shadow: string | undefined;
  readonly width: Length;
  readonly height: Length;
  readonly minWidth: Length;
  readonly minHeight: Length;
  readonly maxWidth: Length;
  readonly opacity: Length;
  readonly gap: Length;
  /** Top, right, bottom, left. */
  readonly padding: readonly Length[];
  readonly ink: Named | undefined;
  /** That of the line through or under its words. */
  readonly decoration: Named | undefined;
  readonly paths: readonly DrawnPath[];
  readonly inks: Drawn["paths"];
  readonly children: readonly Drawn[];
}

export interface DrawnVariant {
  readonly variant: Variant;
  readonly isOnDesk: boolean;
  readonly layer: Drawn;
}

export interface DrawnSet {
  readonly part: string;
  readonly set: SeenSet;
  readonly variants: readonly DrawnVariant[];
}

/** What the browser said about one part: with marks on the light and the dark side, and as it is in every look. */
export interface Readings {
  readonly part: string;
  readonly marked: readonly [
    light: readonly SeenSet[],
    dark: readonly SeenSet[],
  ];
  readonly real: readonly (readonly SeenSet[])[];
  /** On the light side alone, with the corners of each other scale. */
  readonly corners: readonly (readonly SeenSet[])[];
}

/** The number a design tool needs for the corner the browser draws. */
function radiusOf({ ground, box: [, , width, height] }: SeenLayer): number {
  if (ground === undefined) return 0;
  return ground.isSquircle
    ? drawnRadius(ground.radius, width, height)
    : ground.radius;
}

/** Of two corners on one side both give way where it is too short for them, as in the browser. */
export function cornersOf({
  ground,
  box: [, , width, height],
}: SeenLayer): readonly number[] | undefined {
  if (ground?.corners === undefined) return undefined;
  const [a = 0, b = 0, c = 0, d = 0] = ground.corners;
  const share = Math.min(
    1,
    ...[
      [width, a + b],
      [height, b + c],
      [width, c + d],
      [height, d + a],
    ].map(([side = 0, sum = 0]) => (sum === 0 ? 1 : side / sum)),
  );
  const extent = ground.isSquircle ? squircleExtent : 1;
  return ground.corners.map((each) => (each * share) / extent);
}

const cornerSides = ["top-left", "top-right", "bottom-right", "bottom-left"];

const sideNames = ["top", "right", "bottom", "left"] as const;

const sameShadow = (value: string) => value.replace(/\s+/g, " ");

// A line drawn inside, listed before a shadow, is read as a line; what is left is the token.
const beneathLine = (value: string) =>
  value.replace(/^(?:[^,(]*\([^)]*\)[^,]*?\binset\b[^,]*,\s*)+/, "");

export function drawSets(
  { part, marked, real, corners }: Readings,
  palette: Palette,
  measures: Measures,
  tokens: SeenTokens,
): readonly DrawnSet[] {
  const shadows = new Map(
    tokens.shadows.map(({ name, value }) => [sameShadow(value), name]),
  );

  function draw(
    place: string,
    variant: Variant,
    [light, dark]: readonly [SeenLayer, SeenLayer],
    looks: readonly SeenLayer[],
    scales: readonly SeenLayer[],
    keepsSize: boolean,
  ): Drawn {
    const color = (
      role: string,
      of: (layer: SeenLayer) => string | undefined,
    ): Named | undefined =>
      of(light) === undefined && of(dark) === undefined
        ? undefined
        : palette.of(
            `${place}/${role}`,
            variant,
            [of(light), of(dark)],
            looks.map(of),
          );
    const length = (role: string, value: number | undefined, border = 0) =>
      value === undefined
        ? zero
        : measures.of(`${place}/${role}`, variant, value, {
            border,
            keepsSize,
          });
    const { ground, layout } = light;
    const line = color("line", ({ ground: each }) => each?.line?.color);
    const outer = color(
      "outer-line",
      ({ ground: each }) => each?.outerLine?.color,
    );
    const lineWidth = ground?.line?.width ?? ground?.outerLine?.width;
    const room = (side: number) =>
      [layout?.padding[side] ?? 0, layout?.border[side] ?? 0] as const;
    const same = (a: number, b: number) =>
      room(a).every(
        (each, index) => Math.abs(each - (room(b)[index] ?? 0)) < 1e-6,
      );
    const isEven = [1, 2, 3].every((side) => same(0, side));
    const roleOf = (side: number) =>
      isEven
        ? "padding"
        : side % 2 === 0
          ? same(0, 2)
            ? "padding-block"
            : `padding-${sideNames[side]}`
          : same(1, 3)
            ? "padding-inline"
            : `padding-${sideNames[side]}`;
    const cast = ground?.shadow;
    const shadow =
      cast === undefined
        ? undefined
        : (shadows.get(sameShadow(looks[0]?.ground?.shadow ?? cast)) ??
          shadows.get(
            sameShadow(beneathLine(looks[0]?.ground?.shadow ?? cast)),
          ));
    if (cast !== undefined && shadow === undefined)
      throw new Error(`${place}: its shadow is no token (${cast})`);
    const gradientOf = (
      role: string,
      of: (layer: SeenLayer) => SeenGradient | undefined,
    ): DrawnGradient | undefined => {
      const seen = of(light);
      return (
        seen && {
          seen,
          stops: seen.stops.map(
            (_, index) =>
              color(
                `${role}-${index + 1}`,
                (layer) => of(layer)?.stops[index]?.color,
              ) as Named,
          ),
        }
      );
    };
    const paints = (
      role: string,
      of: (layer: SeenLayer) => SeenDrawing["paths"] | undefined,
    ): readonly DrawnPath[] =>
      (of(light) ?? []).map((_, index) => {
        const at = index === 0 ? "" : `-${index + 1}`;
        return {
          stroke: color(
            `${role}stroke${at}`,
            (layer) => of(layer)?.[index]?.stroke,
          ),
          fill: color(`${role}fill${at}`, (layer) => of(layer)?.[index]?.fill),
          gradient: gradientOf(
            `${role}gradient${at}`,
            (layer) => of(layer)?.[index]?.gradient,
          ),
        };
      });
    const names = light.children.map(({ name }) => name);
    const [, , width, height] = light.box;
    const isBox =
      light.use === undefined &&
      light.text === undefined &&
      light.icon === undefined;
    return {
      seen: light,
      fills: [
        color("ground", ({ ground: each }) => each?.background),
        color("shade", ({ ground: each }) => each?.shade),
      ].filter((each) => each !== undefined),
      gradient: gradientOf("gradient", ({ ground: each }) => each?.gradient),
      line:
        lineWidth === undefined
          ? undefined
          : {
              color: (line ?? outer) as Named,
              width: length("line-width", lineWidth),
              isOutside: line === undefined,
              sides: ground?.line?.sides,
            },
      radius: measures.corner(
        `${place}/radius`,
        variant,
        radiusOf(light),
        scales.map(radiusOf),
      ),
      corners: cornersOf(light)?.map((corner, index) =>
        measures.corner(
          `${place}/radius-${cornerSides[index]}`,
          variant,
          corner,
          scales.map((each) => cornersOf(each)?.[index] ?? corner),
        ),
      ),
      shadow,
      width: length(
        "width",
        isBox &&
          light.width === "fixed" &&
          !light.isSampleWidth &&
          light.absolute?.horizontal !== "stretch"
          ? width
          : undefined,
      ),
      height: length(
        "height",
        isBox &&
          light.height === "fixed" &&
          light.absolute?.vertical !== "stretch"
          ? height
          : undefined,
      ),
      minWidth: length("min-width", light.minWidth),
      minHeight: length("min-height", light.minHeight),
      maxWidth: length("max-width", light.maxWidth),
      opacity: length(
        "opacity",
        light.opacity < 0.999 ? light.opacity * 100 : undefined,
      ),
      gap: length(
        "gap",
        light.children.length > 1 || light.slotProperty !== undefined
          ? layout?.gap
          : undefined,
      ),
      padding: [0, 1, 2, 3].map((side) => length(roleOf(side), ...room(side))),
      ink: color("ink", ({ text, icon }) => text?.color ?? icon?.color),
      decoration: color("decoration", ({ text }) => text?.decoration?.color),
      paths: paints("", ({ drawing }) => drawing?.paths),
      inks: paints("ink-", ({ use }) => use?.inks),
      children: light.children.map((child, index) => {
        const at = (layer: SeenLayer) => {
          const found = layer.children[index];
          if (found?.name !== child.name)
            throw new Error(
              `${place}: "${child.name}" is not there on every side and in every theme`,
            );
          return found;
        };
        const name =
          names.indexOf(child.name) === index
            ? child.name
            : `${child.name}-${names.slice(0, index).filter((each) => each === child.name).length + 1}`;
        return draw(
          `${place}/${name}`,
          variant,
          [child, at(dark)],
          looks.map(at),
          scales.map(at),
          keepsSize,
        );
      }),
    };
  }

  const [lightSets, darkSets] = marked;
  return lightSets.map((set, setIndex) => ({
    part,
    set,
    variants: set.seen.map(({ variant, isOnDesk, layer }, index) => {
      const at = (sets: readonly SeenSet[]) => {
        const found = sets[setIndex]?.seen[index]?.layer;
        if (found === undefined)
          throw new Error(`${set.component} is not in every look`);
        return found;
      };
      return {
        variant,
        isOnDesk,
        layer: draw(
          set.component,
          variant,
          [layer, at(darkSets)],
          real.map(at),
          corners.map(at),
          set.keepsSize,
        ),
      };
    }),
  }));
}
