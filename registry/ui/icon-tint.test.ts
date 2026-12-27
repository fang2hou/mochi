import { expect, test } from "bun:test";
import { tintStyle } from "./icon-tint";

test("a colour is told by its light, short or in full", () => {
  expect(tintStyle("#fff")).toEqual(tintStyle("#ffffff"));
  expect(tintStyle("#ffffff")["--tint-light"]).toBe(1);
  expect(tintStyle("#808080")["--tint-light"]).toBeCloseTo(0.216, 3);
  expect(tintStyle("#cb3837")["--tint-red"]).toBeCloseTo(0.597, 3);
});
