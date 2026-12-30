import { expect, test } from "bun:test";
import { isEarlier } from "../registry/setup/versions";
import { type OnNpm, planOf, Refused, versionOf } from "./release";

const npm: OnNpm = {
  "dist-tags": { latest: "0.2.0" },
  versions: {
    "0.0.0-stage": {},
    "0.1.0": { source: { commit: "a" } },
    "0.2.0": { source: { commit: "b" } },
    "0.3.0-alpha.1": { source: { commit: "c" } },
  },
};

test("a tag says the version and where it stands on npm", () => {
  for (const [tag, distTag] of [
    ["v1.2.3", "latest"],
    ["v0.0.2-alpha.1", "alpha"],
    ["v0.0.2-alpha-123", "alpha"],
    ["v0.0.2-beta", "beta"],
    ["v0.0.2-rc.0", "rc"],
  ] as const)
    expect(versionOf(tag)).toEqual({
      version: tag.slice(1),
      distTag,
      isTest: distTag !== "latest",
    });
});

test("a tag that is no version, or whose channel npm could not take, is refused", () => {
  for (const tag of [
    "1.2.3",
    "vv1.2.3",
    "v1.2",
    "v01.2.3",
    "v1.2.3-",
    "v1.2.3-alpha.01",
    "v1.2.3+build",
    "v1.2.3-latest.1",
    "v1.2.3-latest-1",
    "v1.2.3-1",
    "v1.2.3-v1.0",
    "v1.2.3-x.1",
    "v1.2.3-Alpha.1",
    "v1.2.3-$(id)",
  ])
    expect(() => versionOf(tag), tag).toThrow(Refused);
});

test("what is on npm decides what is left to do", () => {
  expect(planOf("v0.3.0", "d", npm)).toMatchObject({
    isLatest: true,
    isPublished: false,
    since: "v0.2.0",
  });
  expect(planOf("v0.3.0-alpha.2", "d", npm)).toMatchObject({
    isLatest: false,
    isPublished: false,
    since: "v0.2.0",
  });
  expect(planOf("v0.3.0-alpha.1", "c", npm).isPublished).toBe(true);
  expect(planOf("v0.1.0", "a", npm)).toMatchObject({
    isLatest: false,
    isPublished: true,
    since: "",
  });
  expect(() => planOf("v0.2.0", "d", npm)).toThrow("on npm already");
  expect(() => planOf("v0.1.1", "d", npm)).toThrow("below 0.2.0");
});

test("versions follow each other as semver has it", () => {
  const inOrder = [
    "0.0.1",
    "0.0.2-1",
    "0.0.2-alpha",
    "0.0.2-alpha.9",
    "0.0.2-alpha.10",
    "0.0.2-alpha-10",
    "0.0.2-alpha-9",
    "0.0.2",
    "0.0.10",
  ];
  expect(
    inOrder.toSorted((one, other) => (isEarlier(one, other) ? -1 : 1)),
  ).toEqual(inOrder);
  expect(isEarlier("0.0.2", "0.0.2")).toBe(false);
});
