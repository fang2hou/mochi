import { expect, test } from "bun:test";
import { around, cameraFor, hiddenAround } from "./document-camera";

const frame = { width: 300, height: 400 };
const page = { width: 552, height: 752 };

test("a whole page fits into its frame, in the middle", () => {
  expect(cameraFor(frame, page, undefined, 2)).toEqual({
    x: 12,
    y: 12,
    scale: 0.5,
  });
  expect(cameraFor(frame, { width: 200, height: 300 }, undefined, 2)).toEqual({
    x: 50,
    y: 50,
    scale: 1,
  });
});

test("a place comes to the middle of the height and just into the width", () => {
  const inside = { x: 240, y: 340, width: 60, height: 20 };
  expect(cameraFor(frame, page, inside, 2)).toEqual({
    x: 300 - 24 - 600,
    y: 200 - 700,
    scale: 2,
  });
  const corner = { x: 0, y: 0, width: 60, height: 20 };
  expect(cameraFor(frame, page, corner, 2)).toEqual({ x: 12, y: 12, scale: 2 });
});

test("a wide place stays whole in view", () => {
  const wide = { x: 0, y: 0, width: 480, height: 20 };
  expect(cameraFor(frame, page, wide, 2).scale).toBe(0.5);
});

test("two places of one value stay in view together", () => {
  const both = around([
    { x: 40, y: 100, width: 60, height: 20 },
    { x: 20, y: 480, width: 50, height: 20 },
  ]);
  expect(both).toEqual({ x: 20, y: 100, width: 80, height: 400 });
  expect(around([])).toBeUndefined();
  expect(cameraFor(frame, page, both, 2).scale).toBe(0.8);
});

test("the line up to the place stays in view where it is asked for", () => {
  const value = { x: 128, y: 340, width: 200, height: 20 };
  const camera = cameraFor(frame, page, value, 1.1, true);
  expect(camera.x).toBe(12);
  expect(12 + (value.x + value.width) * camera.scale).toBeLessThan(300);
});

test("what goes on past the frame is measured on every side", () => {
  expect(hiddenAround(frame, page, { x: 12, y: -100, scale: 1 })).toEqual({
    top: 100,
    right: 264,
    bottom: 252,
    left: 0,
  });
});
