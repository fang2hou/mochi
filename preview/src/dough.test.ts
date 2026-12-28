import { expect, test } from "bun:test";
import { type Aim, carried, kneaded, poseOf, rests, standing } from "./dough";

const hidden: Aim = { foot: -0.8, length: 0.6, lean: 0, pull: 14, calm: 0.6 };
const up: Aim = { ...hidden, foot: -0.32, length: 1 };

function course(from = standing(hidden), aim = up, ms = 1400) {
  const poses = [];
  let dough = from;
  for (let at = 0; at < ms; at += 16) {
    dough = kneaded(dough, aim, 16);
    poses.push(poseOf(dough));
  }
  return { dough, poses };
}

test("It shoots up long, comes down broad and wobbles out in smaller and smaller waves", () => {
  const { dough, poses } = course();
  const turns = poses.filter(({ tall }, index) => {
    const before = poses[index - 1]?.tall ?? tall;
    const after = poses[index + 1]?.tall ?? tall;
    return (tall - before) * (after - tall) < 0 && Math.abs(tall - 1) > 0.008;
  });
  const swings = turns.map(({ tall }) => tall - 1).slice(-4);
  expect(Math.max(...poses.map(({ tall }) => tall))).toBeGreaterThan(1.1);
  expect(swings.length).toBeGreaterThanOrEqual(3);
  for (const [index, swing] of swings.entries()) {
    const before = swings[index - 1];
    if (before === undefined) continue;
    expect(Math.abs(swing)).toBeLessThan(Math.abs(before));
    expect(swing * before).toBeLessThan(0);
  }
  expect(rests(course(dough).dough, up)).toBe(true);
});

test("There is always as much dough", () => {
  for (const { tall, wide } of course().poses)
    expect(tall * wide * wide).toBeCloseTo(1);
});

test("Another aim on the way leaves no leap in place or speed", () => {
  const { dough } = course(standing(hidden), up, 130);
  const next = kneaded(dough, hidden, 4);
  expect(Math.abs(next.top.at - dough.top.at)).toBeLessThan(0.03);
  expect(Math.abs(next.top.speed - dough.top.speed)).toBeLessThan(1.5);
});

test("A long pause is no huge step", () => {
  const { dough } = course(standing(hidden), up, 130);
  expect(kneaded(dough, up, 9000)).toEqual(kneaded(dough, up, 64));
});

test("The page presses it flat, draws it out and lets it wobble back, and its foot stays behind the edge", () => {
  const flat = course(standing(up), carried(up, 1, 0), 500);
  const long = course(standing(up), carried(up, -1, 0), 500);
  const pulled = course(standing(up), carried(up, 1, 400), 500);
  const back = course(pulled.dough, up, 2200);
  const lengths = (each: typeof flat) => each.poses.map(({ tall }) => tall);
  expect(flat.poses.at(-1)?.tall).toBeLessThan(0.9);
  expect(long.poses.at(-1)?.tall).toBeGreaterThan(1.15);
  expect(pulled.poses.at(-1)?.tall).toBeGreaterThan(1.2);
  expect(Math.min(...lengths(back))).toBeLessThan(0.95);
  expect(rests(back.dough, up)).toBe(true);
  for (const { foot } of [flat, long, pulled, back].flatMap(
    ({ poses }) => poses,
  ))
    expect(foot).toBeLessThan(-0.15);
});
