"use client";

import type { LucideIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { classes } from "./part";
import {
  ActivityRow,
  type ActivityOpenProps,
  useActivityAnnouncement,
  useActivityOpen,
} from "./activity-row";
import {
  finishedText,
  type RunState,
  runStateOf,
  type AgentStepState,
  underWayText,
} from "./run-state";
import { formatSeconds } from "./time-format";
import { useUiLocale, useUiText } from "./ui-text";
import "./agent-steps.css";

export type { AgentStepState } from "./run-state";

export interface AgentStep {
  readonly id: string;
  readonly state: AgentStepState;
  // One sentence: what it does, or did.
  readonly text: string;
  // Opens under the sentence: what was found, `ToolCallDetail`, `TerminalOutput`, an error.
  readonly detail?: ReactNode;
  readonly durationMs?: number;
  // What kind of work it is, such as a pen for an edit, in place of the tick.
  readonly icon?: LucideIcon;
  // Leads to what the step is about, such as a line of code. Only without `detail`.
  readonly onPlace?: () => void;
  // Its place is the one that is shown, or under the pointer.
  readonly lit?: boolean;
}

export interface AgentStepListProps extends Omit<
  ComponentProps<"ol">,
  "children"
> {
  /** The ordered list of steps, each with an `id`, status, and description. */
  readonly steps: readonly AgentStep[];
}

// The steps alone, for a place that has a heading of its own.
export function AgentStepList({
  steps,
  className,
  ...rest
}: AgentStepListProps) {
  return (
    <ol {...rest} className={classes("ui-agent-steps__list", className)}>
      {steps.map(({ id, ...step }) => (
        <li key={id} className="ui-agent-steps__step">
          <ActivityRow {...step} />
        </li>
      ))}
    </ol>
  );
}

export interface AgentStepsProps
  extends Omit<ComponentProps<"div">, "children">, ActivityOpenProps {
  /** The ordered list of steps, each with an `id`, status, and description. */
  readonly steps: readonly AgentStep[];
  /** The start timestamp in Unix milliseconds; the live timer counts up from this time until `durationMs` is set. */
  readonly since?: number;
  /** The elapsed duration in milliseconds, which stops the live timer once set. */
  readonly durationMs?: number;
  /** Header text shown above the steps while running, replacing the default step count. */
  readonly runningLabel?: string;
  /** Header text shown above the steps once all complete, replacing the default step count. */
  readonly doneLabel?: string;
  /** Header text shown above the steps when a step fails. */
  readonly failedLabel?: string;
}

export function AgentSteps({
  steps,
  since,
  durationMs,
  open,
  defaultOpen,
  onOpenChange,
  runningLabel,
  doneLabel,
  failedLabel,
  className,
  ...rest
}: AgentStepsProps) {
  const locale = useUiLocale();
  const { failed } = useUiText(
    {
      ja: { failed: "途中で停止しました" },
      zh: { failed: "任务未完成" },
      "zh-Hant": { failed: "執行未完成" },
      ko: { failed: "실행이 중단되었습니다" },
      fr: { failed: "Interrompu avant la fin" },
      en: { failed: "Stopped before finishing" },
    },
    { failed: failedLabel },
  );
  const states = steps.map((step) => step.state);
  const state = runStateOf(states);
  const at = states.findIndex(
    (each) => each === "running" || each === "waiting",
  );
  const labels: Readonly<Record<RunState, string>> = {
    running:
      runningLabel ??
      underWayText(at === -1 ? steps.length || 1 : at + 1, locale),
    done:
      doneLabel ??
      finishedText(states.filter((each) => each === "done").length, locale),
    failed,
  };
  const [isOpen, setOpen] = useActivityOpen(state, {
    open,
    defaultOpen,
    onOpenChange,
  });
  const region = useActivityAnnouncement(
    state,
    state === "running"
      ? steps.find((step) => step.state === "running")?.text
      : durationMs === undefined
        ? labels[state]
        : `${labels[state]} ${formatSeconds(durationMs, locale)}`,
  );
  return (
    <div {...rest} className={classes("ui-agent-steps", className)}>
      <ActivityRow
        strong
        state={state}
        text={labels[state]}
        variants={
          state === "running"
            ? [doneLabel ?? finishedText(steps.length, locale)]
            : []
        }
        since={since}
        durationMs={durationMs}
        open={isOpen}
        onOpenChange={setOpen}
        detail={<AgentStepList steps={steps} />}
      />
      {region}
    </div>
  );
}
