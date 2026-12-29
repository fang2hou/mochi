"use client";

import { TimePicker, type TimePickerProps } from "./time-picker";
import {
  type ClockRange,
  endAfter,
  minutesOf,
  type TimeRange,
} from "./time-slots";
import { formatClock } from "./time-format";
import { epochOf, momentOf } from "./time-zone";
import { classes } from "./part";
import { useTimeZone } from "./use-time-zone";

type ClockPickerProps = Extract<TimePickerProps, { mode: "range" }>;

export interface TimeRangePickerProps extends Omit<
  ClockPickerProps,
  "mode" | "inline" | "label" | "value" | "defaultValue" | "onValueChange"
> {
  readonly value?: TimeRange | undefined;
  readonly defaultValue?: TimeRange;
  readonly onValueChange?: (value: TimeRange) => void;
  readonly unselected?: boolean;
  readonly range?: TimeRange;
  readonly onChange?: (value: TimeRange) => void;
  readonly timeZone?: string;
}

/** @deprecated Use `TimePicker` of `time-picker`, with `mode="range"` and `inline`. */
export function TimeRangePicker({
  range,
  value = range,
  defaultValue,
  onChange,
  onValueChange = onChange,
  unselected = false,
  timeZone: givenZone,
  className,
  ...rest
}: TimeRangePickerProps) {
  const { timeZone, waits } = useTimeZone(givenZone);
  const clocks = ({ start, end }: TimeRange): ClockRange => ({
    start: formatClock(start, "en", timeZone),
    end: formatClock(end, "en", timeZone),
  });
  const tell = (next: ClockRange) => {
    const start = minutesOf(next.start);
    const end = minutesOf(next.end);
    if (start === undefined || end === undefined) return;
    const day = momentOf(
      (value ?? defaultValue)?.start ?? Date.now(),
      timeZone,
    );
    onValueChange?.({
      start: epochOf(day, start, timeZone),
      end: epochOf(day, endAfter(start, end), timeZone),
    });
  };
  return (
    <TimePicker
      {...rest}
      key={String(waits)}
      mode="range"
      inline
      label=""
      className={classes("ui-local-time", className)}
      data-waits={waits}
      value={value && (unselected ? { start: "", end: "" } : clocks(value))}
      defaultValue={defaultValue && clocks(defaultValue)}
      onValueChange={tell}
    />
  );
}
