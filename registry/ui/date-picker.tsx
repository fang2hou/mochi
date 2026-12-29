"use client";

import { Calendar as CalendarGlyph } from "lucide-react";
import { useRef } from "react";
import {
  type CalendarOptions,
  CalendarSheet,
  type DayChoice,
  type RangeChoice,
  sentDays,
  useDays,
} from "./calendar";
import { parseIso } from "./calendar-days";
import { type ByLanguage, textIn } from "./locale";
import { PickerField, type PickerFieldOwnProps } from "./picker-field";
import { formatDate, formatDateRange } from "./time-format";
import { useUiLocale, useUiText } from "./ui-text";

const calendarName: ByLanguage<(label: string) => string> = {
  ja: (label) => `${label}のカレンダー`,
  zh: (label) => `${label}日历`,
  "zh-Hant": (label) => `${label}日曆`,
  ko: (label) => `${label} 달력`,
  fr: (label) => `Calendrier pour ${label}`,
  en: (label) => `${label} calendar`,
};

interface DatePickerOwnProps extends CalendarOptions, PickerFieldOwnProps {}

export type DatePickerProps = DatePickerOwnProps & (DayChoice | RangeChoice);

const timeOf = (iso: string) => {
  const day = parseIso(iso);
  return day && new Date(day.year, day.month, day.day).getTime();
};

// A form is sent the day as "2026-12-07", a range as "2026-12-07/2026-12-09".
export function DatePicker({
  label,
  mode,
  unit,
  value,
  defaultValue,
  onValueChange,
  onChange,
  min,
  max,
  unavailable,
  dayNote,
  clearable,
  weekStart,
  locale: givenLocale,
  placeholder,
  ref,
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
  const [days, change, hold] = useDays(
    { mode, value, defaultValue, onValueChange, onChange } as DayChoice,
    ref,
  );
  const day = useRef<HTMLButtonElement>(null);
  const isRange = mode === "range";
  const from = timeOf(days.from);
  const to = isRange ? timeOf(days.to) : undefined;
  const written =
    from === undefined
      ? (placeholder ?? (isRange ? text.period : text.placeholder))
      : to === undefined
        ? formatDate(from, locale, { year: true })
        : formatDateRange(from, to, locale);
  return (
    <PickerField
      lang={givenLocale}
      {...rest}
      ref={hold}
      label={label}
      icon={CalendarGlyph}
      written={written}
      sent={from === undefined ? "" : sentDays(days, isRange)}
      popupLabel={textIn(calendarName, locale)(label)}
      initialFocus={day}
    >
      {(close) => (
        <CalendarSheet
          isRange={isRange}
          unit={unit}
          days={days}
          onDays={(next) => {
            change(next);
            close();
          }}
          min={min}
          max={max}
          unavailable={unavailable}
          dayNote={dayNote}
          clearable={clearable}
          weekStart={weekStart}
          locale={givenLocale}
          dayRef={day}
        />
      )}
    </PickerField>
  );
}
