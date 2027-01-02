"use client";

import { ChevronDown, ChevronUp, type LucideIcon, Quote } from "lucide-react";
import {
  Children,
  type ComponentProps,
  createContext,
  type PointerEvent as PressEvent,
  type ReactNode,
  type RefObject,
  use,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AgentIcon } from "./agent-icons";
import { Badge } from "./badge";
import { IconButton } from "./button";
import { Icon } from "./icon";
import { useMarking } from "./marked-text";
import { classes } from "./part";
import { presenceProps, usePresence } from "./presence";
import { ScrollArea } from "./scroll-area";
import { linesOf } from "./selected-lines";
import {
  endsOfView,
  pastTheLine,
  type SheetRow,
  sheetShape,
  upToTheLine,
  type ViewBox,
} from "./sheet-shape";
import { pathsOfChange, type ThreadStop } from "./thread-path";
import { watchSize } from "./together";
import { useUiText } from "./ui-text";
import { useJoinedRef } from "./use-joined-ref";
import "./traced-text.css";

interface Tracing {
  readonly base: string;
  readonly open: string | undefined;
  readonly root: RefObject<HTMLDivElement | null>;
  readonly toggle: (id: string) => void;
  readonly step: (by: 1 | -1) => void;
  // Goes back to the statement.
  readonly close: () => void;
  // Says that a press began in the sheet or in what the sheet has opened.
  readonly keep: () => void;
  // Reads the source out without moving the focus.
  readonly say: (words: string) => void;
}

const nothing = () => undefined;

const calmly = (): ScrollBehavior =>
  matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";

const TracingContext = createContext<Tracing>({
  base: "",
  open: undefined,
  root: { current: null },
  toggle: nothing,
  step: nothing,
  close: nothing,
  keep: nothing,
  say: nothing,
});

// The buttons to the sentences beside this one, and the line they stand in: that of the last quote, by its id.
const StepsContext = createContext<{
  readonly at: string | undefined;
  readonly steps: ReactNode;
}>({ at: undefined, steps: undefined });

// Where the thread of a change runs: outside the text, 8px clear of it.
const margin = -9;
// How far the sheet reaches out into the padding around the text, and over the words of its sentence.
const reach = 12;
const outset = 6;
const corner = 16;
// Less than this shows no quote and its place.
const least = 132;
// A longer quote scrolls inside the sheet, so that some of the text stays in view.
const tallest = 400;
// Between the edge of the sheet and the letters above or below it.
const clear = 2;

export interface TracedTextProps extends ComponentProps<"div"> {
  /** The ID of the statement whose source popover is open, or `null` for none. */
  readonly open?: string | null;
  /** The ID of the statement whose source opens initially, when uncontrolled. */
  readonly defaultOpen?: string;
  /** Called with the ID of the statement whose source opens, or `undefined` when closed. */
  readonly onOpenChange?: (open: string | undefined) => void;
  /** Ordered IDs of all elements affected by an edit, starting from the origin, linked by a margin thread. */
  readonly change?: readonly string[];
}

const placeOf = (root: HTMLElement, id: string) =>
  root.querySelector<HTMLElement>(`[data-thread="${CSS.escape(id)}"]`);

// The edge of the sheet beside the outer line of its sentence, which begins at `line`: a little outside it, but where
// one can scroll to, and in the middle between the letters and a control that is closer.
function edgeAt(
  line: number,
  controls: readonly Pick<SheetRow, "top" | "bottom">[],
  end: number,
) {
  const letters = line + 4;
  const free = controls.reduce(
    (edge, { top, bottom }) =>
      top < line && bottom > edge - clear
        ? Math.max(edge, (bottom + letters) / 2)
        : edge,
    line - 4,
  );
  return Math.min(letters, Math.max(free, end));
}

const statementsOf = (root: HTMLElement | null) => [
  ...(root?.querySelectorAll<HTMLElement>(".ui-statement") ?? []),
];

// What somebody is writing in a sheet is not lost by a press beside it.
const holdsWords = (field: Element | null, root: HTMLElement | null) =>
  (field instanceof HTMLTextAreaElement || field instanceof HTMLInputElement) &&
  field.value !== "" &&
  field.closest(".ui-statement-source") !== null &&
  root?.contains(field) === true;

// Where the letters of the text stand, without the sheet and what is only read out.
function textLinesOf(root: HTMLElement, sheet: HTMLElement): DOMRect[] {
  const words = root.ownerDocument.createTreeWalker(
    root,
    NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
    (node) => {
      if (node instanceof Text) return NodeFilter.FILTER_ACCEPT;
      return node === sheet ||
        (node instanceof Element && node.matches(".ui-spoken"))
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_SKIP;
    },
  );
  const range = root.ownerDocument.createRange();
  const lines: DOMRect[] = [];
  while (words.nextNode()) {
    range.selectNodeContents(words.currentNode);
    for (const line of range.getClientRects())
      if (line.width > 0) lines.push(line);
  }
  return lines;
}

// What one presses or writes in is cut as little as a line of text.
const controlsOf = (root: HTMLElement, sheet: HTMLElement) =>
  [
    ...root.querySelectorAll(
      "button, input, textarea, select, [role='button']:not(.ui-statement)",
    ),
  ].flatMap((control) => {
    const box = control.getBoundingClientRect();
    return box.width === 0 || sheet.contains(control) ? [] : [box];
  });

// The box a sheet has to stay in: the window, or what scrolls around the text. A box that only clips grows with the sheet
// below, but cuts what stands out above. What rests over it, such as a bar, stands in the `scroll-margin-block` of the
// sentence. `ends` is what comes into view by scrolling, for a sentence may be cut by the edge just now.
function viewOf(element: HTMLElement, anchor: HTMLElement) {
  const page = element.ownerDocument.documentElement;
  let top = 0;
  let bottom = page.clientHeight;
  const boxes: ViewBox[] = [];
  const boxOf = (box: HTMLElement, from: number, to: number): ViewBox => ({
    top: from,
    bottom: to,
    scrollTop: box.scrollTop,
    scrollRest: Math.max(
      0,
      box.scrollHeight - box.clientHeight - box.scrollTop,
    ),
  });
  for (
    let around = element.parentElement;
    around !== null && around !== page;
    around = around.parentElement
  ) {
    const { overflowY } = getComputedStyle(around);
    if (overflowY === "visible") continue;
    const box = around.getBoundingClientRect();
    const isScrolled = overflowY === "auto" || overflowY === "scroll";
    boxes.push(boxOf(around, box.top, isScrolled ? box.bottom : Infinity));
    top = Math.max(top, box.top);
    if (isScrolled) bottom = Math.min(bottom, box.bottom);
  }
  const { scrollMarginBlockStart, scrollMarginBlockEnd } =
    getComputedStyle(anchor);
  boxes.push(boxOf(page, 0, page.clientHeight));
  const ends = endsOfView(boxes);
  const before = Number.parseFloat(scrollMarginBlockStart);
  const after = Number.parseFloat(scrollMarginBlockEnd);
  return {
    top: top + before,
    bottom: bottom - after,
    ends: { top: ends.top + before, bottom: ends.bottom - after },
  };
}

// A text whose statements lead back to where they come from. A press lays the words of the source on a sheet right below
// the statement, over the lines that follow, so no line moves. A thread in the margin runs from a change to everything
// that follows from it.
export function TracedText({
  open,
  defaultOpen,
  onOpenChange,
  change,
  className,
  children,
  ref,
  ...rest
}: TracedTextProps) {
  const base = useId();
  const [own, setOwn] = useState(defaultOpen);
  const shown = open === undefined ? own : (open ?? undefined);
  const root = useRef<HTMLDivElement>(null);
  const spoken = useRef<HTMLSpanElement>(null);
  const isKept = useRef(false);
  const [paths, setPaths] = useState<readonly string[]>([]);
  const key = shown === undefined ? (change?.join(" ") ?? "") : "";

  useLayoutEffect(() => {
    const element = root.current;
    if (element === null || key === "" || change === undefined)
      return undefined;
    const read = () => {
      const area = element.getBoundingClientRect();
      // In a zoomed box the page counts other pixels than the drawing does.
      const zoom = area.width / element.offsetWidth || 1;
      const stops = change.flatMap((id): ThreadStop | [] => {
        const place = placeOf(element, id);
        const line = place?.getClientRects()[0];
        if (place === null || line === undefined) return [];
        const height = Number.parseFloat(getComputedStyle(place).lineHeight);
        return {
          left: (line.left - area.left) / zoom - 3,
          middle:
            (line.top - area.top) / zoom +
            Math.min(height, line.height / zoom) / 2,
        };
      });
      const next = pathsOfChange(stops, margin);
      return () => {
        setPaths((now) => (now.join() === next.join() ? now : next));
        return undefined;
      };
    };
    read()();
    const watch = watchSize(read);
    watch.observe(element);
    return () => watch.disconnect();
  }, [key, change]);

  const tracing = useMemo((): Tracing => {
    const show = (next: string | undefined) => {
      setOwn(next);
      onOpenChange?.(next);
    };
    return {
      base,
      open: shown,
      root,
      toggle: (id) => show(id === shown ? undefined : id),
      step: (by) => {
        const all = statementsOf(root.current);
        const at = all.findIndex(({ dataset }) => dataset["thread"] === shown);
        const next = all[at + by];
        if (at < 0 || next === undefined) return;
        next.focus({ preventScroll: true });
        next.scrollIntoView({ block: "nearest", behavior: calmly() });
        show(next.dataset["thread"]);
      },
      close: () => {
        statementsOf(root.current)
          .find(({ dataset }) => dataset["thread"] === shown)
          ?.focus({ preventScroll: true });
        show(undefined);
      },
      keep: () => {
        isKept.current = true;
      },
      say: (words) => {
        if (spoken.current !== null) spoken.current.textContent = words;
      },
    };
  }, [base, shown, onOpenChange]);

  const isOpen = shown !== undefined;
  useEffect(() => {
    const page = root.current?.ownerDocument;
    if (!isOpen || page === undefined) return undefined;
    const press = ({ target }: PointerEvent) => {
      const isInside = isKept.current;
      isKept.current = false;
      const statement =
        target instanceof Element ? target.closest(".ui-statement") : null;
      if (isInside || (statement && root.current?.contains(statement))) return;
      if (holdsWords(page.activeElement, root.current)) return;
      setOwn(undefined);
      onOpenChange?.(undefined);
    };
    // Before a dialog around the text hears it, wherever the focus is in there, but after a menu that the sheet has opened.
    const leave = (event: globalThis.KeyboardEvent) => {
      const { target } = event;
      if (event.key !== "Escape" || event.isComposing) return;
      if (!(target instanceof Node) || root.current === null) return;
      if (!root.current.contains(target) && !target.contains(root.current))
        return;
      event.preventDefault();
      event.stopPropagation();
      tracing.close();
    };
    page.addEventListener("pointerdown", press);
    page.addEventListener("keydown", leave, true);
    return () => {
      page.removeEventListener("pointerdown", press);
      page.removeEventListener("keydown", leave, true);
    };
  }, [isOpen, onOpenChange, tracing]);

  return (
    <div
      {...rest}
      ref={useJoinedRef(root, ref)}
      className={classes("ui-traced-text", className)}
      data-open={isOpen || undefined}
    >
      <TracingContext value={tracing}>{children}</TracingContext>
      <span ref={spoken} className="ui-spoken" aria-live="polite" />
      <svg
        className="ui-traced-text__threads"
        data-shown={key !== "" || undefined}
        aria-hidden
      >
        {paths.map((path, index) => (
          <path key={`${key} ${index}`} d={path} pathLength={1} />
        ))}
      </svg>
    </div>
  );
}

// What a statement rests on: a source, nothing but the agent's own guess, or a source that says too little.
export type StatementCertainty = "sourced" | "assumed" | "missing";

export interface StatementProps extends Omit<ComponentProps<"span">, "id"> {
  /** Unique identifier linking the statement to its `StatementSource` and any `change` thread. */
  readonly id: string;
  /**
   * Confidence level: `sourced` is backed by a citation, `assumed` is inferred by the agent, and `missing` lacks
   * required data.
   */
  readonly certainty?: StatementCertainty;
  /** Overrides the default badge word determined by `certainty`. */
  readonly flag?: string;
}

export interface EvidenceHighlightProps extends ComponentProps<"mark"> {
  /** The ID of the statement supported by this highlight within a multi-statement source. */
  readonly of?: string;
}

// The words of a statement and those of its source that say the same: they light up together.
export function EvidenceHighlight({
  of,
  className,
  ...rest
}: EvidenceHighlightProps) {
  const { open } = use(TracingContext);
  return (
    <mark
      {...rest}
      className={classes("ui-carried", className)}
      data-quiet={(of !== undefined && of !== open) || undefined}
    />
  );
}

// The last word, or the last two characters where words have no spaces, so that the sign behind them begins no line.
const lastWord =
  /[\p{sc=Han}\p{sc=Hiragana}\p{sc=Katakana}\p{P}]{1,2}$|\S{1,14}$/u;

function endOf(children: ReactNode): readonly [ReactNode, string] {
  const parts = Children.toArray(children);
  const last = parts.at(-1);
  if (typeof last !== "string") return [children, ""];
  const end = lastWord.exec(last)?.[0] ?? "";
  return [
    [...parts.slice(0, -1), last.slice(0, last.length - end.length)],
    end,
  ];
}

// Statement text with an optional source. Uncertain or missing content is marked before a source is opened.
export function Statement({
  id,
  certainty = "sourced",
  flag,
  className,
  children,
  onMouseDown,
  onClick,
  onKeyDown,
  ...rest
}: StatementProps) {
  const { base, open, toggle, step } = use(TracingContext);
  const text = useUiText(
    {
      ja: {
        assumed: "仮の内容",
        missing: "情報が足りません",
        source: "出典あり",
      },
      zh: { assumed: "假定", missing: "信息不足", source: "有出处" },
      "zh-Hant": { assumed: "假設", missing: "資訊不足", source: "附有出處" },
      ko: { assumed: "추정", missing: "정보 부족", source: "출처 있음" },
      fr: {
        assumed: "Hypothèse",
        missing: "Information manquante",
        source: "Source disponible",
      },
      en: {
        assumed: "Assumed",
        missing: "Missing information",
        source: "Source available",
      },
    },
    {},
  );
  const { noteStart, hasMarked } = useMarking();
  const isOpen = open === id;
  const word = flag ?? (certainty === "sourced" ? undefined : text[certainty]);
  const [start, end] = endOf(children);
  return (
    <span
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      aria-controls={isOpen ? `${base}-${id}` : undefined}
      {...rest}
      className={classes("ui-statement ui-content ui-touch", className)}
      data-thread={id}
      data-certainty={word === undefined ? undefined : certainty}
      data-flagged={word !== undefined || undefined}
      onMouseDown={(event) => {
        onMouseDown?.(event);
        noteStart(event);
      }}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (!hasMarked(event, event.currentTarget)) toggle(id);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented) return;
        if (event.key === "Enter" || event.key === " ") toggle(id);
        else if (!isOpen) return;
        else if (event.key === "ArrowDown" || event.key === "ArrowRight")
          step(1);
        else if (event.key === "ArrowUp" || event.key === "ArrowLeft") step(-1);
        else return;
        event.preventDefault();
      }}
    >
      <span className="ui-statement__words">{start}</span>
      <span className="ui-statement__end">
        <span className="ui-statement__words">{end}</span>
        {word === undefined ? (
          <span className="ui-statement__sign">
            <Icon icon={Quote} size={12} />
            <span className="ui-spoken">{text.source}</span>
          </span>
        ) : (
          <>
            {" "}
            <Badge
              tone={certainty === "missing" ? "warning" : "neutral"}
              leading={
                certainty === "assumed" ? (
                  <Icon icon={AgentIcon} size={12} />
                ) : undefined
              }
              className="ui-statement__flag"
            >
              {word}
            </Badge>
          </>
        )}
      </span>
    </span>
  );
}

export interface ChangeAnchorProps extends Omit<ComponentProps<"div">, "id"> {
  /** Unique identifier used by `change` to connect this element. */
  readonly id: string;
}

// Anything else a change can reach, such as a row of a table. With the id of a statement in it, the whole row lies on the
// sheet and not the words alone.
export function ChangeAnchor({ id, ...rest }: ChangeAnchorProps) {
  return <div {...rest} data-thread={id} />;
}

export interface SourceQuoteProps extends Omit<ComponentProps<"div">, "title"> {
  /** An icon indicating the source type, such as an email or spreadsheet. */
  readonly icon?: LucideIcon;
  /** The title of the source document. */
  readonly title?: ReactNode;
  /** Location within the source (such as a page, sheet, or timestamp) or a list of multiple locations. */
  readonly place?: ReactNode;
  /** Surrounding context appearing immediately before the cited excerpt. */
  readonly before?: string;
  /** The exact cited excerpt supporting the statement, rendered highlighted. */
  readonly words?: string;
  /** Surrounding context appearing immediately after the cited excerpt. */
  readonly after?: string;
  /** An action button to open the source at that location or play the timestamp. */
  readonly action?: ReactNode;
}

// One passage of one source. Several stand below each other in a `StatementSource`.
export function SourceQuote({
  icon,
  title,
  place,
  before,
  words,
  after,
  action,
  className,
  children,
  ...rest
}: SourceQuoteProps) {
  const id = useId();
  const { at, steps } = use(StepsContext);
  const hasSteps = at === id && steps !== undefined;
  return (
    <div {...rest} className={classes("ui-source-quote", className)}>
      {(words !== undefined || children !== undefined) && (
        <blockquote className="ui-source-quote__words">
          {children ?? (
            <>
              {before}
              <EvidenceHighlight>{words}</EvidenceHighlight>
              {after}
            </>
          )}
        </blockquote>
      )}
      {title !== undefined && (
        <div
          className="ui-source-quote__place"
          data-line={id}
          data-steps={hasSteps || undefined}
        >
          <span className="ui-source-quote__title">
            {icon !== undefined && <Icon icon={icon} size={14} />}
            <span className="ui-shortened">{title}</span>
          </span>
          {Children.map(place, (fact) => (
            <span className="ui-source-quote__where ui-tabular">{fact}</span>
          ))}
          {action}
          {hasSteps && steps}
        </div>
      )}
    </div>
  );
}

export interface StatementSourceProps extends SourceQuoteProps {
  /** The statement ID, or list of IDs, backed by this source. */
  readonly of: string | readonly string[];
  /** Explains why the agent included an unsourced statement. */
  readonly reason?: ReactNode;
}

// Each sentence has a sheet of its own, so that one fades while the next one comes.
export function StatementSource({ of, ...rest }: StatementSourceProps) {
  return [of]
    .flat()
    .map((id: string) => <SheetOfStatement key={id} {...rest} of={id} />);
}

function SheetOfStatement(props: Omit<SheetProps, "closing">) {
  const { open } = use(TracingContext);
  const { mounted, closing } = usePresence(open === props.of);
  return mounted ? <Sheet {...props} closing={closing} /> : null;
}

interface SheetProps extends Omit<StatementSourceProps, "of"> {
  readonly of: string;
  readonly closing: boolean;
}

function Sheet({
  of,
  closing,
  icon,
  title,
  place,
  before,
  words,
  after,
  reason,
  action,
  className,
  children,
  ...rest
}: SheetProps) {
  const { base, root, step, keep, say } = use(TracingContext);
  const sheet = useRef<HTMLDivElement>(null);
  const shape = useRef<SVGPathElement>(null);
  const [neighbours, setNeighbours] = useState<readonly boolean[]>();
  const [stepsAt, setStepsAt] = useState<string>();
  const text = useUiText(
    {
      ja: { previous: "前の文", next: "次の文", source: "この文の出典" },
      zh: { previous: "上一句", next: "下一句", source: "这句话的出处" },
      "zh-Hant": { previous: "上一句", next: "下一句", source: "這句話的出處" },
      ko: {
        previous: "이전 문장",
        next: "다음 문장",
        source: "이 문장의 출처",
      },
      fr: {
        previous: "Phrase précédente",
        next: "Phrase suivante",
        source: "Source de cette phrase",
      },
      en: {
        previous: "Previous sentence",
        next: "Next sentence",
        source: "Source of this sentence",
      },
    },
    {},
  );

  useLayoutEffect(() => {
    const element = sheet.current;
    // The ref of the text is not set yet when a sheet is open from the start.
    const box = element?.closest<HTMLElement>(".ui-traced-text") ?? null;
    if (box === null || element === null || closing) return undefined;
    const all = statementsOf(box);
    const at = all.findIndex(({ dataset }) => dataset["thread"] === of);
    setNeighbours(
      at < 0 || all.length < 2 ? undefined : [at > 0, at < all.length - 1],
    );
    // Decided when it opens and when the text gets another width, so that nothing changes sides under the eye.
    let side:
      | {
          readonly isAbove: boolean;
          readonly room: number;
          readonly top: number;
          readonly bottom: number;
        }
      | undefined;
    let sideAt = 0;
    const read = () => {
      const anchor = placeOf(box, of);
      if (anchor === null) return undefined;
      const area = box.getBoundingClientRect();
      const zoom = area.width / box.offsetWidth || 1;
      const origin = (element.offsetParent ?? box).getBoundingClientRect();
      const style = getComputedStyle(box);
      const lineHeight = Number.parseFloat(style.lineHeight);
      const fromBox = (rect: DOMRect): SheetRow => ({
        left: (rect.left - area.left) / zoom,
        right: (rect.right - area.left) / zoom,
        top: (rect.top - area.top) / zoom,
        bottom: (rect.bottom - area.top) / zoom,
      });
      const width = area.width / zoom;
      const lined = (row: SheetRow): SheetRow => {
        const middle = (row.top + row.bottom) / 2;
        return {
          left: row.left - outset,
          right: row.right + outset,
          top: middle - lineHeight / 2,
          bottom: middle + lineHeight / 2,
        };
      };
      const words = [
        ...anchor.querySelectorAll(".ui-statement__words, .ui-statement__end"),
      ];
      const rows = anchor.matches(".ui-statement")
        ? linesOf(
            words
              .flatMap((each) => [...each.getClientRects()])
              .filter((rect) => rect.width > 0)
              .map((rect) => lined(fromBox(rect))),
          )
        : [fromBox(anchor.getBoundingClientRect())];
      const first = rows[0];
      const last = rows.at(-1);
      if (first === undefined || last === undefined) return undefined;
      const content = element.firstElementChild as HTMLElement;
      const scroller = content.querySelector<HTMLElement>(
        ":scope > .ui-statement-source__scroll > .ui-scroll-area__viewport",
      );
      if (scroller === null) return undefined;
      const scrollerTop = scroller.getBoundingClientRect().top;
      const heightOf = (part: Element | null | undefined) =>
        (part?.getBoundingClientRect().height ?? 0) / zoom;
      const endOf = (part: Element) =>
        (part.getBoundingClientRect().bottom - scrollerTop) / zoom +
        scroller.scrollTop;
      const places = content.querySelectorAll<HTMLElement>("[data-line]");
      const line = places[places.length - 1];
      const isSingle =
        places.length === 1 && line?.parentElement?.parentElement === scroller;
      const wordsEnd = line?.previousElementSibling
        ? endOf(line.previousElementSibling)
        : 0;
      // Not by the line itself, which stays in view, nor by what the page could scroll: the hint of a button lies lower
      // and counts there although it is hidden.
      const lineEnd = isSingle ? wordsEnd + heightOf(line) : 0;
      const lowest = [...scroller.children].findLast(
        (each) => each.getClientRects().length > 0,
      );
      const around = content.offsetHeight - scroller.clientHeight;
      const whole = Math.round(
        around +
          Math.max(
            lineEnd,
            lowest
              ? endOf(lowest) +
                  Number.parseFloat(getComputedStyle(lowest).marginBlockEnd)
              : 0,
          ),
      );
      if (side === undefined || sideAt !== width) {
        const view = viewOf(box, anchor);
        const below = (view.bottom - area.top) / zoom - last.bottom - 8;
        const above = first.top + (area.top - view.top) / zoom - 8;
        // What the page has opened by itself outside the view is read later: it has all the room it needs.
        const isLater =
          below < 0 && !box.contains(box.ownerDocument.activeElement);
        const isAbove =
          !isLater &&
          whole > below &&
          above > below &&
          above >= Math.min(whole, least);
        const room = isAbove ? above : isLater ? Infinity : below;
        side = {
          isAbove,
          room: Math.max(room, least),
          top: (view.ends.top - area.top) / zoom + 1,
          bottom: (view.ends.bottom - area.top) / zoom - 1,
        };
        sideAt = width;
      }
      const { isAbove, room } = side;
      const lines = textLinesOf(box, element).map(fromBox);
      const controls = controlsOf(box, element).map(fromBox);
      const covered = [...lines, ...controls].map((each) =>
        isAbove ? { top: -each.bottom, bottom: -each.top } : each,
      );
      const from = isAbove ? -first.top : last.bottom;
      const wished = from + Math.min(whole, tallest, room);
      const past = wished + pastTheLine(wished, covered, clear);
      const upTo = upToTheLine(from + room, covered, clear);
      const size =
        (past > from + room && upTo - from >= least ? upTo : past) - from;
      const height = Math.min(whole, size);
      const extra = size - height;
      const seen = height - around;
      // Below the line that names the place there may be more; above it the quote goes on.
      const fade = isSingle
        ? lineEnd > seen + 1
          ? heightOf(line) + 32
          : Math.max(0, Math.min(40, seen - lineEnd))
        : 40;
      const top = isAbove ? first.top - height - extra : last.bottom;
      const own: SheetRow = {
        left: -reach,
        right: width + reach,
        top,
        bottom: top + height + extra,
      };
      // Only the line the sheet does not touch shares its row with the sentence beside it.
      const shared = rows.length === 1 ? -1 : isAbove ? rows.length - 1 : 0;
      const joined = rows.map((row, index): SheetRow => {
        const keepsLeft = !isAbove && index === 0 && row.left > 0;
        const keepsRight = isAbove && index === shared;
        return {
          left: keepsLeft ? row.left : -reach,
          right: keepsRight ? row.right : width + reach,
          top:
            rows[index - 1]?.bottom ??
            (isAbove
              ? row.top
              : edgeAt(row.top, controls, side?.top ?? -Infinity)),
          bottom:
            isAbove && index === rows.length - 1
              ? -edgeAt(
                  -row.bottom,
                  controls.map(({ top, bottom }) => ({
                    top: -bottom,
                    bottom: -top,
                  })),
                  -(side?.bottom ?? Infinity),
                )
              : row.bottom,
        };
      });
      const drawn = sheetShape(
        isAbove ? [own, ...joined] : [...joined, own],
        corner,
      );
      const foot =
        area.height / zoom - Number.parseFloat(style.paddingBlockEnd);
      const growth = isAbove ? 0 : Math.max(0, Math.ceil(own.bottom - foot));
      return () => {
        element.style.left = `${(area.left - origin.left) / zoom}px`;
        element.style.top = `${(area.top - origin.top) / zoom}px`;
        element.style.width = `${width}px`;
        // Of two sheets, one going and one coming, that lies on top which reaches over the sentence of the other.
        const layer = 2 * (isAbove ? Math.max(0, at) : all.length - at) + 1;
        element.style.zIndex = `${layer}`;
        anchor.style.zIndex = `${layer + 1}`;
        content.style.top = `${top}px`;
        content.toggleAttribute("data-scrolls", whole > height + 1);
        content.toggleAttribute("data-single", isSingle);
        scroller.parentElement?.style.setProperty(
          "--scroll-fade-bottom",
          `${Math.round(fade)}px`,
        );
        content.style.maxHeight = `${height}px`;
        content.style.marginBlockStart = `${extra / 2}px`;
        shape.current?.setAttribute("d", drawn);
        box.style.setProperty("--sheet-room", `${growth}px`);
        setStepsAt(line?.dataset["line"] ?? "");
        return undefined;
      };
    };
    read()?.();
    const content = element.firstElementChild as HTMLElement;
    say(
      [
        ...content.querySelectorAll(
          ".ui-source-quote__words, .ui-source-quote__title, .ui-source-quote__where, .ui-statement-source__reason",
        ),
      ]
        .map((each) => each.textContent)
        .join(" "),
    );
    const carried = content.querySelector<HTMLElement>(
      ".ui-carried:not([data-quiet])",
    );
    const view = content.querySelector(".ui-scroll-area__viewport");
    if (view && carried && content.hasAttribute("data-scrolls")) {
      const { top, bottom } = carried.getBoundingClientRect();
      const frame = view.getBoundingClientRect();
      const line = content.hasAttribute("data-single")
        ? content.querySelector("[data-line]")
        : null;
      const end = frame.bottom - (line?.getBoundingClientRect().height ?? 0);
      if (bottom > end) view.scrollTop += (top + bottom - frame.top - end) / 2;
    }
    const watch = watchSize(read);
    watch.observe(box);
    watch.observe(content);
    return () => {
      watch.disconnect();
      box.style.removeProperty("--sheet-room");
      say("");
    };
  }, [of, closing, say]);

  // The sheet lives until it has faded, longer than its sentence is open.
  useLayoutEffect(() => {
    const box = sheet.current?.closest<HTMLElement>(".ui-traced-text");
    const anchor = box ? placeOf(box, of) : null;
    anchor?.setAttribute("data-on-sheet", "");
    return () => {
      anchor?.removeAttribute("data-on-sheet");
      anchor?.style.removeProperty("z-index");
    };
  }, [of]);

  const opener = useRef<Element>(null);
  useLayoutEffect(() => {
    opener.current = sheet.current?.ownerDocument.activeElement ?? null;
  }, []);
  useEffect(() => {
    if (!closing) return;
    const element = sheet.current;
    const focused = element?.ownerDocument.activeElement;
    const isLost =
      focused === element?.ownerDocument.body ||
      element?.contains(focused ?? null);
    if (!isLost) return;
    const back =
      statementsOf(root.current).find(
        ({ dataset }) => dataset["thread"] === of,
      ) ?? opener.current;
    if (back instanceof HTMLElement) back.focus({ preventScroll: true });
  }, [closing, of, root]);

  const steps = neighbours && (
    <div className="ui-statement-source__steps">
      <IconButton
        label={text.previous}
        size="regular"
        tone="plain"
        tooltip={false}
        disabled={!neighbours[0]}
        onClick={() => step(-1)}
      >
        <Icon icon={ChevronUp} />
      </IconButton>
      <IconButton
        label={text.next}
        size="regular"
        tone="plain"
        tooltip={false}
        disabled={!neighbours[1]}
        onClick={() => step(1)}
      >
        <Icon icon={ChevronDown} />
      </IconButton>
    </div>
  );

  return (
    <div
      {...rest}
      ref={sheet}
      id={closing ? undefined : `${base}-${of}`}
      role="group"
      aria-label={text.source}
      className={classes("ui-statement-source", className)}
      {...presenceProps(closing)}
      onPointerDownCapture={(event: PressEvent<HTMLDivElement>) => {
        keep();
        rest.onPointerDownCapture?.(event);
      }}
    >
      <div className="ui-statement-source__content">
        <ScrollArea
          className="ui-statement-source__scroll"
          viewportClassName="ui-statement-source__view"
        >
          <StepsContext value={{ at: stepsAt, steps }}>
            <SourceQuote
              icon={icon}
              title={title}
              place={place}
              before={before}
              words={words}
              after={after}
              action={action}
            />
            {reason !== undefined && (
              <div className="ui-statement-source__reason">
                <Icon icon={AgentIcon} className="ui-line-sign" />
                <span>{reason}</span>
                {stepsAt === "" && steps}
              </div>
            )}
            {children}
          </StepsContext>
        </ScrollArea>
        {stepsAt === "" && reason === undefined && steps}
      </div>
      <svg className="ui-statement-source__ground" aria-hidden>
        <path ref={shape} />
      </svg>
    </div>
  );
}
