import { differenceOf } from "./text-difference";

export interface CodeEdit {
  // The first line it replaces, counted from 1 in the code as it was. With nothing to remove, the lines go in before it.
  readonly line: number;
  // How many lines go.
  readonly remove: number;
  // The lines that come, as they stand in the file. Nothing for an empty text, one empty line for a line break.
  readonly add: string;
}

export interface CodeToken {
  readonly text: string;
  // `keyword`, `string`, `comment`, `constant` or `name`.
  readonly kind?: string | undefined;
}

// From one place to another.
export type Span = readonly [from: number, to: number];

export interface CodeLine {
  readonly kind: "same" | "gone" | "new";
  readonly text: string;
  readonly old?: number;
  readonly next?: number;
  // The words in it that are not in the line it is the other version of.
  readonly changed: readonly Span[];
}

// What stands side by side: a line in both versions, a line and its other version, or one of them alone.
export interface LinePair {
  readonly old?: CodeLine | undefined;
  readonly next?: CodeLine | undefined;
}

export interface SameLines {
  readonly kind: "same";
  readonly pairs: readonly LinePair[];
  // Where a change was taken or left, from one pair to another.
  readonly settled: readonly Span[];
}

export interface ChangedLines {
  readonly kind: "changed";
  readonly id: string;
  // Which of the places of its change it is, and how many there are.
  readonly place: number;
  readonly places: number;
  readonly pairs: readonly LinePair[];
}

export type CodePart = SameLines | ChangedLines;

export interface EditedCode {
  readonly id: string;
  readonly edits: readonly CodeEdit[];
  readonly state?: "open" | "taken" | "left";
}

export const linesIn = (code: string): readonly string[] =>
  code === "" ? [] : code.replace(/\n$/, "").split("\n");

// Above this, two files have so little in common that one is not told line by line.
const mostCells = 6_000_000;
const mostPaired = 24;

type Step = readonly ["same" | "gone" | "new", old: number, next: number];

function stepsBetween(
  old: readonly string[],
  next: readonly string[],
): readonly Step[] {
  let start = 0;
  const shortest = Math.min(old.length, next.length);
  while (start < shortest && old[start] === next[start]) start++;
  let end = 0;
  while (
    end < shortest - start &&
    old[old.length - 1 - end] === next[next.length - 1 - end]
  )
    end++;
  const [rows, columns] = [old.length - start - end, next.length - start - end];
  const steps: Step[] = [];
  for (let at = 0; at < start; at++) steps.push(["same", at, at]);
  let [row, column] = [0, 0];
  if (rows * columns <= mostCells) {
    const width = columns + 1;
    const longest = new Uint16Array((rows + 1) * width);
    const at = (r: number, c: number) => longest[r * width + c] ?? 0;
    for (let r = rows - 1; r >= 0; r--)
      for (let c = columns - 1; c >= 0; c--)
        longest[r * width + c] =
          old[start + r] === next[start + c]
            ? at(r + 1, c + 1) + 1
            : Math.max(at(r + 1, c), at(r, c + 1));
    while (row < rows && column < columns)
      if (old[start + row] === next[start + column])
        steps.push(["same", start + row++, start + column++]);
      else if (at(row + 1, column) >= at(row, column + 1))
        steps.push(["gone", start + row++, start + column]);
      else steps.push(["new", start + row, start + column++]);
  }
  while (row < rows) steps.push(["gone", start + row++, start + column]);
  while (column < columns) steps.push(["new", start + row, start + column++]);
  for (let at = end; at > 0; at--)
    steps.push(["same", old.length - at, next.length - at]);
  return steps;
}

// The edits that turn one version of a file into the other.
export function editsBetween(before: string, after: string): CodeEdit[] {
  const [old, next] = [linesIn(before), linesIn(after)];
  const edits: { line: number; remove: number; add: string }[] = [];
  let isOpen = false;
  for (const [kind, row, column] of stepsBetween(old, next)) {
    if (kind === "same") {
      isOpen = false;
      continue;
    }
    if (!isOpen) edits.push({ line: row + 1, remove: 0, add: "" });
    isOpen = true;
    const edit = edits.at(-1);
    if (edit === undefined) continue;
    if (kind === "gone") edit.remove++;
    else edit.add += `${next[column]}\n`;
  }
  return edits;
}

// An edit as an agent gives it, the old text and the one in its place, both whole lines. Nothing where the old one is not
// in the code.
export function editOf(
  code: string,
  old: string,
  next: string,
): CodeEdit | undefined {
  const at = `\n${code}`.indexOf(`\n${old}`);
  return at === -1
    ? undefined
    : {
        line: code.slice(0, at).split("\n").length,
        remove: linesIn(old).length,
        add: next,
      };
}

interface Versions {
  readonly gone: readonly Span[];
  readonly new: readonly Span[];
}

const unmarked: Versions = { gone: [], new: [] };
// With less in common, marks would be all over both lines.
const leastKept = 0.6;
const hasWord = /[\p{L}\p{N}_$]/u;

// What two versions of a line do not have in common, or nothing where they are two different lines.
function versionsOf(old: string, next: string): Versions | undefined {
  if (old.trim() === "" || next.trim() === "") return undefined;
  const found = { gone: [] as Span[], new: [] as Span[] };
  const at = { gone: 0, new: 0 };
  let [kept, words, signs] = [0, 0, 0];
  for (const { kind, text } of differenceOf(old, next)) {
    if (kind === "same") {
      kept += text.trim().length;
      at.gone += text.length;
      at.new += text.length;
      continue;
    }
    const from = at[kind] + (text.length - text.trimStart().length);
    const to = at[kind] + text.trimEnd().length;
    if (hasWord.test(text)) {
      found[kind].push([from, to]);
      words++;
    } else if (to > from) signs++;
    at[kind] += text.length;
  }
  const lengths = [old.trim().length, next.trim().length];
  if (kept * 2 < Math.min(...lengths)) return undefined;
  // Where mostly signs differ the line has another form, and its words have not changed.
  return kept < Math.max(...lengths) * leastKept || signs > words
    ? unmarked
    : found;
}

// The lines between two that stayed: each that went beside its other version, in order, and the rest beside each other.
function pairsOf(
  gone: readonly CodeLine[],
  added: readonly CodeLine[],
): readonly LinePair[] {
  const pairs: LinePair[] = [];
  let [row, column] = [0, 0];
  const putUpTo = (rowEnd: number, columnEnd: number) => {
    while (row < rowEnd || column < columnEnd)
      pairs.push({
        old: row < rowEnd ? gone[row++] : undefined,
        next: column < columnEnd ? added[column++] : undefined,
      });
  };
  if (gone.length <= mostPaired && added.length <= mostPaired)
    for (const [index, old] of gone.entries())
      for (let other = column; other < added.length; other++) {
        const next = added[other];
        const words =
          next === undefined ? undefined : versionsOf(old.text, next.text);
        if (next === undefined || words === undefined) continue;
        putUpTo(index, other);
        pairs.push({
          old: { ...old, changed: words.gone },
          next: { ...next, changed: words.new },
        });
        row = index + 1;
        column = other + 1;
        break;
      }
  putUpTo(gone.length, added.length);
  return pairs;
}

const isLeft = ({ state }: EditedCode) => state === "left";

// An agent names more lines than it changes; those it gives back as they were belong to the code around.
function bareEdit(old: readonly string[], { line, remove, add }: CodeEdit) {
  const gone = old.slice(line - 1, line - 1 + remove);
  const added = linesIn(add);
  const shortest = Math.min(gone.length, added.length);
  let start = 0;
  while (start < shortest && gone[start] === added[start]) start++;
  let end = 0;
  while (end < shortest - start && gone.at(-1 - end) === added.at(-1 - end))
    end++;
  return {
    line: line + start,
    remove: remove - start - end,
    added: added.slice(start, added.length - end),
  };
}

// A file with its changes, from the first line to the last. One that was taken or left is a part of the code around it.
export function partsOf(
  code: string,
  changes: readonly EditedCode[] = [],
): readonly CodePart[] {
  const old = linesIn(code);
  const edits = changes
    .flatMap(({ id, edits, state = "open" }) =>
      edits.map((edit, place) => ({
        ...bareEdit(old, edit),
        id,
        place,
        places: edits.length,
        state,
      })),
    )
    .toSorted((one, other) => one.line - other.line);
  const parts: (
    ChangedLines | (SameLines & { pairs: LinePair[]; settled: Span[] })
  )[] = [];
  let [row, line] = [0, 0];
  const same = (pairs: readonly LinePair[], isSettled = false) => {
    let last = parts.at(-1);
    if (last?.kind !== "same") {
      if (pairs.length === 0) return;
      last = { kind: "same", pairs: [], settled: [] };
      parts.push(last);
    }
    const from = last.pairs.length;
    last.pairs.push(...pairs);
    if (isSettled) last.settled.push([from, last.pairs.length]);
  };
  const stay = (end: number, isSettled = false) => {
    const pairs: LinePair[] = [];
    while (row < end && row < old.length) {
      const each: CodeLine = {
        kind: "same",
        text: old[row++] ?? "",
        old: row,
        next: ++line,
        changed: [],
      };
      pairs.push({ old: each, next: each });
    }
    same(pairs, isSettled);
  };
  for (const { id, place, places, state, ...edit } of edits) {
    stay(edit.line - 1);
    const { added } = edit;
    if (state === "left") {
      stay(edit.line - 1 + edit.remove, true);
      continue;
    }
    if (state === "taken") {
      row += edit.remove;
      same(
        added.map((text) => {
          const each: CodeLine = {
            kind: "same",
            text,
            next: ++line,
            changed: [],
          };
          return { old: each, next: each };
        }),
        true,
      );
      continue;
    }
    const pairs: LinePair[] = [];
    let [gone, come]: [CodeLine[], CodeLine[]] = [[], []];
    const close = () => {
      pairs.push(...pairsOf(gone, come));
      [gone, come] = [[], []];
    };
    for (const [kind, from, to] of stepsBetween(
      old.slice(row, row + edit.remove),
      added,
    ))
      if (kind === "same") {
        close();
        const each: CodeLine = {
          kind,
          text: added[to] ?? "",
          old: row + from + 1,
          next: ++line,
          changed: [],
        };
        pairs.push({ old: each, next: each });
      } else if (kind === "gone")
        gone.push({
          kind,
          text: old[row + from] ?? "",
          old: row + from + 1,
          changed: [],
        });
      else
        come.push({ kind, text: added[to] ?? "", next: ++line, changed: [] });
    close();
    row += edit.remove;
    parts.push({ kind: "changed", id, place, places, pairs });
  }
  stay(old.length);
  return parts;
}

export interface LineGroup {
  readonly pairs: readonly LinePair[];
  // Far from every change, so the lines are folded until one asks for them.
  readonly isFar: boolean;
}

const leastFolded = 4;

// Without a change beside them or in them, lines are all there is to read.
export function groupsOf(
  { pairs, settled }: SameLines,
  context: number,
  isFirst: boolean,
  isLast: boolean,
): readonly LineGroup[] {
  if (isFirst && isLast && settled.length === 0)
    return [{ pairs, isFar: false }];
  const near: Span[] = [
    [0, isFirst ? 0 : context],
    ...settled.map(([from, to]): Span => [from - context, to + context]),
    [pairs.length - (isLast ? 0 : context), pairs.length],
  ];
  const groups: LineGroup[] = [];
  let [begin, end] = [0, 0];
  const close = (next: number) => {
    if (end > begin)
      groups.push({ pairs: pairs.slice(begin, end), isFar: false });
    if (next > end) groups.push({ pairs: pairs.slice(end, next), isFar: true });
    begin = next;
  };
  for (const [from, to] of near) {
    if (from - end >= leastFolded) close(from);
    end = Math.min(Math.max(end, to), pairs.length);
  }
  close(pairs.length);
  return groups;
}

// The file as it is with its changes; one that was left is not in it.
export const codeWith = (
  code: string,
  changes: readonly EditedCode[] = [],
): string =>
  partsOf(code, changes)
    .flatMap(({ pairs }) =>
      pairs.flatMap(({ next }) => (next === undefined ? [] : `${next.text}\n`)),
    )
    .join("");

export function countLines(code: string, changes: readonly EditedCode[] = []) {
  const count = { added: 0, removed: 0 };
  const open = changes.map((change) =>
    isLeft(change) ? change : { ...change, state: "open" as const },
  );
  for (const { pairs } of partsOf(code, open))
    for (const { old, next } of pairs) {
      if (old?.kind === "gone") count.removed++;
      if (next?.kind === "new") count.added++;
    }
  return count;
}

// One below the other: between two lines that stayed, first all that goes and then all that comes.
export function stackedLines(pairs: readonly LinePair[]): readonly CodeLine[] {
  const lines: CodeLine[] = [];
  let come: CodeLine[] = [];
  for (const { old, next } of pairs) {
    if (old?.kind === "same") {
      lines.push(...come, old);
      come = [];
      continue;
    }
    if (old !== undefined) lines.push(old);
    if (next !== undefined) come.push(next);
  }
  return [...lines, ...come];
}

export interface CodePiece extends CodeToken {
  readonly from: number;
  readonly isChanged: boolean;
}

// The words of a line in the colours of its highlighter, cut where a changed word begins or ends.
export function piecesOf(
  tokens: readonly CodeToken[],
  changed: readonly Span[],
  // One more cut, behind the indent.
  at = 0,
): readonly CodePiece[] {
  let from = 0;
  return tokens.flatMap(({ text, kind }) => {
    const [start, end] = [from, from + text.length];
    from = end;
    const cuts = [
      start,
      ...[at, ...changed.flat()]
        .filter((cut) => cut > start && cut < end)
        .toSorted((one, other) => one - other),
      end,
    ];
    return cuts.slice(1).map((to, index) => {
      const begin = cuts[index] ?? start;
      return {
        from: begin,
        text: text.slice(begin - start, to - start),
        kind,
        isChanged: changed.some(([a, b]) => begin >= a && to <= b),
      };
    });
  });
}
