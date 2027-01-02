"use client";

import { Check, ChevronDown, Circle, type LucideIcon, X } from "lucide-react";
import {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { useAnnouncement } from "./announcement";
import { TextMorph } from "./text-morph";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./collapsible";
import { ContentTransition } from "./content-transition";
import { DrawnCheck } from "./feedback";
import { Icon } from "./icon";
import type { SeenText } from "./letter-transition";
import { classes } from "./part";
import { pressClass } from "./press";
import type { RunState, AgentStepState } from "./run-state";
import { Spinner } from "./spinner";
import { formatSeconds } from "./time-format";
import { useUiLocale, useUiText } from "./ui-text";
import { useNow } from "./use-now";
import "./activity-row.css";

// The end of the work is seen before its detail closes.
const closeAfterMs = 900;
// What took less would read as no seconds at all.
const shortestMs = 500;

export interface ActivityOpenProps {
  /** The controlled open state. By default, stays open while running and collapses to a summary row when finished. */
  readonly open?: boolean;
  /** Opens it initially when uncontrolled. */
  readonly defaultOpen?: boolean;
  /** Called with the next open state when it opens or closes. */
  readonly onOpenChange?: (open: boolean) => void;
}

export function useActivityOpen(
  state: RunState,
  { open, defaultOpen, onOpenChange }: ActivityOpenProps,
  // Work of a second or two would only flicker; it opens when it fails.
  whileRunning = true,
): readonly [open: boolean, setOpen: (open: boolean) => void] {
  const done = state === "done";
  const [chosen, setChosen] = useState(defaultOpen);
  const [settled, setSettled] = useState(done);
  if (!done && settled) setSettled(false);
  useEffect(() => {
    if (!done) return undefined;
    const timer = window.setTimeout(() => setSettled(true), closeAfterMs);
    return () => window.clearTimeout(timer);
  }, [done]);
  return [
    open ?? chosen ?? (whileRunning ? !settled : state === "failed"),
    (next) => {
      setChosen(next);
      onOpenChange?.(next);
    },
  ];
}

// Says what is going on while it runs, and how it ended. What was over before it came into the page is not news.
export function useActivityAnnouncement(
  state: AgentStepState,
  said: string | undefined,
): ReactNode {
  const { region, announce } = useAnnouncement();
  const wasRunning = useRef(false);
  useEffect(() => {
    if (said !== undefined && (state === "running" || wasRunning.current))
      announce(said);
    if (state === "running") wasRunning.current = true;
  }, [said, state, announce]);
  return region;
}

interface RunIconProps {
  /** The current step status: `waiting`, `running`, `done`, or `failed`. */
  readonly state: AgentStepState;
  /**
   * Replaces the status checkmark with a custom icon. Use it for rows where the action type matters more than the
   * outcome.
   */
  readonly icon?: LucideIcon;
}

// A state it already had when it came into the page is not drawn anew.
export function ActivityIcon({ state, icon }: RunIconProps) {
  const [first] = useState(state);
  const ofKind =
    icon !== undefined && state !== "running" && state !== "failed";
  return (
    <ContentTransition
      value={ofKind ? "kind" : state}
      animateHeight={false}
      className="ui-activity-row__icon"
    >
      <span
        className="ui-activity-row__sign"
        data-state={state}
        data-kind={icon !== undefined || undefined}
      >
        {state === "running" ? (
          <Spinner />
        ) : state === "failed" ? (
          <Icon icon={X} />
        ) : icon !== undefined ? (
          <Icon icon={icon} />
        ) : state === "waiting" ? (
          <Icon icon={Circle} size={12} />
        ) : first === "done" ? (
          <Icon icon={Check} />
        ) : (
          <DrawnCheck size={16} />
        )}
      </span>
    </ContentTransition>
  );
}

function RunTime({ ms }: { readonly ms: number }) {
  return (
    <span className="ui-activity-row__time ui-tabular">
      {formatSeconds(ms, useUiLocale())}
    </span>
  );
}

function RunClock({ since }: { readonly since: number }) {
  return <RunTime ms={useNow(1000) - since} />;
}

export interface ActivityRowProps
  extends Omit<ComponentProps<"div">, "children">, RunIconProps {
  /** A single sentence describing what the step is doing or did. */
  readonly text: string;
  /** The actor performing the action, shown before the text. */
  readonly lead?: string;
  /**
   * Alternate phrasings of the sentence. Reserves the width of the widest one so the trailing timestamp does not shift.
   */
  readonly variants?: readonly string[];
  /** Renders the sentence with heavier weight. Use it for a heading row above related steps. */
  readonly strong?: boolean;
  /** The start timestamp in Unix milliseconds; the live timer counts up from this time until `durationMs` is set. */
  readonly since?: number;
  /** The elapsed duration in milliseconds, which stops the live timer once set. */
  readonly durationMs?: number;
  /** Expandable content shown below the row, such as input and output. By default, the row is not interactive. */
  readonly detail?: ReactNode;
  /** The controlled open state. Update it in `onOpenChange`. */
  readonly open?: boolean;
  /** Called with the next open state when it opens or closes. */
  readonly onOpenChange?: (open: boolean) => void;
  /** Called when the row is clicked to go to the place it is about, such as a line of code. Only works without `detail`. */
  readonly onPlace?: (() => void) | undefined;
  /** Highlights the row, such as while the place it is about is shown. */
  readonly lit?: boolean | undefined;
}

// The one shape of everything an agent does: an icon, a sentence, the time, and what lies behind it.
export function ActivityRow({
  state,
  icon,
  text,
  lead,
  variants = [],
  strong = false,
  since,
  durationMs,
  detail,
  open,
  onOpenChange,
  onPlace,
  lit = false,
  className,
  ...rest
}: ActivityRowProps) {
  const states = useUiText({
    ja: {
      done: "完了",
      running: "実行中",
      waiting: "待機中",
      failed: "失敗",
    },
    zh: {
      done: "已完成",
      running: "进行中",
      waiting: "等待中",
      failed: "失败",
    },
    "zh-Hant": {
      done: "已完成",
      running: "進行中",
      waiting: "等待中",
      failed: "失敗",
    },
    ko: {
      done: "완료",
      running: "진행 중",
      waiting: "대기 중",
      failed: "실패",
    },
    fr: {
      done: "Terminé",
      running: "En cours",
      waiting: "En attente",
      failed: "Échec",
    },
    en: {
      done: "Done",
      running: "Running",
      waiting: "Waiting",
      failed: "Failed",
    },
  });
  const carried = useRef<SeenText>(null);
  const time =
    durationMs !== undefined
      ? durationMs >= shortestMs && <RunTime ms={durationMs} />
      : since !== undefined &&
        state === "running" && <RunClock since={since} />;
  const line = (
    <span className="ui-activity-row__text">
      <span className="ui-beside-words">
        <span className="ui-spoken">{states[state]} </span>
      </span>
      {lead !== undefined && (
        <>
          <span className="ui-activity-row__lead">{lead}</span>{" "}
        </>
      )}
      {variants.length > 0 ? (
        <TextMorph
          className="ui-tabular"
          text={text}
          variants={variants}
          sharedRef={carried}
        />
      ) : (
        <TextMorph text={text} sharedRef={carried} />
      )}
      {time !== false && <> {time}</>}
      {detail !== undefined && (
        <Icon
          icon={ChevronDown}
          size={14}
          className="ui-activity-row__chevron"
        />
      )}
    </span>
  );
  // The icon stands outside the row: a detail that arrives together with the end of the work must not mount it anew,
  // or its check would not be drawn.
  return (
    <div
      {...rest}
      className={classes("ui-activity-row", className)}
      data-state={state}
      data-strong={strong || undefined}
      data-lit={lit || undefined}
    >
      <ActivityIcon state={state} icon={icon} />
      {detail === undefined && onPlace !== undefined ? (
        <button
          type="button"
          className={`ui-activity-row__row ${pressClass}`}
          onClick={onPlace}
        >
          {line}
        </button>
      ) : detail === undefined ? (
        <div className="ui-activity-row__row">{line}</div>
      ) : (
        <Collapsible
          open={open}
          onOpenChange={onOpenChange}
          className="ui-chrome"
        >
          <CollapsibleTrigger
            render={
              <button
                type="button"
                className={`ui-activity-row__row ${pressClass}`}
              />
            }
          >
            {line}
          </CollapsibleTrigger>
          <CollapsiblePanel className="ui-activity-row__detail ui-content">
            {detail}
          </CollapsiblePanel>
        </Collapsible>
      )}
    </div>
  );
}
