"use client";

import { SquareTerminal } from "lucide-react";
import type { ComponentProps, CSSProperties } from "react";
import { CodeCommand } from "./code-block";
import { classes } from "./part";
import {
  ActivityRow,
  type ActivityOpenProps,
  useActivityAnnouncement,
  useActivityOpen,
} from "./activity-row";
import type { RunState } from "./run-state";
import { ScrollArea } from "./scroll-area";
import { useUiText } from "./ui-text";
import { useFollowEnd } from "./use-follow-end";
import "./rest-unseen";
import "./terminal.css";

interface TerminalContent {
  /** The command that was run, which can be copied. */
  readonly command: string;
  /** What it prints, as plain text. What is added at the end is kept in view. */
  readonly output?: string;
  /** How far it is: `running`, `done` or `failed`. */
  readonly state?: RunState;
  /** The number the command ended with. Any but 0 is shown. */
  readonly exitCode?: number;
  /** The greatest height in lines. Longer output scrolls inside. */
  readonly maxRows?: number;
}

// The command with what it prints; also the `detail` of a step in `AgentSteps`.
export function TerminalOutput({
  command,
  output = "",
  state = "done",
  exitCode,
  maxRows = 10,
}: TerminalContent) {
  const text = useUiText({
    ja: { output: "出力", none: "出力はありません", exit: "終了コード" },
    zh: { output: "输出", none: "无输出", exit: "退出码" },
    "zh-Hant": { output: "輸出", none: "無輸出", exit: "結束代碼" },
    ko: { output: "출력", none: "출력이 없습니다", exit: "종료 코드" },
    fr: { output: "Sortie", none: "Aucune sortie", exit: "Code de sortie" },
    en: { output: "Output", none: "No output", exit: "Exit code" },
  });
  const follow = useFollowEnd();
  const printed = output.replace(/\s+$/, "");
  return (
    <div
      className="ui-terminal-output ui-lined"
      style={{ "--terminal-max-rows": maxRows } as CSSProperties}
    >
      <CodeCommand command={command} className="ui-terminal-output__command" />
      <ScrollArea
        horizontal
        viewportRef={follow}
        className="ui-terminal-output__scroll"
      >
        <pre
          className="ui-terminal-output__output"
          aria-label={text.output}
          translate="no"
          data-running={state === "running" || undefined}
        >
          {printed === "" && state !== "running" ? (
            <span className="ui-terminal-output__none ui-chrome">
              {text.none}
            </span>
          ) : (
            <samp>{printed}</samp>
          )}
        </pre>
      </ScrollArea>
      {exitCode !== undefined && exitCode !== 0 && (
        <p className="ui-terminal-output__exit ui-tabular">
          {text.exit} {exitCode}
        </p>
      )}
    </div>
  );
}

export interface TerminalProps
  extends
    Omit<ComponentProps<"div">, "children">,
    ActivityOpenProps,
    TerminalContent {
  /** How far it is: `running`, `done` or `failed`. */
  readonly state: RunState;
  /** What the command is for, in one sentence. */
  readonly text?: string;
  /** When it began, in milliseconds since 1970; the clock runs from here until `durationMs` is known. */
  readonly since?: number;
  /** How long it took, in milliseconds; the clock stops once it is there. */
  readonly durationMs?: number;
}

export function Terminal({
  command,
  output,
  state,
  exitCode,
  maxRows,
  text,
  since,
  durationMs,
  open,
  defaultOpen,
  onOpenChange,
  className,
  ...rest
}: TerminalProps) {
  const words = useUiText({
    ja: {
      running: "コマンドを実行しています",
      done: "コマンドを実行しました",
      failed: "コマンドの実行に失敗しました",
    },
    zh: {
      running: "正在执行命令",
      done: "已执行命令",
      failed: "命令执行失败",
    },
    "zh-Hant": {
      running: "正在執行指令",
      done: "已執行指令",
      failed: "指令執行失敗",
    },
    ko: {
      running: "명령어를 실행하고 있습니다",
      done: "명령어를 실행했습니다",
      failed: "명령어 실행에 실패했습니다",
    },
    fr: {
      running: "Exécution de la commande",
      done: "Commande exécutée",
      failed: "Échec de la commande",
    },
    en: {
      running: "Running command",
      done: "Ran command",
      failed: "Command failed",
    },
  });
  const label = text ?? words[state];
  const [isOpen, setOpen] = useActivityOpen(state, {
    open,
    defaultOpen,
    onOpenChange,
  });
  const region = useActivityAnnouncement(state, label);
  return (
    <div {...rest} className={classes("ui-terminal", className)}>
      <ActivityRow
        state={state}
        icon={SquareTerminal}
        text={label}
        since={since}
        durationMs={durationMs}
        open={isOpen}
        onOpenChange={setOpen}
        detail={
          <TerminalOutput
            command={command}
            output={output}
            state={state}
            exitCode={exitCode}
            maxRows={maxRows}
          />
        }
      />
      {region}
    </div>
  );
}
