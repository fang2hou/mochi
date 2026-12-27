export interface TextPiece {
  readonly kind: "same" | "gone" | "new";
  readonly text: string;
}

// With less in common, a sentence is another one, and is exchanged as a whole.
const leastInCommon = 0.45;

// A date written as 3月22日 is one word: one figure exchanged in it cannot be read.
const wholeDate = /((?:\d+\s*[年月日년월일]\s*)*\d+\s*[年月日년월일])/u;

const wordsOf = (text: string, locale: string): readonly string[] => {
  const segmenter = new Intl.Segmenter(locale, { granularity: "word" });
  return text
    .split(wholeDate)
    .flatMap((part, index) =>
      index % 2 === 1
        ? [part]
        : [...segmenter.segment(part)].map(({ segment }) => segment),
    );
};

// A space, a sign or a single letter between two changes belongs to them: words in ruins are harder to read than a phrase
// exchanged.
const isBridge = (text: string) =>
  [...text].length === 1 || !/[\p{L}\p{N}]/u.test(text);

// What two versions of a passage have in common, word by word, and what goes and comes between.
export function differenceOf(
  before: string,
  after: string,
  locale = "en",
): readonly TextPiece[] {
  const [old, next] = [wordsOf(before, locale), wordsOf(after, locale)];
  const longest = Array.from(
    { length: old.length + 1 },
    () => new Uint16Array(next.length + 1),
  );
  const at = (row: number, column: number) => longest[row]?.[column] ?? 0;
  for (let row = old.length - 1; row >= 0; row--)
    for (let column = next.length - 1; column >= 0; column--)
      longest[row]![column] =
        old[row] === next[column]
          ? at(row + 1, column + 1) + 1
          : Math.max(at(row + 1, column), at(row, column + 1));

  const runs: { same: string; gone: string; new: string }[] = [];
  let [row, column] = [0, 0];
  let run = { same: "", gone: "", new: "" };
  const close = () => {
    runs.push(run);
    run = { same: "", gone: "", new: "" };
  };
  while (row < old.length || column < next.length) {
    if (row < old.length && old[row] === next[column]) {
      if (run.gone !== "" || run.new !== "") close();
      run.same += old[row];
      row++;
      column++;
    } else if (
      column >= next.length ||
      (row < old.length && at(row + 1, column) >= at(row, column + 1))
    )
      run.gone += old[row++];
    else run.new += next[column++];
  }
  close();

  const joined: typeof runs = [];
  for (const each of runs) {
    const last = joined.at(-1);
    if (last !== undefined && isBridge(each.same)) {
      const isChange = each.gone !== "" || each.new !== "";
      if (isChange && (last.gone !== "" || last.new !== "")) {
        last.gone += each.same + each.gone;
        last.new += each.same + each.new;
        continue;
      }
    }
    joined.push({ ...each });
  }
  const common = joined.reduce((sum, each) => sum + each.same.length, 0);
  const isRemade =
    before !== "" &&
    after !== "" &&
    common < Math.max(before.length, after.length) * leastInCommon;
  if (isRemade)
    return [
      { kind: "gone", text: before },
      { kind: "new", text: after },
    ];
  return joined.flatMap((each) =>
    (["same", "gone", "new"] as const).flatMap((kind): TextPiece[] =>
      each[kind] === "" ? [] : [{ kind, text: each[kind] }],
    ),
  );
}
