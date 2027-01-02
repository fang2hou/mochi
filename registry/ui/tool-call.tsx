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
  /** Arguments passed to the tool, as name-value pairs or a custom node such as a `CodeBlock`. */
  readonly input?: readonly (readonly [name: string, value: ReactNode])[];
  /** The returned result, rendered as text or custom elements. */
  readonly output?: ReactNode;
  /** An error explanation displayed in place of the output. */
  readonly error?: ReactNode;
  /** Overrides the default text for the input heading. */
  readonly inputLabel?: string;
  /** Overrides the default text for the output heading. */
  readonly outputLabel?: string;
  /** Overrides the default text for the error heading. */
  readonly errorLabel?: string;
}

export interface ToolCallDetailProps extends ToolCallContent {
  /** Overrides the default text for the placeholder line while awaiting output. */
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
  /** The execution status: `running`, `done`, or `failed`. */
  readonly state: RunState;
  /** A one-sentence summary of what the tool reads or modifies. */
  readonly text: string;
  /** The icon representing the tool. */
  readonly icon?: LucideIcon;
  /** The start timestamp in Unix milliseconds; the live timer counts up from this time until `durationMs` is set. */
  readonly since?: number;
  /** The elapsed duration in milliseconds, which stops the live timer once set. */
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
