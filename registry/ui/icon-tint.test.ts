import { expect, test } from "bun:test";
import { tintOf } from "./icon-tint";

test("a colour is told by its light, short or in full", () => {
  expect(tintOf("#fff")).toEqual(tintOf("#ffffff"));
  expect(tintOf("#ffffff").style["--tint-light"]).toBe(1);
  expect(tintOf("#808080").style["--tint-light"]).toBeCloseTo(0.216, 3);
  expect(tintOf("#cb3837").style["--tint-red"]).toBeCloseTo(0.597, 3);
});

test("a gradient is weighed as a whole", () => {
  const { style, stops } = tintOf(["#fff", "#000", "#000"]);
  expect(style).toEqual({ "--tint-light": 0.25 });
  expect(stops).toHaveLength(3);
});
