import { expect, test } from "bun:test";
import {
  type Aim,
  type Dough,
  isJoined,
  kneaded,
  type Lengths,
  outlineOf,
  rests,
  resting,
} from "./dividing";

const lengths: Lengths = { closed: 36, first: 90, second: 96, end: 167 };
const half = 18;
const words = 80;

function course(from: Dough, aim: Aim, ms: number): readonly Dough[] {
  const all: Dough[] = [];
  for (let at = 0; at < ms; at += 16)
    all.push(kneaded(all.at(-1) ?? from, aim, lengths, 16));
  return all;
}

const neckOf = ({ first, second }: Dough) => (first.at + second.at) / 2;
const tears = (way: readonly Dough[]) =>
  way.filter((dough, index) => {
    const before = way[index - 1];
    return (
      before !== undefined && isJoined(before, half) !== isJoined(dough, half)
    );
  });

test("It tears once, past the words, and both pieces come to rest", () => {
  const way = course(resting("closed", lengths), "divided", 1600);
  const [torn, ...others] = tears(way);
  expect(others).toEqual([]);
  expect(neckOf(torn!)).toBeGreaterThan(words);
  expect(rests(way.at(-1)!, "divided", lengths)).toBe(true);
});

test("It melts together sooner than it tore and ends below the mark", () => {
  const opened = course(resting("closed", lengths), "divided", 1600);
  const way = course(resting("divided", lengths), "closed", 1600);
  const [met, ...others] = tears(way);
  expect(others).toEqual([]);
  expect(way.indexOf(met!)).toBeLessThan(opened.indexOf(tears(opened)[0]!) / 3);
  expect(rests(way.at(-1)!, "closed", lengths)).toBe(true);
});

test("Turned back at any moment, it goes on from there and never tears in the words", () => {
  const opening = course(resting("closed", lengths), "divided", 800);
  for (const from of opening) {
    const closing = course(from, "closed", 160);
    expect(Math.abs(closing[0]!.end.at - from.end.at)).toBeLessThan(22);
    for (const back of closing.filter((dough) => isJoined(dough, half)))
      for (const torn of tears(course(back, "divided", 800)))
        expect(neckOf(torn)).toBeGreaterThan(words);
  }
});

test("One outline while it holds, two once it is torn", () => {
  expect(outlineOf(resting("closed", lengths), half).second).toBe("");
  const { first, second } = outlineOf(resting("divided", lengths), half);
  expect(first).toStartWith("M");
  expect(second).toStartWith("M");
  expect(first + second).not.toContain("NaN");
});
