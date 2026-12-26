"use client";

import { type ComponentProps, useState } from "react";
import { classes } from "./part";
import "./transcript.css";

interface Piece {
  readonly start: number;
  readonly text: string;
}

export interface TranscriptProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  // What is settled: the words that were recognised for good, or those the agent has said.
  readonly text: string;
  // What follows it and is quieter: words still uncertain, or still to be said.
  readonly rest?: string;
}

// Text that comes with a voice. Words that settle turn to full ink where they stand.
export function Transcript({
  text,
  rest = "",
  className,
  ...others
}: TranscriptProps) {
  const [pieces, setPieces] = useState<readonly Piece[]>(() => [
    { start: 0, text },
  ]);
  const known = pieces.map((piece) => piece.text).join("");
  if (known !== text)
    setPieces(
      known !== "" && text.startsWith(known)
        ? [...pieces, { start: known.length, text: text.slice(known.length) }]
        : [{ start: 0, text }],
    );
  return (
    <span {...others} className={classes("ui-transcript", className)}>
      {pieces.map((piece) => (
        <span
          key={piece.start}
          className="ui-transcript__settled"
          data-new={piece.start > 0 || undefined}
        >
          {piece.text}
        </span>
      ))}
      {rest !== "" && <span className="ui-transcript__rest">{rest}</span>}
    </span>
  );
}
