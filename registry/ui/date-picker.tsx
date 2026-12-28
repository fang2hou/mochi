"use client";

import { Calendar as CalendarGlyph } from "lucide-react";
import { type ComponentProps, useRef, useState } from "react";
import {
  Calendar,
  type CalendarOptions,
  type DayChoice,
  type RangeChoice,
} from "./calendar";
import { parseIso } from "./calendar-days";
import { Icon } from "./icon";
import { type ByLanguage, textIn } from "./locale";
import { classes } from "./part";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { formatDate, formatDateRange } from "./time-format";
import { useUiLocale, useUiText } from "./ui-text";
import "./date-picker.css";

const calendarName: ByLanguage<(label: string) => string> = {
  ja: (label) => `${label}のカレンダー`,
  zh: (label) => `${label}日历`,
  "zh-Hant": (label) => `${label}日曆`,
  ko: (label) => `${label} 달력`,
  fr: (label) => `Calendrier pour ${label}`,
  en: (label) => `${label} calendar`,
};

interface DatePickerOwnProps
  extends
    CalendarOptions,
    Omit<ComponentProps<"button">, "children" | "onChange" | "value"> {
  readonly label: string;
  readonly placeholder?: string;
}

export type DatePickerProps = DatePickerOwnProps & (DayChoice | RangeChoice);

const timeOf = (iso: string) => {
  const day = parseIso(iso);
  return day && new Date(day.year, day.month, day.day).getTime();
};

export function DatePicker({
  label,
  mode,
  unit,
  value,
  onChange,
  min,
  max,
  unavailable,
  dayNote,
  clearable,
  weekStart,
  locale: givenLocale,
  placeholder,
  className,
  ...rest
}: DatePickerProps) {
  const locale = useUiLocale(givenLocale);
  const text = useUiText(
    {
      ja: { placeholder: "日付を選択", period: "期間を選択" },
      zh: { placeholder: "选择日期", period: "选择日期范围" },
      "zh-Hant": { placeholder: "選擇日期", period: "選擇日期範圍" },
      ko: { placeholder: "날짜 선택", period: "기간 선택" },
      fr: { placeholder: "Choisir une date", period: "Choisir des dates" },
      en: { placeholder: "Select a date", period: "Select dates" },
    },
    undefined,
    locale,
  );
  const [open, setOpen] = useState(false);
  const [direction, setDirection] = useState<string>();
  const day = useRef<HTMLButtonElement>(null);
  const from = timeOf(mode === "range" ? value.from : value);
  const to = mode === "range" ? timeOf(value.to) : undefined;
  const shown =
    from === undefined
      ? (placeholder ?? (mode === "range" ? text.period : text.placeholder))
      : to === undefined
        ? formatDate(from, locale, { year: true })
        : formatDateRange(from, to, locale);
  const choice =
    mode === "range"
      ? {
          mode,
          unit,
          value,
          onChange: (next: typeof value) => {
            onChange(next);
            setOpen(false);
          },
        }
      : {
          value,
          onChange: (next: string) => {
            onChange(next);
            setOpen(false);
          },
        };

  return (
    <Popover
      open={open}
      onOpenChange={(next, { trigger }) => {
        setOpen(next);
        // The popup is drawn elsewhere on the page and would lose the direction around the field.
        if (next && trigger !== undefined)
          setDirection(getComputedStyle(trigger).direction);
      }}
    >
      <PopoverTrigger
        lang={givenLocale}
        aria-label={`${label} ${shown}`}
        {...rest}
        className={classes(
          "ui-date-trigger",
          "ui-lined ui-hover-fade ui-touch",
          className,
        )}
      >
        <span
          className="ui-date-trigger__value ui-tabular"
          data-placeholder={from === undefined || undefined}
        >
          {shown}
        </span>
        <Icon icon={CalendarGlyph} />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        initialFocus={day}
        dir={direction}
        aria-label={textIn(calendarName, locale)(label)}
      >
        <Calendar
          {...choice}
          min={min}
          max={max}
          unavailable={unavailable}
          dayNote={dayNote}
          clearable={clearable}
          weekStart={weekStart}
          locale={givenLocale}
          dayRef={day}
        />
      </PopoverContent>
    </Popover>
  );
}
