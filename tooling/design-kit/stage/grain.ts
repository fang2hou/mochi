import type { SeenDrawing } from "../seen";
import { faded, isClear, px, splitList, wayOf } from "./values";

type Point = readonly [x: number, y: number];
type Paths = SeenDrawing["paths"];

const tidy = (value: number) => Math.round(value * 100) / 100;

/** Stripes between two ends of a way, repeated over the whole box. */
function stripesOf(image: string, width: number, height: number): Paths {
  const way = wayOf(image, width, height);
  if (way === undefined || !way.isRepeated) return [];
  const { across, begins, length, stops } = way;
  const [first, last] = [stops[0]?.at ?? 0, stops.at(-1)?.at ?? 0];
  const every = last - first;
  if (every <= 0) return [];
  const reach = width + height;
  return stops.flatMap(({ color, at }, index) => {
    const end = stops[index + 1];
    if (end === undefined || end.color !== color || isClear(color)) return [];
    const thick = end.at - at;
    if (thick <= 0) return [];
    let d = "";
    for (
      let far = at + thick / 2 - Math.ceil(last / every) * every;
      far < length + thick;
      far += every
    ) {
      const [x, y] = [begins[0] + across[0] * far, begins[1] + across[1] * far];
      const side = lineWithin(
        [x - across[1] * reach, y + across[0] * reach],
        [x + across[1] * reach, y - across[0] * reach],
        [width, height],
        thick / 2,
      );
      if (side !== undefined)
        d += `M${side[0].map(tidy).join(" ")}L${side[1].map(tidy).join(" ")}`;
    }
    return d === ""
      ? []
      : [{ d, stroke: color, fill: undefined, width: thick, isBlunt: true }];
  });
}

/** What of a line lies in a box, or beside it by no more than `room`. */
function lineWithin(
  [ax, ay]: Point,
  [bx, by]: Point,
  size: Point,
  room: number,
): readonly [Point, Point] | undefined {
  let [from, to] = [0, 1];
  for (const [start, way, most] of [
    [ax, bx - ax, size[0]],
    [ay, by - ay, size[1]],
  ] as const) {
    if (Math.abs(way) < 1e-9) {
      if (start < -room || start > most + room) return undefined;
      continue;
    }
    const [one, other] = [(-room - start) / way, (most + room - start) / way];
    from = Math.max(from, Math.min(one, other));
    to = Math.min(to, Math.max(one, other));
  }
  if (to <= from) return undefined;
  const at = (share: number): Point => [
    ax + (bx - ax) * share,
    ay + (by - ay) * share,
  ];
  return [at(from), at(to)];
}

const circle = (x: number, y: number, r: number) =>
  `M${tidy(x - r)} ${tidy(y)}A${r} ${r} 0 1 1 ${tidy(x + r)} ${tidy(y)}A${r} ${r} 0 1 1 ${tidy(x - r)} ${tidy(y)}Z`;

/** A point in the middle of each tile. */
function pointsOf(
  image: string,
  tile: string,
  width: number,
  height: number,
): Paths {
  const [, inside = ""] = /^radial-gradient\((.*)\)$/.exec(image) ?? [];
  const [wide = 0, high = wide] = tile.split(" ").map(px);
  const stops = splitList(inside).filter((each) => /px$/.test(each));
  const [color = "", solid = "0"] =
    /^(.*?) (-?[\d.]+)px$/.exec(stops[0] ?? "")?.slice(1) ?? [];
  const end = px(/([\d.]+)px$/.exec(stops[1] ?? "")?.[1] ?? solid);
  if (color === "" || wide <= 0 || high <= 0 || isClear(color)) return [];
  const r = tidy((Number(solid) + end) / 2);
  let d = "";
  for (let y = high / 2; y - r < height; y += high)
    for (let x = wide / 2; x - r < width; x += wide) d += circle(x, y, r);
  return [{ d, stroke: undefined, fill: color, width: 0 }];
}

/** The pattern of a ground, such as that by which the series of a chart are told apart. */
export function grainOf(
  { backgroundImage, backgroundSize }: CSSStyleDeclaration,
  width: number,
  height: number,
): SeenDrawing | undefined {
  const paths = backgroundImage.startsWith("radial")
    ? pointsOf(backgroundImage, backgroundSize, width, height)
    : stripesOf(backgroundImage, width, height);
  return paths.length === 0 ? undefined : { grid: width, paths };
}

/** The pattern an outline is filled with, as lines and points inside it, in the units of the outline. */
export function patternIn(
  pattern: Element,
  outline: SVGGeometryElement,
): Paths {
  const at = (name: string) => px(pattern.getAttribute(name) ?? "0");
  const [wide, high] = [at("width"), at("height")];
  const shape = pattern.querySelector<SVGGraphicsElement>("path, circle, rect");
  if (shape === null || wide <= 0 || high <= 0) return [];
  const { fill, opacity } = getComputedStyle(shape);
  const turn =
    (px(
      /rotate\((-?[\d.]+)/.exec(
        pattern.getAttribute("patternTransform") ?? "",
      )?.[1] ?? "0",
    ) *
      Math.PI) /
    180;
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  const box = outline.getBBox();
  const isIn = (x: number, y: number) =>
    outline.isPointInFill(new DOMPoint(x, y));
  const one = shape.getBBox();
  const ink = faded(fill, Number(opacity));
  const place = (x: number, y: number): Point => [
    x * cos - y * sin,
    x * sin + y * cos,
  ];
  const middle = [box.x + box.width / 2, box.y + box.height / 2] as const;
  const reach = Math.hypot(box.width, box.height) / 2;
  const [u, v] = [
    middle[0] * cos + middle[1] * sin,
    middle[1] * cos - middle[0] * sin,
  ];
  let d = "";
  if (shape.tagName === "circle") {
    const r = one.width / 2;
    for (let i = Math.floor((u - reach) / wide); i * wide < u + reach; i++)
      for (let j = Math.floor((v - reach) / high); j * high < v + reach; j++) {
        const [x, y] = place(
          i * wide + one.x + r,
          j * high + one.y + one.height / 2,
        );
        const rim = Array.from({ length: 8 }, (_, step) => {
          const angle = (step * Math.PI) / 4;
          return isIn(x + r * Math.cos(angle), y + r * Math.sin(angle));
        });
        if (rim.every(Boolean)) d += circle(x, y, r);
      }
    return d === "" ? [] : [{ d, stroke: undefined, fill: ink, width: 0 }];
  }
  // A tile full from edge to edge one way makes a stripe that way.
  const isUpright = one.height >= high - 0.01;
  const [every, thick, offset, own, along] = isUpright
    ? [wide, one.width, one.x, u, v]
    : [high, one.height, one.y, v, u];
  const step = 0.5;
  for (
    let i = Math.floor((own - reach) / every);
    i * every < own + reach;
    i++
  ) {
    const line = i * every + offset + thick / 2;
    const at = (side: number, far: number) =>
      isUpright ? place(line + side, far) : place(far, line + side);
    let from: number | undefined;
    for (let far = along - reach; far <= along + reach + step; far += step) {
      const isInside = [-thick / 2, 0, thick / 2].every((side) =>
        isIn(...at(side, far)),
      );
      if (isInside) from ??= far;
      else if (from !== undefined) {
        d += `M${at(0, from).map(tidy).join(" ")}L${at(0, far - step)
          .map(tidy)
          .join(" ")}`;
        from = undefined;
      }
    }
  }
  return d === ""
    ? []
    : [{ d, stroke: ink, fill: undefined, width: thick, isBlunt: true }];
}
