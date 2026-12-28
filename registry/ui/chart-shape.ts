export type Reading = number | null;

export interface ChartPoint {
  readonly key: string;
  // Its middle, as a share of the width.
  readonly x: number;
  readonly values: readonly Reading[];
}

// What is drawn in one frame, in shares of the plot, so another size needs no calculation.
export interface ChartLook {
  readonly low: number;
  readonly high: number;
  readonly points: readonly ChartPoint[];
}

export interface Span {
  readonly from: number;
  readonly to: number;
}

// Round steps of 1, 2, 2.5 or 5, from below the least value to above the greatest.
export function ticksOf(low: number, high: number, wished = 4): number[] {
  const span = high - low || Math.abs(high) || 1;
  const rough = span / wished;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step =
    power * ([1, 2, 2.5, 5, 10].find((each) => each * power >= rough) ?? 10);
  const first = Math.floor(low / step + 1e-9);
  const last = Math.max(Math.ceil(high / step - 1e-9), first + 1);
  return Array.from({ length: last - first + 1 }, (_, index) =>
    Number(((first + index) * step).toPrecision(12)),
  );
}

// Where the pieces of one column stand. Stacked, what is above zero grows up and what is below it down.
export function spansOf(
  values: readonly Reading[],
  stacked: boolean,
): readonly Span[] {
  let [up, down] = [0, 0];
  return values.map((value) => {
    const size = value ?? 0;
    if (!stacked) return { from: 0, to: size };
    const from = size < 0 ? down : up;
    if (size < 0) down += size;
    else up += size;
    return { from, to: from + size };
  });
}

const rounded = (value: number) => Math.round(value * 1000) / 1000;

type Place = readonly [x: number, y: number];

// How steep the curve is at each point: never so steep that it goes past a value (Fritsch and Carlson).
function slopesOf(places: readonly Place[]): readonly number[] {
  const steps = places
    .slice(1)
    .map(([x, y], index) => (y - places[index]![1]) / (x - places[index]![0]));
  return places.map((_, index) => {
    const [before, after] = [steps[index - 1], steps[index]];
    if (before === undefined || after === undefined)
      return before ?? after ?? 0;
    return before * after <= 0 ? 0 : (2 * before * after) / (before + after);
  });
}

const curve = (places: readonly Place[]): string => {
  const slopes = slopesOf(places);
  return places
    .slice(1)
    .map(([x, y], index) => {
      const [startX, startY] = places[index]!;
      const third = (x - startX) / 3;
      const handles = [
        startX + third,
        startY + slopes[index]! * third,
        x - third,
        y - slopes[index + 1]! * third,
        x,
        y,
      ];
      return `C${handles.map(rounded).join(" ")}`;
    })
    .join("");
};

const shareOf = (value: number, { low, high }: ChartLook) =>
  (value - low) / (high - low);

interface Edge {
  readonly x: number;
  readonly from: number;
  readonly to: number;
}

// The line of a series in a box of 100 by 100, and the area down to where it stands. A missing value parts it.
export function pathsOf(
  look: ChartLook,
  series: number,
  stacked: boolean,
): { readonly line: string; readonly area: string } {
  const runs: Edge[][] = [[]];
  for (const { x, values } of look.points) {
    const span = spansOf(values, stacked)[series];
    if (span === undefined || typeof values[series] !== "number") runs.push([]);
    else
      runs.at(-1)!.push({
        x: x * 100,
        from: (1 - Math.min(Math.max(shareOf(span.from, look), 0), 1)) * 100,
        to: (1 - shareOf(span.to, look)) * 100,
      });
  }
  const drawn = runs
    .filter((run) => run.length > 0)
    .map((run) => {
      const top = run.map(({ x, to }) => [x, to] as const);
      const foot = run.map(({ x, from }) => [x, from] as const).toReversed();
      const start = `M${rounded(top[0]![0])} ${rounded(top[0]![1])}`;
      const line = `${start}${run.length > 1 ? curve(top) : "h0.01"}`;
      const back = `L${rounded(foot[0]![0])} ${rounded(foot[0]![1])}`;
      return { line, area: `${line}${back}${curve(foot)}Z` };
    });
  return {
    line: drawn.map(({ line }) => line).join(""),
    area: drawn.map(({ area }) => area).join(""),
  };
}

export const percent = (share: number) => `${rounded(share * 100)}%`;

export const heightOf = (value: number, look: ChartLook) =>
  percent(shareOf(value, look));

// One share of a ring around (100, 100), clockwise from the top.
export function arcOf(
  from: number,
  to: number,
  outer: number,
  inner: number,
): string {
  // A whole ring would begin and end in one point, which draws nothing.
  const end = Math.min(to, from + 0.99999);
  const at = (share: number, radius: number) => {
    const angle = share * 2 * Math.PI;
    return `${rounded(100 + Math.sin(angle) * radius)} ${rounded(100 - Math.cos(angle) * radius)}`;
  };
  const large = end - from > 0.5 ? 1 : 0;
  return `M${at(from, outer)}A${outer} ${outer} 0 ${large} 1 ${at(end, outer)}L${at(end, inner)}A${inner} ${inner} 0 ${large} 0 ${at(from, inner)}Z`;
}

const between = (from: number, to: number, share: number) =>
  from + (to - from) * share;

export function mixLooks(
  from: ChartLook,
  to: ChartLook,
  share: number,
): ChartLook {
  return {
    low: between(from.low, to.low, share),
    high: between(from.high, to.high, share),
    points: to.points.map((point, index) => {
      const start = from.points[index] ?? point;
      return {
        key: point.key,
        x: between(start.x, point.x, share),
        values: point.values.map((value, series) => {
          const was = start.values[series];
          return value === null || typeof was !== "number"
            ? value
            : between(was, value, share);
        }),
      };
    }),
  };
}

// Where the points of the next look come from. One that was there goes on from its place; a new one comes in beside
// its nearest neighbour, at that one's height or, for bars, from the ground.
export function departureOf(
  now: ChartLook,
  next: ChartLook,
  fromGround: boolean,
): ChartLook {
  const known = new Map(now.points.map((point) => [point.key, point]));
  const kept = next.points.flatMap(({ key }, index) =>
    known.has(key) ? [index] : [],
  );
  return {
    low: now.low,
    high: now.high,
    points: next.points.map((point, index) => {
      const own = known.get(point.key);
      if (own !== undefined) return own;
      const near = kept.reduce<number | undefined>(
        (best, each) =>
          best === undefined || Math.abs(each - index) < Math.abs(best - index)
            ? each
            : best,
        undefined,
      );
      const neighbour = near === undefined ? undefined : next.points[near];
      const was = neighbour && known.get(neighbour.key);
      const other = was ?? (near === undefined ? now.points[index] : undefined);
      return {
        key: point.key,
        x: was && neighbour ? was.x + point.x - neighbour.x : point.x,
        values: point.values.map((value, series) =>
          fromGround && was !== undefined
            ? 0
            : (other?.values[series] ?? (fromGround ? 0 : value)),
        ),
      };
    }),
  };
}

// Every how many points a name stands, so that none touches the next. Where the points reach the edges the last name
// ends with its point and comes half its width closer to the one before.
export const nameStep = (
  count: number,
  room: number,
  widest: number,
  toTheEdge = false,
) =>
  Math.max(
    1,
    Math.ceil(
      (widest * (toTheEdge ? 1.5 : 1) + 12) /
        Math.max(room / (toTheEdge ? Math.max(count - 1, 1) : count), 1),
    ),
  );

const leastDayPx = 6;
const aMonth = 30;

// How many of so many days a strip shows: all, or else whole months of thirty, or else what fits. A narrower bar could
// neither be seen nor pointed at.
export function daysThatFit(count: number, room: number): number {
  const fitting = Math.max(Math.floor(room / leastDayPx), 1);
  if (fitting >= count) return count;
  return fitting < aMonth ? fitting : fitting - (fitting % aMonth);
}
