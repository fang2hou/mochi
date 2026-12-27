import { slotMinutes, type TimeRange } from "./time-slots";

export interface AvailabilityPerson {
  readonly id: string;
  readonly name: string;
  // Only when, never what: the names of appointments have no place here.
  readonly busy: readonly BusyTime[];
  // The calendar has not come yet, so the person counts for nothing so far.
  readonly loading?: boolean;
}

export interface BusyTime extends TimeRange {
  // Outside the working hours of the person, such as the night in another time zone.
  readonly away?: boolean;
}

// A stretch of one day in which the same people cannot.
export interface Stretch extends TimeRange {
  readonly missing: readonly string[];
}

const minuteMs = 60_000;
const slotMs = slotMinutes * minuteMs;

const overlaps = (one: TimeRange, other: TimeRange) =>
  one.start < other.end && other.start < one.end;

export const missingAt = (
  people: readonly AvailabilityPerson[],
  range: TimeRange,
): readonly string[] =>
  people
    .filter(
      ({ busy, loading }) =>
        loading !== true && busy.some((time) => overlaps(time, range)),
    )
    .map(({ id }) => id);

export function stretchesOf(
  people: readonly AvailabilityPerson[],
  { start, end }: TimeRange,
): readonly Stretch[] {
  const edges = new Set([start, end]);
  for (const { busy } of people)
    for (const time of busy)
      for (const edge of [time.start, time.end])
        if (edge > start && edge < end) edges.add(edge);
  const sorted = [...edges].toSorted((a, b) => a - b);
  const stretches: Stretch[] = [];
  for (const [index, from] of sorted.slice(0, -1).entries()) {
    const to = sorted[index + 1] ?? end;
    const missing = missingAt(people, { start: from, end: to });
    const last = stretches.at(-1);
    if (last !== undefined && last.missing.join() === missing.join())
      stretches[stretches.length - 1] = { ...last, end: to };
    else stretches.push({ start: from, end: to, missing });
  }
  return stretches;
}

// Where everybody is free for at least so many minutes.
export const commonTimes = (
  people: readonly AvailabilityPerson[],
  span: TimeRange,
  minutes: number,
): readonly TimeRange[] =>
  stretchesOf(people, span)
    .filter(
      ({ missing, start, end }) =>
        missing.length === 0 && end - start >= minutes * minuteMs,
    )
    .map(({ start, end }) => ({ start, end }));

// A time of this length on the grid of 15 minutes, nowhere outside the hours shown.
export function placedIn(
  { start: from, end: to }: TimeRange,
  wished: number,
  lengthMs: number,
): TimeRange {
  const steps = Math.round((wished - from) / slotMs);
  const start = Math.max(from, Math.min(from + steps * slotMs, to - lengthMs));
  return { start, end: start + lengthMs };
}

// From the slot the hand came down in to the one it is in now.
export function drawnIn(
  { start: from, end: to }: TimeRange,
  anchor: number,
  now: number,
): TimeRange {
  const slot = (time: number) => Math.floor((time - from) / slotMs);
  const [first, last] = [slot(anchor), slot(now)].toSorted((a, b) => a - b);
  return {
    start: Math.max(from, from + (first ?? 0) * slotMs),
    end: Math.min(to, from + ((last ?? 0) + 1) * slotMs),
  };
}

const dayHours = 24;
const nightBegins = 22;
const nightEnds = 7;

// The hour on a clock that goes `offset` minutes ahead of this one.
export const hourElsewhere = (hour: number, offset: number): number =>
  (((hour + offset / 60) % dayHours) + dayHours) % dayHours;

export const isNightHour = (hour: number): boolean =>
  hour >= nightBegins || hour < nightEnds;

export const listNames = (names: readonly string[], locale: string): string =>
  new Intl.ListFormat(locale, { type: "conjunction", style: "narrow" }).format(
    names,
  );
