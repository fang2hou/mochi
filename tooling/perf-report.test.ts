import { expect, test } from "bun:test";
import { brokenLimits, limitsOf, reportOf, type Measured } from "./perf-report";

const counted = {
  endless: 0,
  mountRenders: 2,
  updateRenders: 1,
  nodes: 4,
  layers: 0,
  restStyles: 0,
  restLayouts: 0,
  restPaints: 0,
} as Measured["counts"]["mochi"];

const part = (
  name: string,
  changed: Partial<typeof counted> = {},
  js = 2,
): Measured => ({
  name,
  weight: { js, css: 1, packages: 0 },
  counts: { mochi: { ...counted, ...changed } },
});

test("a limit has room for a fifth, and for a little where the value is small", () => {
  const accepted = { list: limitsOf(part("list", { nodes: 100 })) };
  const now = (changed: Partial<typeof counted>, js?: number) =>
    brokenLimits([part("list", { nodes: 100, ...changed }, js)], accepted);
  expect(now({ nodes: 120, updateRenders: 4 }, 2.4)).toEqual([]);
  expect(now({ nodes: 121 })).toHaveLength(1);
  expect(now({ updateRenders: 5 })).toHaveLength(1);
  expect(now({}, 2.6)).toHaveLength(1);
});

test("a late frame at rest is no work at rest", () => {
  expect(limitsOf(part("a", { restPaints: 3 }))["restWork"]).toBe(0);
  expect(limitsOf(part("a", { restPaints: 60 }))["restWork"]).toBe(1);
});

test("an animation without end has no room", () => {
  const accepted = { list: limitsOf(part("list")) };
  expect(brokenLimits([part("list", { endless: 1 })], accepted)).toHaveLength(
    1,
  );
});

test("a part without accepted values is named", () => {
  expect(brokenLimits([part("new")], {})[0]).toStartWith("new:");
});

test("the heaviest part stands first", () => {
  const report = reportOf([part("light"), part("heavy", { nodes: 90 })]);
  expect(report.indexOf("heavy")).toBeLessThan(report.indexOf("light"));
});
