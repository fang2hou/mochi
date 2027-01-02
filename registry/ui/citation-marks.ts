const number = "[1-9]\\d{0,2}";
const mark = new RegExp(
  `\\s*\\[(${number}(?:\\s*[,、，]\\s*${number})*)\\]`,
  "g",
);
const begunMark = /\s*\[[\d\s,、，]*$/;

// The words of a text and, in their place, the numbers of its sources: `[1]`, `[1][2]` or `[1, 2]`. At the end of a text
// that is still being written a mark that has only begun is left out until all of it is there.
export function citedPieces(
  text: string,
  isEnd: boolean,
): readonly (string | number)[] {
  const pieces: (string | number)[] = [];
  let from = 0;
  for (const match of text.matchAll(mark)) {
    pieces.push(
      text.slice(from, match.index),
      ...(match[1] ?? "").split(/[,、，]/).map(Number),
    );
    from = match.index + match[0].length;
  }
  const rest = text.slice(from);
  pieces.push(isEnd ? rest.replace(begunMark, "") : rest);
  return pieces.filter((piece) => piece !== "");
}
