import { squircleExtent } from "../marks";

type Point = readonly [x: number, y: number];

/**
 * The squircle of the browser is a curve of the fourth degree in a box of `radius`; it first makes the radius as small
 * as half the box. Of all corners a design tool can draw, the one with full smoothing and a radius of 1/1.85 lies
 * nearest: 0.24 % of the radius away at most, where 60 % smoothing, the usual value, leaves 1.1 %.
 */
export const smoothing = 1;

export const drawnRadius = (css: number, width: number, height: number) =>
  Math.min(css, width / 2, height / 2) / squircleExtent;

const steps = 90;
const through = <Result>(make: (share: number) => Result) =>
  Array.from({ length: steps + 1 }, (_, index) => make(index / steps));

export function squircleOutline(
  css: number,
  width: number,
  height: number,
): readonly Point[] {
  const radius = Math.min(css, width / 2, height / 2);
  return through((share) => {
    const angle = (share * Math.PI) / 2;
    const [across, down] = [Math.cos(angle), Math.sin(angle)];
    const reach = radius / (across ** 4 + down ** 4) ** 0.25;
    return [radius - reach * down, radius - reach * across];
  });
}

/** The corner as FigCraft and Figma draw it: an arc between two curves that lead into the edges. */
export function smoothedOutline(
  given: number,
  wished: number,
  width: number,
  height: number,
): readonly Point[] {
  const half = Math.min(width, height) / 2;
  const radius = Math.min(given, half);
  if (radius <= 0) return [[0, 0]];
  const smooth = Math.max(0, Math.min(wished, half / radius - 1));
  const degrees = Math.PI / 180;
  const arc = 90 * (1 - smooth);
  const chord = Math.sin((arc / 2) * degrees) * radius * Math.SQRT2;
  const lead = radius * Math.tan(((90 - arc) / 4) * degrees);
  const c = lead * Math.cos(45 * smooth * degrees);
  const d = c * Math.tan(45 * smooth * degrees);
  const start = (1 + smooth) * radius;
  const b = (start - chord - c - d) / 3;
  const controls: readonly Point[] = [
    [start, 0],
    [start - 2 * b, 0],
    [start - 3 * b, 0],
    [start - 3 * b - c, d],
  ];
  const curve = through((share): Point => {
    const weights = [
      (1 - share) ** 3,
      3 * (1 - share) ** 2 * share,
      3 * (1 - share) * share ** 2,
      share ** 3,
    ];
    const at = (axis: 0 | 1) =>
      controls.reduce(
        (all, point, index) => all + point[axis] * (weights[index] ?? 0),
        0,
      );
    return [at(0), at(1)];
  });
  const from = Math.atan2(d - radius, start - 3 * b - c - radius);
  const round = through((share): Point => {
    const angle = from - arc * degrees * share;
    return [
      radius + radius * Math.cos(angle),
      radius + radius * Math.sin(angle),
    ];
  });
  return [
    ...curve,
    ...round,
    ...curve.map(([x, y]): Point => [y, x]).reverse(),
  ];
}

const toSegment = ([x, y]: Point, [ax, ay]: Point, [bx, by]: Point) => {
  const [dx, dy] = [bx - ax, by - ay];
  const length = dx * dx + dy * dy;
  const share =
    length === 0
      ? 0
      : Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / length));
  return Math.hypot(x - ax - share * dx, y - ay - share * dy);
};

/** The largest distance between two outlines of one corner, in pixels. */
export function cornersApart(a: readonly Point[], b: readonly Point[]): number {
  const far = 1e4;
  // From the upper edge to the left one, and on along both.
  const whole = (outline: readonly Point[]): readonly Point[] => {
    const isDown = (outline[0]?.[0] ?? 0) >= (outline.at(-1)?.[0] ?? 0);
    return [[far, 0], ...(isDown ? outline : outline.toReversed()), [0, far]];
  };
  const [one, other] = [whole(a), whole(b)];
  const most = (from: readonly Point[], to: readonly Point[]) =>
    Math.max(
      ...from
        .slice(1, -1)
        .map((point) =>
          Math.min(
            ...to
              .slice(1)
              .map((end, index) => toSegment(point, to[index] ?? end, end)),
          ),
        ),
    );
  return Math.max(most(one, other), most(other, one));
}
