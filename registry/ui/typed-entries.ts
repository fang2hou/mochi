const separators = /[,;\n\t，；、]+/u;

// What was typed or pasted, one entry for each comma, semicolon, tab or line.
export const entriesOf = (text: string): readonly string[] =>
  text
    .split(separators)
    .map((entry) => entry.trim())
    .filter((entry) => entry !== "");

export const hasSeveral = (text: string): boolean => separators.test(text);

export interface Taken<Value> {
  readonly values: readonly Value[];
  // What nothing could be made of stays in the field.
  readonly left: string;
}

export function takeEntries<Value>(
  text: string,
  chosen: readonly Value[],
  known: (entry: string) => Value | undefined,
  isSame: (one: Value, other: Value) => boolean,
): Taken<Value> {
  const values = [...chosen];
  const left: string[] = [];
  for (const entry of entriesOf(text)) {
    const value = known(entry);
    if (value === undefined) left.push(entry);
    else if (!values.some((each) => isSame(each, value))) values.push(value);
  }
  return { values, left: left.join(", ") };
}
