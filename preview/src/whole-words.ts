// A hand rarely stops at the edge of a word. What it has marked is quoted with its first and last word whole.
export function wholeWords(text: string, start: number, end: number): string {
  const words = [
    ...new Intl.Segmenter(undefined, { granularity: "word" }).segment(text),
  ].filter(
    ({ index, segment }) => index < end && index + segment.length > start,
  );
  return words
    .map(({ segment }) => segment)
    .join("")
    .trim();
}
