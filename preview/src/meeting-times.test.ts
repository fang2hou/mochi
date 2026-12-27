import { expect, test } from "bun:test";
import { missingAt } from "../../registry/ui/availability-times";
import { peopleOf, proposalsOf, weekDays } from "./meeting-times";

const names = { me: "me", a: "a", b: "b", c: "c", far: "far" };
// Berlin from East Asia, Montreal from Paris, San Francisco from New York.
const offsets = [-480, -420, -360, -180];

test("there are times for everyone, wherever the fifth person is", () => {
  for (const offset of offsets) {
    const people = peopleOf(names, offset);
    const proposals = proposalsOf(people, offset, 60);
    expect(proposals.length).toBeGreaterThan(1);
    expect(proposals.flatMap((each) => missingAt(people, each))).toEqual([]);
  }
});

test("another time is left when the first is taken", () => {
  for (const offset of offsets) {
    const [taken] = proposalsOf(peopleOf(names, offset), offset, 60);
    const next = proposalsOf(peopleOf(names, offset, { taken }), offset, 60);
    expect(next.length).toBeGreaterThan(0);
    expect(next.map(({ start }) => start)).not.toContain(taken?.start);
  }
});

test("who has to leave can stay for half an hour", () => {
  for (const offset of offsets) {
    const [first] = proposalsOf(peopleOf(names, offset), offset, 60);
    const [next] = proposalsOf(
      peopleOf(names, offset, { taken: first }),
      offset,
      60,
    );
    const start = next?.start ?? weekDays[0] ?? 0;
    const half = start + 30 * 60_000;
    const people = peopleOf(names, offset, {
      taken: first,
      leaves: { start: half, end: half + 30 * 60_000 },
    });
    expect(missingAt(people, { start, end: half })).toEqual([]);
    expect(missingAt(people, { start, end: half + 1 })).toEqual(["c"]);
  }
});
