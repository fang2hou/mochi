"use client";

import type { ComponentProps, ReactNode } from "react";
import { ThinkingIcon } from "./agent-icons";
import { classes } from "./part";
import {
  ActivityRow,
  type ActivityOpenProps,
  useActivityAnnouncement,
  useActivityOpen,
} from "./activity-row";
import { ScrollArea } from "./scroll-area";
import { useUiText } from "./ui-text";
import { useFollowEnd } from "./use-follow-end";
import "./reasoning.css";

export interface ReasoningProps
  extends Omit<ComponentProps<"div">, "children">, ActivityOpenProps {
  /** Indicates active reasoning: expanded while streaming thoughts, then collapsed to a single line. */
  readonly thinking?: boolean;
  /** The start timestamp in Unix milliseconds; the live timer counts up from this time until `durationMs` is set. */
  readonly since?: number;
  /** The elapsed duration in milliseconds, which stops the live timer once set. */
  readonly durationMs?: number;
  /** Overrides the default text for the status line while thinking. */
  readonly thinkingLabel?: string;
  /** Overrides the default text for the status line once thinking finishes. */
  readonly doneLabel?: string;
  /** The reasoning content, as plain text or rendered elements. Shows only the status line until content arrives. */
  readonly children?: ReactNode;
}

export function Reasoning({
  thinking = false,
  since,
  durationMs,
  open,
  defaultOpen,
  onOpenChange,
  thinkingLabel,
  doneLabel,
  className,
  children,
  ...rest
}: ReasoningProps) {
  const text = useUiText(
    {
      ja: { thinking: "思考しています", done: "思考の内容" },
      zh: { thinking: "正在思考", done: "思考过程" },
      "zh-Hant": { thinking: "正在思考", done: "推理過程" },
      ko: { thinking: "생각하는 중", done: "생각한 내용" },
      fr: { thinking: "Réflexion", done: "Raisonnement" },
      en: { thinking: "Thinking", done: "Thought process" },
    },
    { thinking: thinkingLabel, done: doneLabel },
  );
  const state = thinking ? "running" : "done";
  const label = thinking ? text.thinking : text.done;
  const [isOpen, setOpen] = useActivityOpen(state, {
    open,
    defaultOpen,
    onOpenChange,
  });
  const region = useActivityAnnouncement(state, label);
  const follow = useFollowEnd();
  const isEmpty = children === undefined || children === "";
  return (
    <div {...rest} className={classes("ui-reasoning", className)}>
      <ActivityRow
        strong
        state={state}
        icon={ThinkingIcon}
        text={label}
        variants={thinking ? [text.done] : []}
        since={since}
        durationMs={durationMs}
        open={isOpen}
        onOpenChange={setOpen}
        detail={
          isEmpty ? undefined : (
            <ScrollArea viewportRef={follow} className="ui-reasoning__scroll">
              <div className="ui-reasoning__text ui-content">{children}</div>
            </ScrollArea>
          )
        }
      />
      {region}
    </div>
  );
}
