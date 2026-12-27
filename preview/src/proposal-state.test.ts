import { expect, test } from "bun:test";
import {
  dateOf,
  firstDraft,
  isOwn,
  itemsOf,
  mismatchAt,
  openPoints,
  placesOf,
  sumOf,
  withTaken,
} from "./proposal-state";

const premises = { budget: "said", heard: false } as const;
const prices = {
  build: 9800,
  booking: 5400,
  photos: 1900,
  language: 3400,
  care: 1800,
};

test("the price follows from what is in the proposal", () => {
  expect(sumOf(itemsOf(firstDraft, premises), prices)).toBe(17100);
  const all = { budget: "noted", heard: true } as const;
  expect(sumOf(itemsOf(firstDraft, all), prices)).toBe(22300);
  const cheaper = withTaken(firstDraft, placesOf("cheaper", firstDraft));
  expect(sumOf(itemsOf(cheaper, premises), prices)).toBe(15200);
});

test("a change taken in one place only is noticed in the other", () => {
  const moved = withTaken(firstDraft, ["dates"]);
  expect(mismatchAt(moved, "launch")).toEqual(["launch"]);
  expect(mismatchAt(withTaken(moved, ["launch"]), "launch")).toEqual([]);
  expect(mismatchAt(firstDraft, "launch")).toEqual([]);
});

test("words written by hand go only when their own change is taken", () => {
  const own = { ...firstDraft, own: { launch: "Soon." } };
  expect(isOwn(own, "launch")).toBe(true);
  expect(withTaken(own, ["dates"]).own).toEqual({ launch: "Soon." });
  expect(withTaken(own, ["launch"]).own).toEqual({});
  expect(mismatchAt(withTaken(own, ["dates"]), "launch")).toEqual([]);
});

test("an assumption is open until it is confirmed, rewritten or gone", () => {
  expect(openPoints(firstDraft, premises)).toEqual([
    "photos",
    "rounds",
    "care",
  ]);
  expect(openPoints(firstDraft, { ...premises, heard: true })).toEqual([
    "photos",
    "rounds",
  ]);
  const draft = { ...firstDraft, confirmed: ["rounds"] as const };
  expect(openPoints(withTaken(draft, ["photos"]), premises)).toEqual(["care"]);
});

test("every date but the photo day starts or ends a working week", () => {
  for (const inMarch of [false, true]) {
    expect(new Date(dateOf("start", inMarch)).getDay()).toBe(1);
    expect(new Date(dateOf("deadline", inMarch)).getDay()).toBe(1);
    expect(new Date(dateOf("launch", inMarch)).getDay()).toBe(5);
  }
});
