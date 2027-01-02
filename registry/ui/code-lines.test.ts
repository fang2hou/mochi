import { expect, test } from "bun:test";
import {
  codeWith,
  countLines,
  editOf,
  editsBetween,
  groupsOf,
  partsOf,
  piecesOf,
  stackedLines,
} from "./code-lines";

const before = "a\nconst sum = round(one);\nb\nc\n";
const after = "a\nconst sum = floor(one);\nb\nnew\nc\n";

test("finds the edits between two versions, which lead to the second one", () => {
  const edits = editsBetween(before, after);
  expect(edits).toEqual([
    { line: 2, remove: 1, add: "const sum = floor(one);\n" },
    { line: 4, remove: 0, add: "new\n" },
  ]);
  expect(codeWith(before, [{ id: "all", edits }])).toBe(after);
  expect(codeWith(before, [{ id: "all", edits, state: "left" }])).toBe(before);
  expect(countLines(before, [{ id: "all", edits }])).toEqual({
    added: 2,
    removed: 1,
  });
});

test("marks the words that changed in a line, and none in another line", () => {
  const [, changed] = partsOf(before, [
    { id: "one", edits: editsBetween(before, after) },
  ]);
  const [gone, come] = stackedLines(changed?.pairs ?? []);
  expect(gone?.changed.map(([a, b]) => gone.text.slice(a, b))).toEqual([
    "round",
  ]);
  expect(come?.changed.map(([a, b]) => come.text.slice(a, b))).toEqual([
    "floor",
  ]);
  const [other] = partsOf("one line\n", [
    { id: "one", edits: [{ line: 1, remove: 1, add: "{ total: 3 }\n" }] },
  ]);
  expect(other?.pairs[0]?.old?.changed).toEqual([]);
});

test("marks words in lines that are mostly the same, and never a sign alone", () => {
  const marksOf = (old: string, next: string) => {
    const [part] = partsOf(`${old}\n`, [
      { id: "one", edits: [{ line: 1, remove: 1, add: `${next}\n` }] },
    ]);
    return stackedLines(part?.pairs ?? []).map(({ text, changed }) =>
      changed.map(([from, to]) => text.slice(from, to)),
    );
  };
  expect(marksOf("expect(sum).toBe(4443);", "expect(sum).toBe(4441);")).toEqual(
    [["4443"], ["4441"]],
  );
  expect(
    marksOf("const sum = add(old, one);", "const sum = add(new, two);"),
  ).toEqual([["old, one"], ["new, two"]]);
  expect(
    marksOf(
      "  const amount = rateOn(date, stay.room);",
      "  amount: rateOn(date, stay.room),",
    ),
  ).toEqual([[], []]);
  expect(marksOf("});", "}));")).toEqual([[], []]);
  expect(
    marksOf("return round(sum);", "return Math.floor(sum * share);"),
  ).toEqual([[], []]);
});

test("counts on in the file as it is, past what was taken and left", () => {
  const parts = partsOf("a\nb\nc\nd\n", [
    {
      id: "taken",
      state: "taken",
      edits: [{ line: 1, remove: 0, add: "x\n" }],
    },
    { id: "left", state: "left", edits: [{ line: 2, remove: 1, add: "" }] },
    { id: "open", edits: [{ line: 3, remove: 1, add: "C\n\n" }] },
  ]);
  expect(parts.map(({ kind }) => kind)).toEqual(["same", "changed", "same"]);
  expect(parts[0]?.pairs.map(({ next }) => next?.text)).toEqual([
    "x",
    "a",
    "b",
  ]);
  expect(parts[2]?.pairs[0]?.next).toMatchObject({
    text: "d",
    old: 4,
    next: 6,
  });
});

test("folds what is far from every change, also from one that was settled", () => {
  const code = Array.from({ length: 30 }, (_, at) => `${at + 1}\n`).join("");
  const edits = [{ line: 15, remove: 1, add: "new\n" }];
  const groups = (state: "taken" | "left") =>
    partsOf(code, [{ id: "one", edits, state }]).flatMap((part) =>
      part.kind === "same"
        ? groupsOf(part, 2, true, true).map(
            ({ pairs, isFar }) => `${isFar ? "far" : "near"} ${pairs.length}`,
          )
        : [],
    );
  expect(groups("taken")).toEqual(["far 12", "near 5", "far 13"]);
  expect(groups("left")).toEqual(["far 12", "near 5", "far 13"]);
  const [plain] = partsOf(code);
  expect(plain?.kind === "same" && groupsOf(plain, 2, true, true)).toHaveLength(
    1,
  );
});

test("cuts the colours of a line where a changed word begins and ends", () => {
  expect(
    piecesOf(
      [{ text: "let ", kind: "keyword" }, { text: "sum = 1" }],
      [[4, 7]],
    ),
  ).toEqual([
    { from: 0, text: "let ", kind: "keyword", isChanged: false },
    { from: 4, text: "sum", kind: undefined, isChanged: true },
    { from: 7, text: " = 1", kind: undefined, isChanged: false },
  ]);
});

test("finds the lines an agent names by their text", () => {
  expect(editOf(before, "b\nc\n", "d\n")).toEqual({
    line: 3,
    remove: 2,
    add: "d\n",
  });
  expect(editOf(before, "nowhere\n", "")).toBeUndefined();
});
