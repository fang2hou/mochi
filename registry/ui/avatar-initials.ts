const eastAsian =
  /^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;

const lengthOf = (text: string) => [...text].length;

export function shortNameOf(name: string): string {
  const words = name.trim().split(/\s+/u);
  const first = words[0] ?? "";
  if (eastAsian.test(first))
    return lengthOf(first) === 1 ? words.join("") : first;
  const last = words.length > 1 ? (words.at(-1) ?? "") : "";
  return `${[...first][0] ?? ""}${[...last][0] ?? ""}`.toUpperCase();
}

// The same person has the same one of the names everywhere, on a server as in a browser.
export function chosenBy(
  key: string,
  names: readonly string[],
): string | undefined {
  let hash = 2_166_136_261;
  for (const letter of key.trim())
    hash = Math.imul(hash ^ (letter.codePointAt(0) ?? 0), 16_777_619);
  hash = Math.imul(hash ^ (hash >>> 15), 2_246_822_507);
  return names[((hash ^ (hash >>> 13)) >>> 0) % names.length];
}

export function needsTag(text: string): boolean {
  return eastAsian.test(text) || lengthOf(text) > 2;
}
