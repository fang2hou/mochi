import { expect, test } from "bun:test";
import { propNoteProblems } from "./prop-notes";

const files = new Map([
  [
    "kbd.tsx",
    "export function Kbd(props: {\n  /** The size, `12` at least. */\n  readonly size: number;\n  /** The keys. */\n  readonly keys: string;\n}) {}",
  ],
]);

test("a sentence on a prop has its words in a language, with the same code, and no other has", () => {
  const size = "The size, `12` at least.";
  expect(
    propNoteProblems(files, { [size]: "`12` 以上", "The keys.": "キー。" }),
  ).toEqual([]);
  expect(propNoteProblems(files, { [size]: "以上", "Old.": "旧" })).toEqual([
    `Kbd.size has other code in it than “${size}”`,
    "Kbd.keys is missing: “The keys.”",
    "belongs to no prop: “Old.”",
  ]);
});
