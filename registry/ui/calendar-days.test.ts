import { expect, test } from "bun:test";
import {
  bandsOf,
  blanksBefore,
  isRedWeekday,
  monthsBetween,
  movedDay,
  parseIso,
  rangeOf,
  weekOfRegion,
  weekStartOf,
} from "./calendar-days";

const day = (year: number, month: number, date: number) => ({
  year,
  month,
  day: date,
});

test("starts the grid at the first day of the week", () => {
  const december = { year: 2026, month: 11 };
  expect(blanksBefore(december, 0)).toBe(2);
  expect(blanksBefore(december, 1)).toBe(1);
  expect(blanksBefore({ year: 2026, month: 10 }, 1)).toBe(6);
});

test("moves across months and years", () => {
  expect(movedDay("ArrowRight", day(2026, 11, 31), 0)).toEqual(day(2027, 0, 1));
  expect(movedDay("ArrowUp", day(2026, 11, 3), 0)).toEqual(day(2026, 10, 26));
  expect(movedDay("PageUp", day(2026, 2, 31), 0)).toEqual(day(2026, 1, 28));
  expect(movedDay("Enter", day(2026, 2, 31), 0)).toBeUndefined();
});

test("finds the ends of the week by its first day", () => {
  const sunday = day(2026, 11, 27);
  expect(movedDay("Home", sunday, 0)).toEqual(sunday);
  expect(movedDay("Home", sunday, 1)).toEqual(day(2026, 11, 21));
  expect(movedDay("End", sunday, 0)).toEqual(day(2027, 0, 2));
});

test("mirrors the arrow keys from right to left", () => {
  expect(movedDay("ArrowLeft", day(2026, 11, 31), 6, true)).toEqual(
    day(2027, 0, 1),
  );
});

test("starts the week as the region does", () => {
  const starts = ["ja", "zh", "ko", "en", "en-GB", "de", "pt-BR", "ar-EG"];
  expect(starts.map(weekStartOf)).toEqual([0, 1, 0, 0, 1, 1, 0, 6]);
  expect(weekOfRegion("GB").firstDay).toBe(1);
  expect(weekOfRegion("BR").firstDay).toBe(7);
  expect(weekOfRegion("EG")).toEqual({ firstDay: 6, weekend: [5, 6] });
});

test("sets the days off in red", () => {
  const red = (locale: string) =>
    [0, 1, 2, 3, 4, 5, 6].filter((weekday) => isRedWeekday(weekday, locale));
  expect(["ja", "zh", "ko", "en-GB", "fr", "ar-EG"].map(red)).toEqual([
    [0],
    [0, 6],
    [0],
    [],
    [0, 6],
    [5, 6],
  ]);
});

test("reads only complete dates", () => {
  expect(parseIso("2026-12-07")).toEqual(day(2026, 11, 7));
  expect(parseIso("2026-12")).toBeUndefined();
  expect(
    monthsBetween({ year: 2026, month: 11 }, { year: 2027, month: 0 }),
  ).toBe(1);
});

test("a range goes either way, but not across a day that is taken", () => {
  const isTaken = (iso: string) => iso === "2027-03-01";
  expect(rangeOf("2027-02-20", "2027-02-10", isTaken)).toEqual({
    from: "2027-02-10",
    to: "2027-02-20",
  });
  expect(rangeOf("2027-02-27", "2027-03-03", isTaken)).toBeUndefined();
});

test("a stay of nights ends on a day that is taken, and never on its first one", () => {
  const isTaken = (iso: string) => iso === "2027-03-01";
  const stay = (one: string, other: string) =>
    rangeOf(one, other, isTaken, "nights");
  expect(stay("2027-02-26", "2027-03-01")).toEqual({
    from: "2027-02-26",
    to: "2027-03-01",
  });
  expect(stay("2027-02-26", "2027-03-02")).toBeUndefined();
  expect(stay("2027-03-01", "2027-03-02")).toBeUndefined();
  expect(stay("2027-02-26", "2027-02-26")).toBeUndefined();
});

test("each week has the part of the range that lies in the month", () => {
  const range = { from: "2026-12-10", to: "2027-01-04" };
  expect(bandsOf({ year: 2026, month: 11 }, 1, range)).toEqual([
    { week: 1, before: 3, after: 0 },
    { week: 2, before: 0, after: 0 },
    { week: 3, before: 0, after: 0 },
    { week: 4, before: 0, after: 3 },
  ]);
  expect(bandsOf({ year: 2027, month: 0 }, 1, range)).toEqual([
    { week: 0, before: 4, after: 0 },
    { week: 1, before: 0, after: 6 },
  ]);
});
