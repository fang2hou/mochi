"use client";

import { type CSSProperties, type ReactElement, useRef, useState } from "react";
import { TooltipContent, TooltipRoot, TooltipTrigger } from "./tooltip";
import "./text-lines.css";

// How many lines a text takes before it ends in an ellipsis, or `free` for as many as it needs.
export type TextLines = number | "free";

const isCut = (text: HTMLElement) =>
  text.scrollWidth > text.clientWidth ||
  // Letters may reach a little below the last line.
  text.scrollHeight > text.clientHeight + 4;

interface LimitedTextProps {
  /**
   * Maximum visible lines before truncating with an ellipsis (showing full text in a tooltip), or `free` for no limit.
   */
  readonly lines: TextLines;
  /** The child element containing the text. */
  readonly children: ReactElement<Record<string, unknown>>;
}

// Where the text is cut, a tooltip shows all of it.
export function LimitedText({ lines, children }: LimitedTextProps) {
  const text = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [whole, setWhole] = useState<string | null>();
  return (
    <TooltipRoot
      open={open}
      onOpenChange={(next) => {
        const own = text.current;
        const shows = next && own !== null && isCut(own);
        if (shows) setWhole(own.textContent);
        setOpen(shows);
      }}
    >
      <TooltipTrigger
        ref={(element: HTMLElement | null) => {
          text.current = element;
        }}
        render={children}
        className="ui-text-lines"
        data-lines={lines}
        style={{ "--text-lines": lines } as CSSProperties}
      />
      <TooltipContent>{whole}</TooltipContent>
    </TooltipRoot>
  );
}
