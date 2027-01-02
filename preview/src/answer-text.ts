// In the text of an answer an empty line parts paragraphs, "- " begins a point, **words** stand out and [1] is the
// first source, which `ProseCitations` puts in.
export interface Piece {
  readonly kind: "text" | "strong";
  readonly text: string;
}

export type Block =
  | { readonly kind: "paragraph"; readonly pieces: readonly Piece[] }
  | { readonly kind: "points"; readonly points: readonly (readonly Piece[])[] };

const piecesOf = (line: string): readonly Piece[] =>
  line
    .split("**")
    .map((text, at): Piece => ({
      kind: at % 2 === 0 ? "text" : "strong",
      text,
    }))
    .filter(({ text }) => text !== "");

export function blocksOf(text: string): readonly Block[] {
  return text
    .split("\n\n")
    .filter((block) => block.trim() !== "")
    .map((block) =>
      block.startsWith("- ")
        ? {
            kind: "points",
            points: block
              .split("\n")
              .map((line) => piecesOf(line.replace(/^- ?/, ""))),
          }
        : { kind: "paragraph", pieces: piecesOf(block) },
    );
}

// The first letters of an answer that is still being written, without half a mark at the end.
export function begunText(text: string, length: number): string {
  const cut = text
    .slice(0, length)
    .trimEnd()
    .replace(/(?:\n-?|(?<!\*)\*)$/, "")
    .trimEnd();
  const isOpen = cut.split("**").length % 2 === 0;
  if (!isOpen) return cut;
  return cut.endsWith("**") ? cut.slice(0, -2) : `${cut}**`;
}
