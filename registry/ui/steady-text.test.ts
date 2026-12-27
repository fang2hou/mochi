import { expect, test } from "bun:test";
import { allShown, cutAt, latestMs, letOut, received } from "./steady-text";

const frame = 1000 / 30;

test("lumps come out evenly, and none waits longer than allowed", () => {
  let flow = allShown(0);
  const amounts: number[] = [];
  let length = 0;
  for (let at = 0; at < 120; at += 1) {
    const now = at * frame;
    if (at % 9 === 0) flow = received(flow, (length += 40), now);
    const before = flow.shown;
    flow = letOut(flow, frame, now);
    amounts.push(flow.shown - before);
    for (const { at: came } of flow.waiting)
      expect(now - came).toBeLessThan(latestMs);
  }
  const settled = amounts.slice(30);
  expect(Math.min(...settled)).toBeGreaterThan(0.5);
  expect(Math.max(...settled)).toBeLessThan(12);
});

test("the last of it comes too", () => {
  let flow = received(allShown(0), 50, 0);
  for (let at = 1; at < 15; at += 1) flow = letOut(flow, frame, at * frame);
  expect(flow.shown).toBe(50);
  expect(flow.waiting).toEqual([]);
});

test("no letter is taken apart", () => {
  expect(cutAt("a👍b", 2)).toBe("a");
  expect(cutAt("a👍b", 3)).toBe("a👍");
  expect(cutAt("e\u0301a", 1)).toBe("");
  expect(cutAt("abc", 2.7)).toBe("ab");
});
