"use client";

import type { ComponentProps } from "react";
import { isoOf } from "./calendar-days";
import { classes } from "./part";
import { formatDate, weekdayLetters, weekdayName } from "./time-format";
import { momentOf } from "./time-zone";
import { useUiLocale } from "./ui-text";
import { useTimeZone } from "./use-time-zone";
import "./date-label.css";

export interface DateLabelProps extends Omit<
  ComponentProps<"time">,
  "children" | "dateTime"
> {
  /** The timestamp to format, in milliseconds since the Unix epoch. */
  readonly at: number;
  /** `small` fits inline in a row or line of text; `regular` is for standalone display. */
  readonly size?: "regular" | "small";
  /** Includes the year in the formatted date. */
  readonly year?: boolean;
  /** The time zone, such as `Asia/Tokyo`. Defaults to the reader's own, which is unknown during server rendering. */
  readonly timeZone?: string;
  /** The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale. */
  readonly locale?: string;
}

export function DateLabel({
  at,
  size = "regular",
  year = false,
  timeZone: givenZone,
  locale: givenLocale,
  className,
  ...rest
}: DateLabelProps) {
  const locale = useUiLocale(givenLocale);
  const { timeZone, waits } = useTimeZone(givenZone);
  const moment = momentOf(at, timeZone);
  return (
    <time
      lang={givenLocale}
      {...rest}
      dateTime={isoOf(moment)}
      className={classes("ui-date-label ui-local-time", className)}
      data-waits={waits}
    >
      <span className="ui-date-label__date ui-tabular">
        {formatDate(at, locale, { year, timeZone })}
      </span>
      <WeekdayBadge weekday={moment.weekday} size={size} locale={givenLocale} />
    </time>
  );
}

export interface WeekdayBadgeProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  /** The day of the week from 0 for Sunday, matching `Date.getDay()`. */
  readonly weekday: number;
  /** `small` fits inline in a row or line of text; `regular` is for standalone display. */
  readonly size?: "regular" | "small";
  /** The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale. */
  readonly locale?: string;
}

export function WeekdayBadge({
  weekday,
  size = "regular",
  locale: givenLocale,
  className,
  ...rest
}: WeekdayBadgeProps) {
  const locale = useUiLocale(givenLocale);
  return (
    <span
      lang={givenLocale}
      {...rest}
      className={classes(
        "ui-weekday-badge",
        `ui-weekday-badge--${size}`,
        className,
      )}
      data-letters={weekdayLetters(locale)}
    >
      {weekdayName(weekday, locale)}
    </span>
  );
}
