"use client";

import { type ComponentProps, useMemo, useRef } from "react";
import { FormValue } from "./form-value";
import { hasOwnWords } from "./locale";
import { classes } from "./part";
import { TimeColumn } from "./time-column";
import { formatClock, formatDuration, formatSpokenClock } from "./time-format";
import {
  endSlots,
  startSlots,
  localTimeOf,
  type TimeRange,
  usualRange,
  withEnd,
  withStart,
} from "./time-slots";
import { useUiLocale, useUiText } from "./ui-text";
import { useFormValue } from "./use-form-value";
import { useTimeZone } from "./use-time-zone";
import "./time-range-picker.css";

export interface TimeRangePickerProps extends Omit<
  ComponentProps<"div">,
  "children" | "defaultValue" | "onChange"
> {
  // Without one nothing is chosen yet, and the columns open in the morning of today.
  readonly value?: TimeRange | undefined;
  readonly defaultValue?: TimeRange;
  readonly onValueChange?: (value: TimeRange) => void;
  // The value only says where the columns open; nothing is selected yet.
  readonly unselected?: boolean;
  // The name in a form, which is sent "2026-12-07T09:00/2026-12-07T10:00".
  readonly name?: string;
  readonly required?: boolean;
  readonly invalid?: boolean;
  readonly disabled?: boolean;
  /** @deprecated It is `value` now. */
  readonly range?: TimeRange;
  /** @deprecated It is `onValueChange` now. */
  readonly onChange?: (value: TimeRange) => void;
  readonly startLabel?: string;
  readonly endLabel?: string;
  // Such as "Asia/Tokyo"; without it the zone of the reader holds, which a server does not know.
  readonly timeZone?: string;
  // For a part in another language than the page; without it the language of the page holds.
  readonly locale?: string;
}

export function TimeRangePicker({
  range: formerValue,
  value = formerValue,
  defaultValue,
  onChange: formerChange,
  onValueChange = formerChange,
  unselected = false,
  name,
  required = false,
  invalid = false,
  disabled = false,
  startLabel,
  endLabel,
  timeZone: givenZone,
  locale: givenLocale,
  className,
  ref,
  ...rest
}: TimeRangePickerProps) {
  const [chosen, change, hold] = useFormValue(
    {
      value,
      defaultValue,
      // Only a reset to no choice says `undefined`, where the app began with it.
      onValueChange: onValueChange as
        ((value: TimeRange | undefined) => void) | undefined,
    },
    ref,
  );
  const { timeZone, waits } = useTimeZone(givenZone);
  const usual = useMemo(() => usualRange(timeZone), [timeZone]);
  const range = chosen ?? usual;
  const isChosen = chosen !== undefined && !unselected;
  const start = useRef<HTMLDivElement>(null);
  const locale = useUiLocale(givenLocale);
  const text = useUiText(
    {
      ja: {
        start: "開始",
        end: "終了",
        startTime: "開始時刻",
        endTime: "終了時刻",
        comma: "、",
      },
      zh: {
        start: "开始",
        end: "结束",
        startTime: "开始时间",
        endTime: "结束时间",
        comma: "，",
      },
      "zh-Hant": {
        start: "開始",
        end: "結束",
        startTime: "開始時間",
        endTime: "結束時間",
        comma: "，",
      },
      ko: {
        start: "시작",
        end: "종료",
        startTime: "시작 시간",
        endTime: "종료 시간",
        comma: ", ",
      },
      fr: {
        start: "Début",
        end: "Fin",
        startTime: "Heure de début",
        endTime: "Heure de fin",
        comma: ", ",
      },
      en: {
        start: "Start",
        end: "End",
        startTime: "Start time",
        endTime: "End time",
        comma: ", ",
      },
    },
    {
      start: startLabel,
      end: endLabel,
      startTime: startLabel,
      endTime: endLabel,
    },
    locale,
  );
  const starts = startSlots(range.start, timeZone).map((value) => ({
    value,
    label: formatClock(value, locale, timeZone),
    spoken: formatSpokenClock(value, locale, timeZone),
  }));
  const ends = endSlots(range, timeZone).map((value) => {
    const duration = formatDuration(value - range.start, locale);
    return {
      value,
      label: formatClock(value, locale, timeZone),
      detail: duration,
      spoken: `${formatSpokenClock(value, locale, timeZone)}${text.comma}${duration}`,
    };
  });
  return (
    <FormValue
      isGroup
      value={
        isChosen
          ? `${localTimeOf(range.start, timeZone)}/${localTimeOf(range.end, timeZone)}`
          : ""
      }
      name={name}
      required={required}
      disabled={disabled}
      focus={() => start.current?.focus()}
    >
      {(field) => {
        const states = {
          isInvalid: invalid || field["aria-invalid"] === true,
          isRequired: required,
          disabled: field.disabled,
        };
        return (
          <div
            role="group"
            lang={givenLocale}
            aria-labelledby={field["aria-labelledby"]}
            aria-describedby={field["aria-describedby"]}
            {...rest}
            ref={hold}
            className={classes(
              "ui-time-range ui-chrome ui-local-time",
              className,
            )}
            data-waits={waits}
            data-long-units={!hasOwnWords(locale) || undefined}
            data-disabled={field.disabled || undefined}
            onFocus={(event) => {
              rest.onFocus?.(event);
              field.onFocus(event);
            }}
            onBlur={(event) => {
              rest.onBlur?.(event);
              if (!event.currentTarget.contains(event.relatedTarget))
                field.onBlur(event);
            }}
          >
            <TimeColumn
              // Anew once the zone is known, so that it opens at the chosen time.
              key={`start ${waits}`}
              {...states}
              name={text.start}
              label={text.startTime}
              className="ui-time-column--start"
              slotRef={start}
              slots={starts}
              selected={isChosen ? range.start : undefined}
              anchor={range.start}
              onSelect={(next) => change(withStart(range, next))}
            />
            <TimeColumn
              key={`end ${waits}`}
              {...states}
              name={text.end}
              label={text.endTime}
              className="ui-time-column--end"
              slots={ends}
              selected={isChosen ? range.end : undefined}
              anchor={range.end}
              onSelect={(next) => {
                const moved = withEnd(range, next);
                if (moved !== undefined) change(moved);
              }}
            />
          </div>
        );
      }}
    </FormValue>
  );
}
