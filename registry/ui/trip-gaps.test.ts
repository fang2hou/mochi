import { expect, test } from "bun:test";
import { gapsOf, movedStops, withLeaving } from "./trip-gaps";

const minute = 60_000;
const stop = (id: string, start: number, end: number) => ({
  id,
  start: start * minute,
  end: end * minute,
});

test("a gap says how tight it is", () => {
  const stops = [
    stop("train", 0, 100),
    stop("walk", 100, 120),
    stop("meeting", 131, 200),
    stop("ride", 235, 250),
    stop("home", 400, 500),
    stop("late", 490, 510),
  ];
  expect(
    gapsOf(stops, 15).map(({ before, minutes, state }) => [
      before,
      minutes,
      state,
    ]),
  ).toEqual([
    ["meeting", 11, "tight"],
    ["ride", 35, "short"],
    ["home", 150, "free"],
    ["late", -10, "missed"],
  ]);
  expect(gapsOf(stops, 15).map(({ pinch }) => pinch)).toEqual([
    0.98, 0.5, 0, 1,
  ]);
});

test("only a stop at another time has moved", () => {
  const before = [stop("train", 0, 100), stop("walk", 100, 120)];
  const now = [
    stop("train", 30, 130),
    stop("walk", 100, 120),
    stop("new", 1, 2),
  ];
  expect(movedStops(before, now)).toEqual(["train"]);
});

test("what goes keeps its place until it has closed", () => {
  const [a, b, c, d] = ["a", "b", "c", "d"].map((id) => ({ id })) as [
    { id: string },
    { id: string },
    { id: string },
    { id: string },
  ];
  expect(withLeaving([a, b, c], [a, d, c])).toEqual([a, b, d, c]);
  expect(withLeaving([a, b], [b])).toEqual([a, b]);
});
