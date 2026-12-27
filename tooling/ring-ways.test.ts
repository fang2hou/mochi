import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { detoursOf, type RingFrame } from "./ring-ways";

const sheet = (name: string) =>
  readFileSync(join(import.meta.dirname, "../registry/ui", name), "utf8");
const [, ms, curve] =
  /translate (\d+)ms var\((--[\w-]+)\)/.exec(sheet("code-input.css")) ?? [];
const points = new RegExp(`${curve}: cubic-bezier\\(([^)]+)\\)`)
  .exec(sheet("tokens.css"))?.[1]
  ?.split(",")
  .map(Number);

const bezier = (a: number, b: number, t: number) =>
  3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t ** 2 * b + t ** 3;

function shareAt(time: number): number {
  const [x1 = 0, y1 = 0, x2 = 1, y2 = 1] = points ?? [];
  let [low, high] = [0, 1];
  for (let round = 0; round < 40; round += 1) {
    const middle = (low + high) / 2;
    if (bezier(x1, x2, middle) < time) low = middle;
    else high = middle;
  }
  return bezier(y1, y2, low);
}

// Goes from box to box, each time from where it is, and is interrupted after so many frames.
function wayOver(goals: readonly number[], frames: number) {
  const way: RingFrame[] = [];
  let at = goals[0] ?? 0;
  for (const [press, goal] of goals.entries()) {
    const from = at;
    const last = press === goals.length - 1 ? 30 : frames;
    for (let frame = 0; frame <= last; frame += 1) {
      const time = Math.min(1, (frame * 1000) / 60 / Number(ms));
      at = from + (goal - from) * shareAt(time);
      way.push({ press, at });
    }
  }
  return way;
}

const goals = [0, 92, 0, 46];

test("the ring of a code comes nearer to its new box in every frame, whenever it is interrupted", () => {
  expect(points).toHaveLength(4);
  for (const frames of [1, 2, 4, 7, 11]) {
    const way = wayOver(goals, frames);
    expect(detoursOf(way, goals)).toEqual([]);
    expect(way.at(-1)?.at).toBeCloseTo(46, 1);
  }
});

test("a ring that sets off for another box first is found", () => {
  const way = [0, 35, 59, 73, 60, 46].map((at) => ({ press: 0, at }));
  expect(detoursOf(way, [46]).map(({ at }) => at)).toEqual([59, 73]);
});
