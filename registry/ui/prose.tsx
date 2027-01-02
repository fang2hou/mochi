"use client";

import {
  Children,
  cloneElement,
  type ComponentProps,
  createContext,
  Fragment,
  isValidElement,
  type MouseEvent,
  type ReactNode,
  use,
} from "react";
import { InlineCitation, type Source } from "./citation";
import { citedPieces } from "./citation-marks";
import { still } from "./glide";
import { classes } from "./part";
import { ScrollArea } from "./scroll-area";
import { useUiText } from "./ui-text";
import "./prose.css";

export type ProseSize = "regular" | "compact";

export interface ProseProps extends ComponentProps<"div"> {
  /** Use `regular` for articles, or `compact` for chat messages and in-app notes. */
  readonly size?: ProseSize;
}

const litMs = 1600;

// A link to a place in the same text, such as a footnote, goes there without touching the address, which may be that
// of a router. The place takes the focus and is lit for a moment.
function goWithin(event: MouseEvent<HTMLDivElement>) {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey) return;
  const link =
    event.target instanceof Element ? event.target.closest("a") : null;
  const href = link?.getAttribute("href");
  if (!href?.startsWith("#") || href.length < 2) return;
  const place = event.currentTarget.querySelector<HTMLElement>(
    `#${CSS.escape(decodeURIComponent(href.slice(1)))}`,
  );
  if (place === null) return;
  event.preventDefault();
  if (place.tabIndex < 0) place.tabIndex = -1;
  place.focus({ preventScroll: true });
  place.scrollIntoView({
    block: "nearest",
    behavior: still() ? "instant" : "smooth",
  });
  place.toggleAttribute("data-lit", true);
  window.setTimeout(() => place.removeAttribute("data-lit"), litMs);
}

// Running text of plain elements, as a Markdown renderer writes them. What has a class of its own keeps its look, so
// other parts can stand between the paragraphs.
export function Prose({
  size = "regular",
  className,
  onClick,
  ...rest
}: ProseProps) {
  return (
    <div
      className={classes("ui-prose ui-content", className)}
      data-size={size}
      {...rest}
      onClick={(event) => {
        onClick?.(event);
        goWithin(event);
      }}
    />
  );
}

export interface ProseTableProps extends ComponentProps<"table"> {
  /** The accessible name describing what the table shows. */
  readonly label?: string;
  /**
   * Maps vertical mouse wheel scrolling to horizontal movement. Defaults to `false` so vertical page scrolling passes
   * smoothly over it.
   */
  readonly wheelSideways?: boolean;
}

// For `table` in a Markdown renderer: a table too wide for the text scrolls by itself.
export function ProseTable({
  label,
  wheelSideways,
  className,
  ...rest
}: ProseTableProps) {
  const text = useUiText(
    {
      ja: { table: "表" },
      zh: { table: "表格" },
      "zh-Hant": { table: "表格" },
      ko: { table: "표" },
      fr: { table: "Tableau" },
      en: { table: "Table" },
    },
    { table: label },
  );
  return (
    <ScrollArea
      horizontal
      wheelSideways={wheelSideways}
      role="group"
      aria-label={text.table}
      className="ui-prose__scroll"
    >
      <table className={classes("ui-prose__table", className)} {...rest} />
    </ScrollArea>
  );
}

const SourcesContext = createContext<readonly Source[]>([]);

// Here brackets are code, or a button would stand inside a link.
const asWritten = new Set(["a", "code", "kbd", "pre", "samp"]);

function withCitations(
  node: ReactNode,
  sources: readonly Source[],
  isEnd: boolean,
): ReactNode {
  if (typeof node === "string")
    return citedPieces(node, isEnd).map((piece, index) => {
      if (typeof piece === "string") return piece;
      const source = sources[piece - 1];
      return (
        source && <InlineCitation key={index} source={source} number={piece} />
      );
    });
  if (Array.isArray(node)) {
    const all = Children.toArray(node);
    const last = all.findLastIndex(
      (each) => typeof each !== "string" || each.trim() !== "",
    );
    return all.map((each, index) =>
      withCitations(each, sources, isEnd && index === last),
    );
  }
  // What another component does with its children is not known: a Markdown renderer takes nothing but a string.
  if (
    !isValidElement<{ readonly children?: ReactNode }>(node) ||
    (typeof node.type !== "string" && node.type !== Fragment) ||
    asWritten.has(String(node.type)) ||
    node.props.children === undefined
  )
    return node;
  return cloneElement(node, {
    children: withCitations(node.props.children, sources, isEnd),
  });
}

export interface ProseCitationsProps {
  /**
   * The sources in the order of their numbers, so `[1]` is the first. A number without a source is left out. Inside
   * another `ProseCitations` it defaults to the sources of that one.
   */
  readonly sources?: readonly Source[];
  /**
   * Text or plain elements such as `p`, `li`, and `strong` with `[1]`, `[1][2]`, or `[1, 2]` in their text. Inside your
   * own components, such as those of a Markdown renderer, wrap the children in another `ProseCitations`.
   */
  readonly children?: ReactNode;
}

// Puts an `InlineCitation` in the place of each number in the text, also while the text is still coming.
export function ProseCitations({
  sources: own,
  children,
}: ProseCitationsProps) {
  const around = use(SourcesContext);
  const sources = own ?? around;
  return (
    <SourcesContext value={sources}>
      {withCitations(children, sources, true)}
    </SourcesContext>
  );
}
