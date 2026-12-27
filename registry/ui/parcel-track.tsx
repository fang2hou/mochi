"use client";

import type { ComponentProps, ReactNode } from "react";
import { Badge } from "./badge";
import { classes } from "./part";
import { useUiText } from "./ui-text";
import "./parcel-track.css";

export interface ParcelStep {
  readonly id: string;
  // One or two words: "Packed".
  readonly label: string;
  // When it was, or when it is expected.
  readonly note?: ReactNode;
}

export interface ParcelTrackProps extends Omit<
  ComponentProps<"ol">,
  "children"
> {
  readonly label: string;
  // Four or five, the last of them the delivery.
  readonly steps: readonly ParcelStep[];
  // The step it is at.
  readonly current: string;
  readonly cancelled?: boolean;
  readonly doneText?: string;
  readonly cancelledText?: string;
}

// Where a parcel is: a quiet line with a stop for each step, filled as far as it has come.
export function ParcelTrack({
  label,
  steps,
  current,
  cancelled = false,
  doneText,
  cancelledText,
  className,
  ...rest
}: ParcelTrackProps) {
  const text = useUiText(
    {
      ja: { done: "完了", cancelled: "キャンセル済み" },
      zh: { done: "已完成", cancelled: "已取消" },
      "zh-Hant": { done: "已完成", cancelled: "已取消" },
      ko: { done: "완료", cancelled: "취소됨" },
      fr: { done: "Terminé", cancelled: "Annulée" },
      en: { done: "Done", cancelled: "Canceled" },
    },
    { done: doneText, cancelled: cancelledText },
  );
  const at = steps.findIndex(({ id }) => id === current);
  const stateOf = (index: number) => {
    if (index < at) return "done";
    return index === at ? "current" : "ahead";
  };
  return (
    <ol
      aria-label={label}
      {...rest}
      className={classes("ui-parcel-track", className)}
      data-cancelled={cancelled || undefined}
    >
      {steps.map((step, index) => {
        const state = stateOf(index);
        return (
          <li
            key={step.id}
            data-state={state}
            aria-current={
              state === "current" && !cancelled ? "step" : undefined
            }
          >
            <span className="ui-parcel-track__mark" aria-hidden />
            <span className="ui-parcel-track__label">
              {step.label}
              {state === "done" && (
                <span className="ui-spoken"> {text.done}</span>
              )}
            </span>{" "}
            {state === "current" && cancelled ? (
              <Badge>{text.cancelled}</Badge>
            ) : (
              step.note !== undefined && (
                <span className="ui-parcel-track__note ui-tabular">
                  {step.note}
                </span>
              )
            )}
          </li>
        );
      })}
    </ol>
  );
}
