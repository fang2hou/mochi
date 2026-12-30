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
  // What it is called by its task: 経費の確認担当.
  readonly name: string;
  // What it was asked to do, in one sentence.
  readonly text: string;
  readonly state: RunState;
  readonly steps?: readonly AgentStep[];
  // What it reported back.
  readonly result?: ReactNode;
  readonly resultLabel?: string;
  readonly since?: number;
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
