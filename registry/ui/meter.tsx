"use client";

import { Meter as BaseMeter } from "@base-ui/react/meter";
import { classes } from "./part";
import "./bar.css";
import "./meter.css";

export type MeterTone = "accent" | "success" | "warning" | "danger" | "ai";

export interface MeterProps extends Omit<BaseMeter.Root.Props, "className"> {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** The accessible name describing what is measured when no `MeterLabel` is used. */
  readonly label?: string;
  /** Semantic color: `success` when healthy, `warning` near capacity, `danger` over limit, or `ai` for agent usage. */
  readonly tone?: MeterTone;
}

export function Meter({
  label,
  tone = "accent",
  className,
  children,
  ...rest
}: MeterProps) {
  return (
    <BaseMeter.Root
      aria-label={label}
      {...rest}
      className={classes("ui-meter", `ui-meter--${tone}`, className)}
    >
      {children}
      <BaseMeter.Track className="ui-meter__track">
        <BaseMeter.Indicator className="ui-meter__fill" />
      </BaseMeter.Track>
    </BaseMeter.Root>
  );
}

export function MeterLabel({
  className,
  ...rest
}: Omit<BaseMeter.Label.Props, "className"> & {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
}) {
  return (
    <BaseMeter.Label
      {...rest}
      className={classes("ui-meter__label", className)}
    />
  );
}

export function MeterValue({
  className,
  ...rest
}: Omit<BaseMeter.Value.Props, "className"> & {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
}) {
  return (
    <BaseMeter.Value
      {...rest}
      className={classes("ui-meter__value", "ui-tabular", className)}
    />
  );
}
