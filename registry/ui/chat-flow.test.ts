import { describe, expect, test } from "bun:test";
import { flowAt, flowOn, type Growth, grownBy, paceFor } from "./chat-flow";

const frame = 1000 / 60;

// Where the view stands in every frame, while `amount` comes every `every` ms.
function follow(amount: number, every: number, count: number, frames: number) {
  let flow = flowAt(0);
  let growth: Growth | undefined;
  let goal = 0;
  let came = 0;
  const places = [0];
  const behind = [0];
  for (let at = 1; at <= frames; at += 1) {
    const now = at * frame;
    if (came < count && now >= came * every) {
      came += 1;
      goal += amount;
      growth = grownBy(growth, amount, now);
    }
    flow = flowOn(
      flow,
      goal,
      paceFor(growth, flow, goal - flow.at, now),
      frame,
    );
    places.push(flow.at);
    behind.push(goal - flow.at);
  }
  return { goal, places, behind };
}

const speeds = (places: readonly number[]) =>
  places.slice(1).map((at, index) => at - (places[index] ?? at));

describe("steady text", () => {
  for (const [every, amount] of [
    [240, 24],
    [450, 24],
    [800, 24],
    [1300, 24],
    [460, 48],
  ] as const)
    test(`${amount} px every ${every} ms run into one speed`, () => {
      const { places, behind } = follow(amount, every, 100, 900);
      const settled = speeds(places.slice(400));
      const mean =
        settled.reduce((sum, each) => sum + each, 0) / settled.length;
      expect(mean).toBeCloseTo((amount / every) * frame, 1);
      expect(Math.max(...settled)).toBeLessThan(mean * 1.25);
      expect(Math.min(...settled)).toBeGreaterThan(mean * 0.75);
      expect(Math.max(...behind)).toBeLessThan(amount > 24 ? 96 : 72);
    });

  test("is gone through to its end without speeding up", () => {
    const { goal, places } = follow(24, 800, 8, 800);
    const all = speeds(places);
    const running = Math.max(...all.slice(200, 340));
    expect(Math.max(...all.slice(340))).toBeLessThan(running * 1.3);
    expect(places.at(-1)).toBe(goal);
  });
});

test("what is there at once is followed softly, in about half a second", () => {
  const { places } = follow(400, 1, 1, 60);
  const all = speeds(places);
  expect(all[0]).toBeLessThan(2);
  expect(Math.max(...all)).toBeLessThan(28);
  expect(places[24]).toBeGreaterThan(200);
  expect(places[36]).toBeGreaterThan(370);
  expect(Math.min(...all)).toBeGreaterThanOrEqual(0);
});

test("it goes up as it goes down", () => {
  let flow = flowAt(500);
  for (let at = 0; at < 80; at += 1) flow = flowOn(flow, 100, 95, frame);
  expect(flow).toEqual(flowAt(100));
});
