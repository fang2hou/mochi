import {
  type AvailabilityPerson,
  type BusyTime,
  commonTimes,
  hourElsewhere,
  isNightHour,
  missingAt,
} from "../../registry/ui/availability-times";
import type { TimeRange } from "../../registry/ui/time-slots";

export type PersonId = "me" | "a" | "b" | "c" | "far";

// Monday to Friday.
export const weekDays: readonly number[] = [25, 26, 27, 28, 29].map((day) =>
  new Date(2027, 0, day).getTime(),
);
export const weekFrom = 9;
export const weekTo = 19;

const minuteMs = 60_000;
const hourMs = 60 * minuteMs;
const workBegins = 8;
const workEnds = 19;

type Hours = readonly (readonly [from: number, to: number])[];

// By day; half past two is 14.5.
const calendars: Readonly<Record<PersonId, readonly Hours[]>> = {
  me: [
    [
      [9, 10],
      [11, 12],
      [14, 15.5],
    ],
    [
      [9, 11.5],
      [13, 14],
    ],
    [
      [10, 12],
      [15, 16.5],
    ],
    [
      [9, 10],
      [13, 15],
    ],
    [
      [9, 10.5],
      [14, 15],
    ],
  ],
  a: [
    [
      [10, 12],
      [13, 14.5],
      [17.5, 19],
    ],
    [
      [9, 10.5],
      [11.5, 12.5],
      [14, 15.5],
    ],
    [
      [9, 11],
      [13, 14.5],
    ],
    [
      [10, 13],
      [16.5, 18],
    ],
    [
      [11, 12.5],
      [15, 16],
    ],
  ],
  b: [
    [
      [9.5, 11],
      [13.5, 17],
    ],
    [
      [10, 12],
      [15, 16.5],
    ],
    [
      [12, 13],
      [14.5, 17],
    ],
    [
      [9, 12],
      [15, 16],
    ],
    [
      [9, 11],
      [12.5, 14],
      [17, 19],
    ],
  ],
  c: [
    [
      [12, 13],
      [15, 16],
      [18, 19],
    ],
    [
      [12.5, 14],
      [18, 19],
    ],
    [
      [11, 12.5],
      [18, 19],
    ],
    [
      [14, 15.5],
      [17, 19],
    ],
    [
      [10, 11.5],
      [14, 16],
    ],
  ],
  far: [[[16, 17]], [[18, 19]], [[13, 14.5]], [[18, 19]], [[12.5, 14]]],
};

const at = (day: number, hour: number) => (weekDays[day] ?? 0) + hour * hourMs;

export const spans: readonly TimeRange[] = weekDays.map((_, day) => ({
  start: at(day, weekFrom),
  end: at(day, weekTo),
}));

// The hours of the week in which it is no working time there.
const awayAt = (offset: number): readonly BusyTime[] =>
  weekDays.flatMap((_, day) => {
    const hours = Array.from(
      { length: weekTo - weekFrom },
      (__, index) => weekFrom + index,
    ).filter((hour) => {
      const there = hourElsewhere(hour, offset);
      return there < workBegins || there >= workEnds;
    });
    return hours.reduce<readonly BusyTime[]>((times, hour) => {
      const last = times.at(-1);
      const next = { start: at(day, hour), end: at(day, hour + 1), away: true };
      return last?.end === next.start
        ? [...times.slice(0, -1), { ...last, end: next.end }]
        : [...times, next];
    }, []);
  });

export interface Changes {
  // Somebody has been booked at this time in the meantime.
  readonly taken?: TimeRange | undefined;
  // And somebody has to leave.
  readonly leaves?: TimeRange | undefined;
}

export function peopleOf(
  names: Readonly<Record<PersonId, string>>,
  offset: number,
  { taken, leaves }: Changes = {},
): readonly AvailabilityPerson[] {
  return (Object.keys(calendars) as PersonId[]).map((id) => ({
    id,
    name: names[id],
    busy: [
      ...calendars[id].flatMap((hours, day) =>
        hours.map(([from, to]) => ({ start: at(day, from), end: at(day, to) })),
      ),
      ...(id === "far" ? awayAt(offset) : []),
      ...(id === "b" && taken !== undefined ? [taken] : []),
      ...(id === "c" && leaves !== undefined ? [leaves] : []),
    ],
  }));
}

export type Reason = "best" | "early" | "straight";

export interface Proposal extends TimeRange {
  readonly reason: Reason;
  // Whom the reason speaks of.
  readonly who?: PersonId;
}

const early = 9;

const hourThere = (time: number, offset: number) => {
  const date = new Date(time);
  return hourElsewhere(date.getHours() + date.getMinutes() / 60, offset);
};

const judge = (
  range: TimeRange,
  people: readonly AvailabilityPerson[],
  offset: number,
): Proposal => {
  if (hourThere(range.start, offset) < early)
    return { ...range, reason: "early", who: "far" };
  const [straight] = missingAt(people, {
    start: range.start - 15 * minuteMs,
    end: range.start,
  });
  return straight === undefined
    ? { ...range, reason: "best" }
    : { ...range, reason: "straight", who: straight as PersonId };
};

const ranks: readonly Reason[] = ["best", "straight", "early"];

// The best time of each opening, and of those the best few, the soonest first among equals.
export function proposalsOf(
  people: readonly AvailabilityPerson[],
  offset: number,
  minutes: number,
): readonly Proposal[] {
  const length = minutes * minuteMs;
  const rank = ({ reason }: Proposal) => ranks.indexOf(reason);
  return spans
    .flatMap((span) => commonTimes(people, span, minutes))
    .flatMap((opening) => {
      const starts: number[] = [];
      for (
        let start = opening.start;
        start + length <= opening.end;
        start += 30 * minuteMs
      )
        starts.push(start);
      return (
        starts
          .map((start) => judge({ start, end: start + length }, people, offset))
          .toSorted((a, b) => rank(a) - rank(b))[0] ?? []
      );
    })
    .toSorted((a, b) => rank(a) - rank(b) || a.start - b.start)
    .slice(0, 3);
}

export const isNightThere = (time: number, offset: number): boolean =>
  isNightHour(hourThere(time, offset));
