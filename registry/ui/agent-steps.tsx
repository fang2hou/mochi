"use client";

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
}

export interface AgentStepListProps extends Omit<
  ComponentProps<"ol">,
  "children"
> {
  /** The steps in their order, each with its `id`, its state and what it does. */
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
  /** The steps in their order, each with its `id`, its state and what it does. */
  readonly steps: readonly AgentStep[];
  /** When it began, in milliseconds since 1970; the clock runs from here until `durationMs` is known. */
  readonly since?: number;
  /** How long it took, in milliseconds; the clock stops once it is there. */
  readonly durationMs?: number;
  /** The line over the steps while it works, in place of the built-in count of steps. */
  readonly runningLabel?: string;
  /** The line over the steps once all are done, in place of the built-in count of steps. */
  readonly doneLabel?: string;
  /** The line over the steps when one has failed. */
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
