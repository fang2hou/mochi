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
  readonly at: number;
  readonly size?: "regular" | "small";
  readonly year?: boolean;
  // Such as "Asia/Tokyo"; without it the zone of the reader holds, which a server does not know.
  readonly timeZone?: string;
  // For a part in another language than the page; without it the language of the page holds.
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
  // 0 is Sunday, as in `Date.getDay()`.
  readonly weekday: number;
  readonly size?: "regular" | "small";
  // For a part in another language than the page; without it the language of the page holds.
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
