"use client";

import { Progress as BaseProgress } from "@base-ui/react/progress";
import type { RefCallback } from "react";
import { classes } from "./part";
import "./rest-unseen";
import "./bar.css";
import "./progress.css";

export type ProgressTone = "success" | "accent" | "warning" | "danger" | "ai";

export interface ProgressProps extends Omit<
  BaseProgress.Root.Props,
  "className"
> {
  /** Adds classes to its outermost element. */
  readonly className?: string;
  /** What is going on, for a screen reader, where no `ProgressLabel` says it. */
  readonly label?: string;
  /**
   * The colour of the bar: `success` and `accent` for what goes well, `warning` and `danger` for what does not, `ai`
   * for an agent.
   */
  readonly tone?: ProgressTone;
  /**
   * Gets the filled part, to move it yourself by `translate`, as `useReadingBar` does. `value` is then only read out.
   */
  readonly fillRef?: RefCallback<HTMLElement> | undefined;
}

export function Progress({
  value,
  min = 0,
  max = 100,
  label,
  tone = "success",
  fillRef,
  className,
  children,
  ...rest
}: ProgressProps) {
  return (
    <BaseProgress.Root
      aria-label={label}
      {...rest}
      value={value}
      min={min}
      max={max}
      className={classes("ui-progress", `ui-progress--${tone}`, className)}
    >
      {children}
      <BaseProgress.Track className="ui-progress__track">
        <BaseProgress.Indicator
          ref={fillRef}
          data-guided={fillRef && ""}
          className="ui-progress__fill"
          style={
            value === null
              ? undefined
              : {
                  width: "100%",
                  translate: fillRef
                    ? "-100% 0"
                    : `${(shareOf(value, min, max) - 1) * 100}% 0`,
                }
          }
        />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}

function shareOf(value: number, min: number, max: number): number {
  return max <= min ? 0 : Math.min(1, Math.max(0, (value - min) / (max - min)));
}

export function ProgressLabel({
  className,
  ...rest
}: Omit<BaseProgress.Label.Props, "className"> & {
  /** Adds classes to its outermost element. */
  readonly className?: string;
}) {
  return (
    <BaseProgress.Label
      {...rest}
      className={classes("ui-progress__label", className)}
    />
  );
}

export function ProgressValue({
  className,
  ...rest
}: Omit<BaseProgress.Value.Props, "className"> & {
  /** Adds classes to its outermost element. */
  readonly className?: string;
}) {
  return (
    <BaseProgress.Value
      {...rest}
      className={classes("ui-progress__value", "ui-tabular", className)}
    />
  );
}
