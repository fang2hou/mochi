import { expect, test } from "bun:test";
import { filmPath, poseAt } from "./spinner-film";

test("the dough ends its round as it began it", () => {
  const [first, last] = [poseAt(0), poseAt(1)];
  expect(last.from).toBeCloseTo(first.from, 4);
  expect(last.long).toBeCloseTo(first.long, 4);
  expect(last.thick).toBeCloseTo(first.thick, 4);
});

test("pulled long it is thin", () => {
  expect(poseAt(0.48).long).toBeCloseTo(46, 4);
  expect(poseAt(0.48).thick).toBeCloseTo(2.3, 4);
});

test("ten pictures stand in each of the six rows", () => {
  expect(filmPath().match(/M/g)).toHaveLength(60);
});
