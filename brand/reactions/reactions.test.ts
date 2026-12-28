import { expect, test } from "bun:test";
import { join } from "node:path";
import { mostBytes, mostFrames } from "./film";
import { groups } from "./set";
import { canvas } from "./shapes";

const reactions = groups.flatMap((group) => group.reactions);
const numbers = (art: string) =>
  [
    ...art.replaceAll(/#?m\d+|#[\da-f]{6}/g, "").matchAll(/-?\d+(?:\.\d+)?/g),
  ].map(Number);

test("each name is there once", () => {
  expect(new Set(reactions.map(({ name }) => name)).size).toBe(
    reactions.length,
  );
});

test.each(reactions.map((reaction) => [reaction.name, reaction] as const))(
  "%s keeps to the limits and begins with its word",
  async (name, { beats }) => {
    const file = Buffer.from(
      await Bun.file(
        join(import.meta.dir, "emoji", `${name}.gif`),
      ).arrayBuffer(),
    );
    const pictures = file.toString("latin1").split("\x21\xf9\x04").length - 1;
    expect(file.length).toBeLessThan(mostBytes);
    expect([file.readUInt16LE(6), file.readUInt16LE(8)]).toEqual([
      canvas,
      canvas,
    ]);
    expect(pictures).toBe(beats.length);
    expect(pictures).toBeLessThanOrEqual(mostFrames);
    expect(beats[0]).toBeGreaterThanOrEqual(80);
  },
);

test.each(reactions.map((reaction) => [reaction.name, reaction] as const))(
  "%s ends where it begins",
  (_, { beats, draw }) => {
    const length = beats.reduce((sum, beat) => sum + beat, 0) / 100;
    const [first, last] = [numbers(draw(0)), numbers(draw(length - 0.001))];
    expect(last.length).toBe(first.length);
    expect(
      Math.max(...first.map((value, at) => Math.abs(value - (last[at] ?? 0)))),
    ).toBeLessThan(1);
  },
);
