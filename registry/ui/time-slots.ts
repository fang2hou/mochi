export interface TimeRange {
  readonly start: number;
  readonly end: number;
}

export const slotMinutes = 15;
const dayMinutes = 24 * 60;

function withValue(values: number[], value: number): number[] {
  return values.includes(value)
    ? values
    : [...values, value].toSorted((a, b) => a - b);
}

const twoDigits = (value: number) => String(value).padStart(2, "0");

// "09:30", as a field of the browser writes a time.
export const clockOf = (minutes: number): string =>
  `${twoDigits(Math.floor(minutes / 60))}:${twoDigits(minutes % 60)}`;

export function minutesOf(clock: string): number | undefined {
  const [, hours, minutes] = /^([01]\d|2[0-3]):([0-5]\d)/.exec(clock) ?? [];
  return hours === undefined ? undefined : Number(hours) * 60 + Number(minutes);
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

// Two times of the day. An end that is not after the start is on the next day, so no range is ever backwards.
export interface ClockRange {
  readonly start: string;
  readonly end: string;
}

export interface ClockLimits {
  readonly step: number;
  readonly min?: string | undefined;
  readonly max?: string | undefined;
  readonly unavailable?: ((time: string) => boolean) | undefined;
}

export const clockOnAnyDay = (minutes: number): string =>
  clockOf(minutes % dayMinutes);

// The end counted from the midnight before the start, so one on the next day lies past 24:00.
export const endAfter = (start: number, end: number): number =>
  end > start ? end : end + dayMinutes;

export const isNextDay = (minutes: number): boolean => minutes >= dayMinutes;

// The last end there is: `max`, or a day after the start less one step.
const lastEnd = (start: number, { max, step }: ClockLimits) =>
  minutesOf(max ?? "") ?? start + dayMinutes - Math.max(1, step);

const marksBetween = (start: number, end: number, limits: ClockLimits) => {
  const step = Math.max(1, limits.step);
  const origin = minutesOf(limits.min ?? "") ?? 0;
  const marks: number[] = [];
  for (
    let at = origin + (Math.floor((start - origin) / step) + 1) * step;
    at < end;
    at += step
  )
    marks.push(at);
  return marks;
};

// Whether nothing between the two is taken. A range may end where something taken begins.
export function isFree(
  start: number,
  end: number,
  limits: ClockLimits,
): boolean {
  const { unavailable } = limits;
  return (
    end > start &&
    end <= lastEnd(start, limits) &&
    start >= (minutesOf(limits.min ?? "") ?? 0) &&
    ![start, ...marksBetween(start, end, limits)].some((at) =>
      unavailable?.(clockOnAnyDay(at)),
    )
  );
}

export function endsAfter(
  start: number,
  limits: ClockLimits,
  chosen?: number,
): readonly number[] {
  const last = lastEnd(start, limits);
  const ends = marksBetween(start, last, limits);
  if (last > start) ends.push(last);
  return chosen === undefined ? ends : withValue(ends, chosen);
}

// The end that keeps the length, or the latest one before something taken; none where not even one step is free.
export function endOfLength(
  start: number,
  length: number,
  limits: ClockLimits,
): number | undefined {
  return isFree(start, start + length, limits)
    ? start + length
    : endsAfter(start, limits).findLast(
        (end) => end < start + length && isFree(start, end, limits),
      );
}

// The start that keeps the length before an end, or the earliest one after something taken.
export function startOfLength(
  end: number,
  length: number,
  limits: ClockLimits,
): number | undefined {
  return [Math.max(0, end - length), ...daySlots(limits.step, limits.min)].find(
    (start) => start >= end - length && isFree(start, end, limits),
  );
}

// What somebody typed: "9", "930", "9:30", "９時３０分" or "2:30 pm".
export function typedMinutes(text: string): number | undefined {
  const plain = text.normalize("NFKC").toLowerCase();
  const [first = "", second] = plain.match(/\d+/g) ?? [];
  const isRun = second === undefined && first.length > 2;
  const hours = Number(isRun ? first.slice(0, -2) : first);
  const minutes = Number(isRun ? first.slice(-2) : (second ?? 0));
  if (first === "" || first.length > 4 || hours > 24 || minutes > 59)
    return undefined;
  const isLate = /p|午後|下午|오후/.test(plain) && hours < 12;
  const isEarly = /a|午前|上午|오전/.test(plain) && hours === 12;
  return (
    ((hours + (isLate ? 12 : isEarly ? -12 : 0)) * 60 + minutes) % dayMinutes
  );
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
