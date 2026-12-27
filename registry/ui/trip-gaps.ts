import type { TimeRange } from "./time-slots";

export interface Placed extends TimeRange {
  readonly id: string;
}

export interface TripGap {
  // The gap is named by the stop after it.
  readonly before: string;
  readonly minutes: number;
  // How far the strand is pinched, from 0 where there is time enough to 1 where hardly any is left.
  readonly pinch: number;
  readonly state: "tight" | "short" | "free" | "missed";
}

const minuteMs = 60_000;
const pinchedAt = 10;
const roomyAt = 60;

export const minutesOf = ({ start, end }: TimeRange): number =>
  Math.round((end - start) / minuteMs);

// The time between each stop and the one after it. Stops that follow at once have none.
export function gapsOf(
  stops: readonly Placed[],
  tightMinutes: number,
): readonly TripGap[] {
  return stops.flatMap((stop, index) => {
    const last = stops[index - 1];
    if (last === undefined) return [];
    const minutes = minutesOf({ start: last.end, end: stop.start });
    if (minutes === 0) return [];
    const share = (minutes - pinchedAt) / (roomyAt - pinchedAt);
    return {
      before: stop.id,
      minutes,
      pinch: 1 - Math.min(1, Math.max(0, share)),
      state:
        minutes < 0
          ? "missed"
          : minutes < tightMinutes
            ? "tight"
            : minutes < roomyAt
              ? "short"
              : "free",
    };
  });
}

// The stops that stand at another time than before.
export function movedStops(
  before: readonly Placed[],
  now: readonly Placed[],
): readonly string[] {
  const old = new Map(before.map((stop) => [stop.id, stop]));
  return now
    .filter(({ id, start, end }) => {
      const known = old.get(id);
      return (
        known !== undefined && (known.start !== start || known.end !== end)
      );
    })
    .map(({ id }) => id);
}

// What has gone stays in its place among the others until it has closed.
export function withLeaving<Item extends { readonly id: string }>(
  shown: readonly Item[],
  now: readonly Item[],
): readonly Item[] {
  const next = [...now];
  const ids = new Set(now.map(({ id }) => id));
  for (const [index, item] of shown.entries()) {
    if (ids.has(item.id)) continue;
    const previous = shown[index - 1]?.id;
    next.splice(next.findIndex(({ id }) => id === previous) + 1, 0, item);
  }
  return next;
}
