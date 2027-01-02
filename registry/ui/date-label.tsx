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
  /** The moment to write, in milliseconds since 1970. */
  readonly at: number;
  /** `small` stands in a row or a line of text, `regular` by itself. */
  readonly size?: "regular" | "small";
  /** Writes the year as well. */
  readonly year?: boolean;
  /** The time zone, such as `Asia/Tokyo`. Without it that of the reader holds, which a server does not know. */
  readonly timeZone?: string;
  /** The language to write in, as a tag such as `en-GB`. Without it that of the page holds. */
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
  /** The day of the week, from 0 for Sunday, as in `Date.getDay()`. */
  readonly weekday: number;
  /** `small` stands in a row or a line of text, `regular` by itself. */
  readonly size?: "regular" | "small";
  /** The language to write in, as a tag such as `en-GB`. Without it that of the page holds. */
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
