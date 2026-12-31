import { expect, test } from "bun:test";
import {
  mostPull,
  pulledTo,
  stretched,
  touchOwner,
  wayTo,
} from "./drawer-pull";

test("a pull starts with the finger, gives less and less and ends at the most", () => {
  const places = [0, 1, 50, 100, 200, 400, 4000].map((way) =>
    stretched(way, 96),
  );
  expect(places[1]).toBeCloseTo(1, 1);
  expect(places[2]).toBeGreaterThan(35);
  expect(places).toEqual(places.toSorted((one, other) => one - other));
  expect(places.at(-1)).toBeLessThanOrEqual(96);
});

test("towards shut it follows the finger as before", () => {
  expect(pulledTo(0, -120, 96)).toBe(-120);
});

test("taken hold of on its way back, it goes on from its place", () => {
  expect(pulledTo(40, 0, 96)).toBeCloseTo(40);
  expect(pulledTo(-6, 0, 96)).toBe(-6);
  expect(pulledTo(40, -wayTo(40, 96), 96)).toBeCloseTo(0);
});

test("a low window and a near edge leave less, and none is no fault", () => {
  expect(mostPull(1200, 700)).toBe(96);
  expect(mostPull(400, 300)).toBe(64);
  expect(mostPull(800, 12)).toBe(12);
  expect(pulledTo(0, 10, mostPull(800, 0))).toBe(0);
});

test("a flick that begins in an arc is the list's, a clear swipe the drawer's", () => {
  expect(touchOwner(3, 2)).toBeUndefined();
  expect(touchOwner(13, 13)).toBeUndefined();
  expect(touchOwner(-14, 11)).toBeUndefined();
  expect(touchOwner(6, 20)).toBe("list");
  expect(touchOwner(-20, 9)).toBe("drawer");
  expect(touchOwner(20, 0)).toBe("drawer");
});
