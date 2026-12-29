import type { Day } from "./calendar-days";

export interface Moment extends Day {
  // 0 is Sunday.
  readonly weekday: number;
  readonly hour: number;
  readonly minute: number;
}

// A name such as "Asia/Tokyo". Without one it is the zone of the machine.
export type TimeZone = string | undefined;

const clocks = new Map<string, Intl.DateTimeFormat>();

function clockIn(timeZone: string): Intl.DateTimeFormat {
  const known = clocks.get(timeZone);
  if (known !== undefined) return known;
  const clock = new Intl.DateTimeFormat("en-US", {
    timeZone,
    calendar: "gregory",
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  });
  clocks.set(timeZone, clock);
  return clock;
}

// What calendar and clock say there at this moment.
export function momentOf(epochMs: number, timeZone?: TimeZone): Moment {
  if (timeZone === undefined) {
    const date = new Date(epochMs);
    return {
      year: date.getFullYear(),
      month: date.getMonth(),
      day: date.getDate(),
      weekday: date.getDay(),
      hour: date.getHours(),
      minute: date.getMinutes(),
    };
  }
  const said = new Map(
    clockIn(timeZone)
      .formatToParts(epochMs)
      .map(({ type, value }) => [type, Number(value)]),
  );
  const read = (part: Intl.DateTimeFormatPartTypes) => said.get(part) ?? 0;
  const [year, month, day] = [read("year"), read("month") - 1, read("day")];
  return {
    year,
    month,
    day,
    weekday: new Date(Date.UTC(year, month, day)).getUTCDay(),
    hour: read("hour"),
    minute: read("minute"),
  };
}

// The moment at which the clock there has gone so many minutes into the day.
export function epochOf(
  { year, month, day }: Day,
  minutes: number,
  timeZone?: TimeZone,
): number {
  if (timeZone === undefined)
    return new Date(year, month, day, 0, minutes).getTime();
  const wanted = Date.UTC(year, month, day, 0, minutes);
  const ahead = (epochMs: number) => {
    const at = momentOf(epochMs, timeZone);
    return (
      Date.UTC(at.year, at.month, at.day, at.hour, at.minute) -
      Math.floor(epochMs / 60_000) * 60_000
    );
  };
  // Twice, for the clock may be put forward or back between the guess and the moment.
  return wanted - ahead(wanted - ahead(wanted));
}
