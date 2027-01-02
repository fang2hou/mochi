"use client";

import { type LucideIcon, Wrench } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { DescriptionList } from "./metadata";
import { classes } from "./part";
import {
  ActivityRow,
  type ActivityOpenProps,
  useActivityAnnouncement,
  useActivityOpen,
} from "./activity-row";
import type { RunState } from "./run-state";
import { ShimmerText } from "./shimmer-text";
import { useUiText } from "./ui-text";
import "./tool-call.css";

interface ToolCallContent {
  /** What it was given: pairs of name and value, or anything else such as a `CodeBlock`. */
  readonly input?: readonly (readonly [name: string, value: ReactNode])[];
  /** What came out, as text or any part. */
  readonly output?: ReactNode;
  /** Why it failed, in place of the output. */
  readonly error?: ReactNode;
  /** Your own words for the heading over the input. */
  readonly inputLabel?: string;
  /** Your own words for the heading over the output. */
  readonly outputLabel?: string;
  /** Your own words for the heading over the error. */
  readonly errorLabel?: string;
}

export interface ToolCallDetailProps extends ToolCallContent {
  /** Your own words for the line while there is no output yet. */
  readonly waitingLabel?: string;
}

// From input to output; also the `detail` of a step in `AgentSteps`.
export function ToolCallDetail({
  input = [],
  output,
  error,
  inputLabel,
  outputLabel,
  errorLabel,
  waitingLabel,
}: ToolCallDetailProps) {
  const text = useUiText(
    {
      ja: {
        input: "入力",
        output: "結果",
        error: "エラー",
        waiting: "結果を待っています",
      },
      zh: {
        input: "输入",
        output: "结果",
        error: "错误",
        waiting: "正在等待结果",
      },
      "zh-Hant": {
        input: "輸入",
        output: "結果",
        error: "錯誤",
        waiting: "正在等待結果",
      },
      ko: {
        input: "입력",
        output: "결과",
        error: "오류",
        waiting: "결과를 기다리는 중",
      },
      fr: {
        input: "Entrée",
        output: "Résultat",
        error: "Erreur",
        waiting: "En attente du résultat",
      },
      en: {
        input: "Input",
        output: "Result",
        error: "Error",
        waiting: "Waiting for result",
      },
    },
    {
      input: inputLabel,
      output: outputLabel,
      error: errorLabel,
      waiting: waitingLabel,
    },
  );
  const failed = error !== undefined;
  return (
    <div className="ui-tool-call__detail">
      {input.length > 0 && (
        <div className="ui-tool-call__part">
          <span className="ui-label">{text.input}</span>
          <DescriptionList items={input} />
        </div>
      )}
      <div className="ui-tool-call__part" data-failed={failed || undefined}>
        <span className="ui-label">{failed ? text.error : text.output}</span>
        <div>
          {error ?? output ?? <ShimmerText>{text.waiting}</ShimmerText>}
        </div>
      </div>
    </div>
  );
}

export interface ToolCallProps
  extends
    Omit<ComponentProps<"div">, "children">,
    ActivityOpenProps,
    ToolCallContent {
  /** How far it is: `running`, `done` or `failed`. */
  readonly state: RunState;
  /** What it looks up or changes, in one sentence. */
  readonly text: string;
  /** The icon of the tool. */
  readonly icon?: LucideIcon;
  /** When it began, in milliseconds since 1970; the clock runs from here until `durationMs` is known. */
  readonly since?: number;
  /** How long it took, in milliseconds; the clock stops once it is there. */
  readonly durationMs?: number;
}

// One use of a tool in a line. It opens by itself only when it fails.
export function ToolCall({
  state,
  text,
  icon = Wrench,
  since,
  durationMs,
  open,
  defaultOpen,
  onOpenChange,
  input,
  output,
  error,
  inputLabel,
  outputLabel,
  errorLabel,
  className,
  ...rest
}: ToolCallProps) {
  const [isOpen, setOpen] = useActivityOpen(
    state,
    { open, defaultOpen, onOpenChange },
    false,
  );
  const region = useActivityAnnouncement(state, text);
  return (
    <div {...rest} className={classes("ui-tool-call", className)}>
      <ActivityRow
        state={state}
        icon={icon}
        text={text}
        since={since}
        durationMs={durationMs}
        open={isOpen}
        onOpenChange={setOpen}
        detail={
          <ToolCallDetail
            input={input}
            output={output}
            error={error}
            inputLabel={inputLabel}
            outputLabel={outputLabel}
            errorLabel={errorLabel}
          />
        }
      />
      {region}
    </div>
  );
}
