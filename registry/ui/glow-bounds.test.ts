import { expect, test } from "bun:test";
import { glowBounds, glowMask, glowStrength, type Rim } from "./glow-bounds";

const control = { left: 100, top: 100, right: 120, bottom: 120 };
const rim = (box: Partial<Rim["box"]>, rest: Partial<Rim> = {}): Rim => ({
  box: { left: 0, top: 0, right: 500, bottom: 500, ...box },
  cutsX: true,
  cutsY: true,
  endsX: false,
  endsY: false,
  radius: 0,
  ...rest,
});
const whole = { left: 16, top: 16, right: 16, bottom: 16 };

test("far edges leave the light free", () => {
  expect(glowBounds(control, [rim({})], [], 16)).toEqual({
    ...whole,
    free: true,
  });
});

test("an edge the control stands at takes nothing from the light", () => {
  expect(glowBounds(control, [rim({ left: 100 })], [], 16)).toEqual({
    ...whole,
    free: false,
  });
});

test("the end of a space does", () => {
  const room = glowBounds(control, [rim({ top: 96 }, { endsY: true })], [], 16);
  expect(room).toEqual({ ...whole, top: 4, free: false });
});

test("so does an edge that cuts the control itself", () => {
  const room = glowBounds(control, [rim({ bottom: 110 })], [], 16);
  expect(room.bottom).toBe(-10);
});

test("a round corner cuts before its edges do", () => {
  const near = rim({ left: 80, top: 80 }, { radius: 60 });
  expect(glowBounds(control, [near], [], 16).free).toBe(false);
  expect(glowBounds(control, [{ ...near, radius: 0 }], [], 16).free).toBe(true);
});

test("a bar over the control takes the light on its side", () => {
  const bar = { left: 0, top: 0, right: 500, bottom: 106 };
  expect(glowBounds(control, [], [bar], 16)).toEqual({
    ...whole,
    top: -6,
    free: false,
  });
});

test("only a side without room is masked", () => {
  expect(glowMask(whole, 16, 8)).toBe("none");
  expect(glowMask({ ...whole, top: 4 }, 16, 8)).toStartWith(
    "linear-gradient(to bottom, rgb(0 0 0 / 0) 12px",
  );
});

test("only a wide control shines more calmly", () => {
  expect(glowStrength(320)).toBe(1);
  expect(glowStrength(640)).toBeCloseTo(0.87);
});
