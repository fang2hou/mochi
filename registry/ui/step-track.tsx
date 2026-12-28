"use client";

import type { ComponentProps, ReactNode } from "react";
import { Badge } from "./badge";
import { classes } from "./part";
import { pressClass } from "./press";
import { StateSign } from "./state-sign";
import { useUiText } from "./ui-text";
import "./step-track.css";

export interface TrackStep {
  readonly id: string;
  // One or two words: "Packed".
  readonly label: string;
  // When it was, or when it is expected; of a failed one, what went wrong.
  readonly note?: ReactNode;
  readonly failed?: boolean;
}

export interface StepTrackProps extends Omit<ComponentProps<"ol">, "children"> {
  readonly label: string;
  // Three to five.
  readonly steps: readonly TrackStep[];
  // The step it is at.
  readonly current: string;
  // The furthest one somebody has been to, when they have gone back from there. The way up to it stays open.
  readonly reached?: string;
  // With it, every step up to the furthest one can be pressed.
  readonly onCurrentChange?: (id: string) => void;
  readonly cancelled?: boolean;
  readonly doneText?: string;
  readonly failedText?: string;
  readonly cancelledText?: string;
  // Further names for its pieces, for a sheet that knows them by others.
  readonly pieces?: Readonly<Record<"mark" | "title" | "note", string>>;
}

// A fixed way and where one is on it: a quiet line with a stop for each step, filled as far as it has come.
export function StepTrack({
  label,
  steps,
  current,
  reached = current,
  onCurrentChange,
  cancelled = false,
  doneText,
  failedText,
  cancelledText,
  pieces,
  className,
  ...rest
}: StepTrackProps) {
  const text = useUiText(
    {
      ja: { done: "完了", failed: "失敗", cancelled: "キャンセル済み" },
      zh: { done: "已完成", failed: "失败", cancelled: "已取消" },
      "zh-Hant": { done: "已完成", failed: "失敗", cancelled: "已取消" },
      ko: { done: "완료", failed: "실패", cancelled: "취소됨" },
      fr: { done: "Terminé", failed: "Échec", cancelled: "Annulée" },
      en: { done: "Done", failed: "Failed", cancelled: "Canceled" },
    },
    { done: doneText, failed: failedText, cancelled: cancelledText },
  );
  const at = steps.findIndex(({ id }) => id === current);
  const furthest = Math.max(
    at,
    steps.findIndex(({ id }) => id === reached),
  );
  const stateOf = (index: number) => {
    if (index === at) return "current";
    if (index < furthest) return "done";
    return index === furthest ? "reached" : "ahead";
  };
  return (
    <ol
      aria-label={label}
      {...rest}
      className={classes("ui-step-track", className)}
      data-cancelled={cancelled || undefined}
    >
      {steps.map((step, index) => {
        const state = stateOf(index);
        const isCurrent = state === "current";
        const spoken = step.failed ? text.failed : text.done;
        const words = (
          <>
            <span className={classes("ui-step-track__title", pieces?.title)}>
              {step.label}
              {(state === "done" || step.failed) && (
                <span className="ui-spoken"> {spoken}</span>
              )}
            </span>{" "}
            {isCurrent && cancelled ? (
              <Badge>{text.cancelled}</Badge>
            ) : (
              step.note !== undefined && (
                <span
                  className={classes(
                    "ui-step-track__note ui-tabular",
                    pieces?.note,
                  )}
                >
                  {step.note}
                </span>
              )
            )}
          </>
        );
        const isPressed =
          onCurrentChange !== undefined && !cancelled && index <= furthest;
        const here = isCurrent && !cancelled ? "step" : undefined;
        return (
          <li
            key={step.id}
            data-state={state}
            data-failed={step.failed || undefined}
            data-passed={index < furthest || undefined}
            aria-current={isPressed ? undefined : here}
          >
            <span
              className={classes("ui-step-track__mark", pieces?.mark)}
              aria-hidden
            >
              {step.failed && <StateSign tone="danger" />}
            </span>
            {isPressed ? (
              <button
                type="button"
                aria-current={here}
                className={`ui-step-track__button ui-hover-fade ${pressClass}`}
                onClick={() => {
                  if (!isCurrent) onCurrentChange(step.id);
                }}
              >
                {words}
              </button>
            ) : (
              words
            )}
          </li>
        );
      })}
    </ol>
  );
}
