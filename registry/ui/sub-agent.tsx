"use client";

import type { ComponentProps, ReactNode } from "react";
import { SubagentIcon } from "./agent-icons";
import { classes } from "./part";
import {
  ActivityRow,
  type ActivityOpenProps,
  useActivityAnnouncement,
  useActivityOpen,
} from "./activity-row";
import type { RunState } from "./run-state";
import { type AgentStep, AgentStepList } from "./agent-steps";
import { useUiText } from "./ui-text";
import "./sub-agent.css";

export interface SubagentProps
  extends Omit<ComponentProps<"div">, "children">, ActivityOpenProps {
  /** The task-based name of the subagent, such as “Expense check”. */
  readonly name: string;
  /** A one-sentence summary of the subagent's assigned task. */
  readonly text: string;
  /** The execution status: `running`, `done`, or `failed`. */
  readonly state: RunState;
  /** Step-by-step actions performed by the subagent, revealed when the row is expanded. */
  readonly steps?: readonly AgentStep[];
  /** The final output returned by the subagent, revealed when the row is expanded. */
  readonly result?: ReactNode;
  /** Overrides the default text for the result heading. */
  readonly resultLabel?: string;
  /** The start timestamp in Unix milliseconds; the live timer counts up from this time until `durationMs` is set. */
  readonly since?: number;
  /** The elapsed duration in milliseconds, which stops the live timer once set. */
  readonly durationMs?: number;
}

export function Subagent({
  name,
  text,
  state,
  steps = [],
  result,
  resultLabel,
  since,
  durationMs,
  open,
  defaultOpen,
  onOpenChange,
  className,
  ...rest
}: SubagentProps) {
  const words = useUiText(
    {
      ja: { result: "結果" },
      zh: { result: "结果" },
      "zh-Hant": { result: "結果" },
      ko: { result: "결과" },
      fr: { result: "Résultat" },
      en: { result: "Result" },
    },
    { result: resultLabel },
  );
  const [isOpen, setOpen] = useActivityOpen(state, {
    open,
    defaultOpen,
    onOpenChange,
  });
  const region = useActivityAnnouncement(state, `${name} ${text}`);
  const hasDetail = steps.length > 0 || result !== undefined;
  return (
    <div {...rest} className={classes("ui-sub-agent", className)}>
      <ActivityRow
        state={state}
        icon={SubagentIcon}
        lead={name}
        text={text}
        since={since}
        durationMs={durationMs}
        open={isOpen}
        onOpenChange={setOpen}
        detail={
          hasDetail ? (
            <div className="ui-sub-agent__detail">
              {steps.length > 0 && <AgentStepList steps={steps} />}
              {result !== undefined && (
                <div className="ui-sub-agent__result">
                  <span className="ui-label">{words.result}</span>
                  <div>{result}</div>
                </div>
              )}
            </div>
          ) : undefined
        }
      />
      {region}
    </div>
  );
}
