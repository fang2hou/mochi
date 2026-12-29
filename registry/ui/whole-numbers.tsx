import type { ReactNode } from "react";
import "./whole-numbers.css";

const digits = "[0-9０-９]+";
const numbers = new RegExp(`(〒?${digits}(?:[-‐‑–−－ー]${digits})+)`);

// The longest that has room in every tile; what is longer breaks as before.
const longest = 14;

// A text whose block numbers and postal codes, such as 1-2-3, stay on one line. Some browsers break them at a hyphen,
// and no style forbids it for the numbers alone. What is not a text comes back as it is.
export function wholeNumbers(text: ReactNode): ReactNode {
  if (typeof text !== "string") return text;
  const pieces = text.split(numbers);
  if (pieces.length === 1) return text;
  return pieces.map((piece, index) =>
    index % 2 === 1 && piece.length <= longest ? (
      <span key={index} className="ui-whole-number">
        {piece}
      </span>
    ) : (
      piece
    ),
  );
}
