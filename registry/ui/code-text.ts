export type CodeCharacters = "numeric" | "alpha" | "alphanumeric";

const foreign: Record<CodeCharacters, RegExp> = {
  numeric: /[^0-9]/g,
  alpha: /[^A-Za-z]/g,
  alphanumeric: /[^0-9A-Za-z]/g,
};

// What of a text belongs to the code: digits of full width count as plain ones, and the spaces and hyphens a mail puts
// between them go.
export const codeOf = (
  text: string,
  characters: CodeCharacters,
  length: number,
) => text.normalize("NFKC").replace(foreign[characters], "").slice(0, length);

// A text that is a code and nothing more, such as `482 913`: a longer number has another meaning.
export function wholeCodeOf(
  text: string,
  characters: CodeCharacters,
  length: number,
): string | undefined {
  const code = codeOf(text, characters, length + 1);
  return code.length === length ? code : undefined;
}

export interface CodeEdit {
  readonly code: string;
  readonly caret: number;
}

// A whole code that is pasted replaces what is there, wherever the caret stands; a piece of one goes in at the caret.
export function pasteCode(
  code: string,
  start: number,
  end: number,
  pasted: string,
  length: number,
): CodeEdit {
  if (pasted.length === length) return { code: pasted, caret: length };
  const before = code.slice(0, start) + pasted;
  return {
    code: (before + code.slice(end)).slice(0, length),
    caret: Math.min(before.length, length),
  };
}

// The sizes of the groups, which together have a place for every character.
export function codeGroups(
  length: number,
  wanted: readonly number[] = length === 6 ? [3, 3] : [length],
): readonly number[] {
  const groups: number[] = [];
  let left = length;
  for (const size of wanted) {
    const own = Math.min(size, left);
    if (own > 0) groups.push(own);
    left -= own;
  }
  if (left > 0) groups.push(left);
  return groups;
}

// The box a press belongs to, from where each of them ends: the gap belongs to the one after it.
export function placeUnder(x: number, ends: readonly number[]): number {
  const place = ends.findIndex((end) => x < end);
  return place < 0 ? ends.length : place;
}
