"use client";

import type { LucideIcon } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type KeyboardEvent,
  type ReactNode,
  use,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AgentIcon } from "./agent-icons";
import { Badge } from "./badge";
import { Collapsible, CollapsiblePanel } from "./collapsible";
import { Icon } from "./icon";
import { useMarking } from "./marked-text";
import { classes } from "./part";
import {
  pathsOfChange,
  pathToSource,
  type ThreadSpot,
  type ThreadStop,
} from "./thread-path";
import { watchSize } from "./together";
import { useUiText } from "./ui-text";
import "./traced-text.css";

interface Tracing {
  readonly base: string;
  readonly open: string | undefined;
  readonly toggle: (id: string) => void;
}

const TracingContext = createContext<Tracing>({
  base: "",
  open: undefined,
  toggle: () => undefined,
});

// Where the thread runs, from the start of the text's own room.
// Outside the text, 8px clear of it.
const margin = -9;

export interface TracedTextProps extends ComponentProps<"div"> {
  // The statement whose source is shown.
  readonly open?: string | null;
  readonly defaultOpen?: string;
  readonly onOpenChange?: (open: string | undefined) => void;
  // The places a change runs through, by the ids of `Statement` and `ThreadPlace`: first the one it begins at. It rests
  // while a source is open.
  readonly change?: readonly string[];
}

const placeOf = (root: HTMLElement, id: string) =>
  root.querySelector<HTMLElement>(`[data-thread="${CSS.escape(id)}"]`);

// A text whose statements lead back to where they come from. A thread runs from the words along the margin to the words
// they rest on, and in the same margin from a change to everything that follows from it.
export function TracedText({
  open,
  defaultOpen,
  onOpenChange,
  change,
  className,
  children,
  ...rest
}: TracedTextProps) {
  const base = useId();
  const [own, setOwn] = useState(defaultOpen);
  const shown = open === undefined ? own : (open ?? undefined);
  const root = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<readonly string[]>([]);
  const key = shown ?? change?.join(" ") ?? "";

  useLayoutEffect(() => {
    const element = root.current;
    if (element === null || key === "") return undefined;
    const read = () => {
      const area = element.getBoundingClientRect();
      // In a zoomed box the page counts other pixels than the drawing does.
      const zoom = area.width / element.offsetWidth || 1;
      const spotOf = (
        words: Element,
        last: boolean,
      ): ThreadSpot | undefined => {
        const lines = [...words.getClientRects()].filter(
          ({ width }) => width > 0,
        );
        const line = lines.at(last ? -1 : 0);
        return (
          line && {
            left: (line.left - area.left) / zoom,
            right: (line.right - area.left) / zoom,
            foot: (line.bottom - area.top) / zoom,
          }
        );
      };
      const draw = (): readonly string[] => {
        if (shown === undefined && change !== undefined) {
          const stops = change.flatMap((id): ThreadStop | [] => {
            const place = placeOf(element, id);
            const line = place?.getClientRects()[0];
            if (place === null || line === undefined) return [];
            const height = Number.parseFloat(
              getComputedStyle(place).lineHeight,
            );
            return {
              left: (line.left - area.left) / zoom - 3,
              middle:
                (line.top - area.top) / zoom +
                Math.min(height, line.height / zoom) / 2,
            };
          });
          return pathsOfChange(stops, margin);
        }
        const words = placeOf(element, key);
        const source = element.querySelector(
          `[data-thread-source="${CSS.escape(key)}"] mark`,
        );
        const from = words && spotOf(words, true);
        const to = source && spotOf(source, false);
        return from && to ? [pathToSource(from, to, margin)] : [];
      };
      const next = draw();
      return () => {
        setPaths((now) => (now.join() === next.join() ? now : next));
        return undefined;
      };
    };
    read()();
    const watch = watchSize(read);
    watch.observe(element);
    return () => watch.disconnect();
  }, [key, shown, change]);

  const tracing = useMemo(
    () => ({
      base,
      open: shown,
      toggle: (id: string) => {
        const next = id === shown ? undefined : id;
        setOwn(next);
        onOpenChange?.(next);
      },
    }),
    [base, shown, onOpenChange],
  );
  return (
    <div {...rest} ref={root} className={classes("ui-traced-text", className)}>
      <TracingContext value={tracing}>{children}</TracingContext>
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
  readonly id: string;
  readonly certainty?: StatementCertainty;
  // In place of the word the certainty brings.
  readonly flag?: string;
}

// Words one can ask for their source. What is certain stays quiet; what the agent has assumed stands out.
export function Statement({
  id,
  certainty = "sourced",
  flag,
  className,
  children,
  ...rest
}: StatementProps) {
  const { base, open, toggle } = use(TracingContext);
  const text = useUiText(
    {
      ja: { assumed: "仮置き", missing: "不足" },
      zh: { assumed: "假定", missing: "缺失" },
      "zh-Hant": { assumed: "推論", missing: "待補" },
      ko: { assumed: "추정", missing: "누락" },
      fr: { assumed: "Hypothèse", missing: "Manquant" },
      en: { assumed: "Assumed", missing: "Missing" },
    },
    {},
  );
  const { noteStart, hasMarked } = useMarking();
  const isOpen = open === id;
  const word = flag ?? (certainty === "sourced" ? undefined : text[certainty]);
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
      onMouseDown={noteStart}
      onClick={(event) => {
        if (!hasMarked(event, event.currentTarget)) toggle(id);
      }}
      onKeyDown={(event: KeyboardEvent) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        toggle(id);
      }}
    >
      <span className="ui-statement__words">{children}</span>
      {word !== undefined && (
        <>
          {" "}
          <Badge tone="warning" className="ui-statement__flag">
            {word}
          </Badge>
        </>
      )}
    </span>
  );
}

export interface ThreadPlaceProps extends Omit<ComponentProps<"div">, "id"> {
  readonly id: string;
}

// Anything else a change can reach, such as a row of a table.
export function ThreadPlace({ id, ...rest }: ThreadPlaceProps) {
  return <div {...rest} data-thread={id} />;
}

export interface StatementSourceProps extends Omit<
  ComponentProps<"div">,
  "title"
> {
  // The id of the statement. It stands below the paragraph the statement is in.
  readonly of: string;
  readonly icon?: LucideIcon;
  readonly title?: ReactNode;
  // Where in it: a page, a sheet, a minute.
  readonly place?: ReactNode;
  // The words around, and between them those the statement rests on, to which the thread leads.
  readonly before?: string;
  readonly words?: string;
  readonly after?: string;
  // Without a source: why the agent has written it all the same.
  readonly reason?: ReactNode;
  // A button that opens the document there, or plays the moment.
  readonly action?: ReactNode;
}

export function StatementSource({
  of,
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
}: StatementSourceProps) {
  const { base, open } = use(TracingContext);
  return (
    <Collapsible open={open === of}>
      <CollapsiblePanel className="ui-statement-source__panel">
        <div
          {...rest}
          id={`${base}-${of}`}
          className={classes("ui-statement-source ui-encloses", className)}
          data-thread-source={of}
        >
          {title !== undefined && (
            <div className="ui-statement-source__head">
              {icon !== undefined && <Icon icon={icon} />}
              <span className="ui-statement-source__title">{title}</span>
              {place !== undefined && (
                <span className="ui-statement-source__place ui-tabular">
                  {place}
                </span>
              )}
              {action}
            </div>
          )}
          {words !== undefined && (
            <blockquote className="ui-statement-source__quote">
              {before}
              <mark>{words}</mark>
              {after}
            </blockquote>
          )}
          {reason !== undefined && (
            <p className="ui-statement-source__reason">
              <Icon icon={AgentIcon} />
              <span>{reason}</span>
            </p>
          )}
          {children}
        </div>
      </CollapsiblePanel>
    </Collapsible>
  );
}
