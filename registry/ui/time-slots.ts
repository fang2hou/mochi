export interface TimeRange {
  readonly start: number;
  readonly end: number;
}

export const slotMinutes = 15;
const dayMinutes = 24 * 60;
const longestMinutes = 12 * 60;

function midnight(epoch: number): Date {
  const date = new Date(epoch);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function onDay(day: Date, minutes: number): number {
  return new Date(
    day.getFullYear(),
    day.getMonth(),
    day.getDate(),
    0,
    minutes,
  ).getTime();
}

function minutesIntoDay(epoch: number): number {
  const date = new Date(epoch);
  return date.getHours() * 60 + date.getMinutes();
}

function withValue(values: number[], value: number): number[] {
  return values.includes(value)
    ? values
    : [...values, value].toSorted((a, b) => a - b);
}

// Where the columns open while nothing is chosen.
export function usualRange(): TimeRange {
  const day = midnight(Date.now());
  return { start: onDay(day, 9 * 60), end: onDay(day, 10 * 60) };
}

const twoDigits = (value: number) => String(value).padStart(2, "0");

// "09:30", as a field of the browser writes a time.
export const clockOf = (minutes: number): string =>
  `${twoDigits(Math.floor(minutes / 60))}:${twoDigits(minutes % 60)}`;

export function minutesOf(clock: string): number | undefined {
  const [, hours, minutes] = /^([01]\d|2[0-3]):([0-5]\d)/.exec(clock) ?? [];
  return hours === undefined ? undefined : Number(hours) * 60 + Number(minutes);
}

// "2026-12-07T09:30", on the clock of whoever chose it.
export function localTimeOf(epoch: number): string {
  const day = new Date(epoch);
  return `${day.getFullYear()}-${twoDigits(day.getMonth() + 1)}-${twoDigits(day.getDate())}T${clockOf(minutesIntoDay(epoch))}`;
}

// The times of one day in even steps, from `min` to `max`, and `chosen` where it lies between two of them.
export function daySlots(
  step: number,
  min?: string,
  max?: string,
  chosen?: string,
): readonly number[] {
  const first = minutesOf(min ?? "") ?? 0;
  const last = minutesOf(max ?? "") ?? dayMinutes - 1;
  const slots: number[] = [];
  for (let at = first; at <= last; at += Math.max(1, step)) slots.push(at);
  const own = minutesOf(chosen ?? "");
  return own === undefined ? slots : withValue(slots, own);
}

export function startSlots(start: number): number[] {
  const day = midnight(start);
  const grid = Array.from({ length: dayMinutes / slotMinutes }, (_, index) =>
    onDay(day, index * slotMinutes),
  );
  return withValue(grid, start);
}

export function endSlots(range: TimeRange): number[] {
  const day = midnight(range.start);
  const first =
    Math.floor(minutesIntoDay(range.start) / slotMinutes + 1) * slotMinutes;
  const last = minutesIntoDay(range.start) + longestMinutes;
  const grid: number[] = [];
  for (let minutes = first; minutes <= last; minutes += slotMinutes)
    grid.push(onDay(day, minutes));
  return withValue(
    grid.filter((value) => value > range.start),
    range.end,
  );
}

export function withStart(range: TimeRange, start: number): TimeRange {
  return { start, end: start + (range.end - range.start) };
}

export function withEnd(range: TimeRange, end: number): TimeRange | undefined {
  return end > range.start ? { start: range.start, end } : undefined;
}

const pageStep = 4;

export function movedIndex(
  key: string,
  index: number,
  length: number,
): number | undefined {
  const last = length - 1;
  switch (key) {
    case "ArrowDown":
      return Math.min(last, index + 1);
    case "ArrowUp":
      return Math.max(0, index - 1);
    case "PageDown":
      return Math.min(last, index + pageStep);
    case "PageUp":
      return Math.max(0, index - pageStep);
    case "Home":
      return 0;
    case "End":
      return last;
    default:
      return undefined;
  }
}
