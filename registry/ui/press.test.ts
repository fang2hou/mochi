import { expect, test } from "bun:test";
import { hold, pressScale, strayRepeats } from "./press";

const given = (width: number, height: number) =>
  Math.max(width, height) * (1 - pressScale(width, height));

test("a button and a wide row give way by the same pixels", () => {
  expect(given(36, 36)).toBeCloseTo(3);
  expect(given(120, 36)).toBeCloseTo(3);
  expect(given(640, 56)).toBeCloseTo(3);
});

test("a tiny control keeps most of its size", () => {
  expect(pressScale(16, 16)).toBe(0.9);
  expect(pressScale(0, 0)).toBe(0.9);
});

test("quick presses that begin on a control select nothing, wherever they end", () => {
  const strays = strayRepeats();
  expect(strays(1, true)).toBe(false);
  expect(strays(2, true)).toBe(true);
  expect(strays(3, false)).toBe(true);
});

test("a double click on a text still selects it", () => {
  const strays = strayRepeats();
  strays(1, true);
  expect(strays(1, false)).toBe(false);
  expect(strays(2, false)).toBe(false);
});

test("a tap is held for the time of painted frames, and its end does not cut the next one short", () => {
  let next: FrameRequestCallback[] = [];
  let now = 0;
  const frame = (ms: number) => {
    now += ms;
    const steps = next;
    next = [];
    for (const step of steps) step(now);
  };
  const marks = new Map<string, string>();
  const control = {
    setAttribute: (name: string, value: string) => void marks.set(name, value),
    removeAttribute: (name: string) => void marks.delete(name),
  };
  const held = () => marks.get("data-held");
  const before = globalThis.requestAnimationFrame;
  globalThis.requestAnimationFrame = (step) => next.push(step);
  try {
    hold([control]).releaseOnceSeen();
    frame(16);
    frame(500);
    expect(held()).toBe("after");
    const second = hold([control]);
    for (let count = 0; count < 5; count += 1) frame(30);
    expect(held()).toBe("");
    second.releaseOnceSeen();
    expect(held()).toBeUndefined();
    expect(next).toHaveLength(0);
  } finally {
    globalThis.requestAnimationFrame = before;
  }
});
