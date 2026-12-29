"use client";

import { Clock } from "lucide-react";
import { useRef } from "react";
import { Button } from "./button";
import { type ByLanguage, textIn } from "./locale";
import { PickerField, type PickerFieldOwnProps } from "./picker-field";
import { TimeColumn } from "./time-column";
import { formatClock, formatSpokenClock } from "./time-format";
import { clockOf, daySlots, minutesOf, slotMinutes } from "./time-slots";
import { useUiLocale, useUiText } from "./ui-text";
import { useFormValue } from "./use-form-value";
import "./time-picker.css";

const timesName: ByLanguage<(label: string) => string> = {
  ja: (label) => `${label}の時刻一覧`,
  zh: (label) => `${label}时间列表`,
  "zh-Hant": (label) => `${label}時間清單`,
  ko: (label) => `${label} 시간 목록`,
  fr: (label) => `Horaires pour ${label}`,
  en: (label) => `${label} times`,
};

export interface TimePickerProps extends PickerFieldOwnProps {
  // Times are written "09:30", from "00:00" to "23:59"; an empty string is no time. A form is sent the same.
  readonly value?: string | undefined;
  readonly defaultValue?: string;
  readonly onValueChange?: (value: string) => void;
  // The minutes from one time to the next.
  readonly step?: number;
  readonly min?: string;
  readonly max?: string;
  // A time that is taken: it stays in view and cannot be chosen.
  readonly unavailable?: (time: string) => boolean;
  readonly clearable?: boolean;
  readonly clearLabel?: string;
  // For a part in another language than the page; without it the language of the page holds.
  readonly locale?: string;
}

// Where the list opens while nothing is chosen.
const morning = 9 * 60;

// Any day whose clock is not put forward or back, for a time that belongs to none.
const onAnyDay = (minutes: number) =>
  new Date(2026, 0, 7, 0, minutes).getTime();

const nearest = (slots: readonly number[], to: number) =>
  slots.reduce(
    (best, each) => (Math.abs(each - to) < Math.abs(best - to) ? each : best),
    slots[0] ?? to,
  );

// One time of the day.
export function TimePicker({
  label,
  placeholder,
  value,
  defaultValue = "",
  onValueChange,
  step = slotMinutes,
  min,
  max,
  unavailable,
  clearable = true,
  clearLabel,
  locale: givenLocale,
  ref,
  ...rest
}: TimePickerProps) {
  const locale = useUiLocale(givenLocale);
  const text = useUiText(
    {
      ja: { placeholder: "時刻を選択", clear: "クリア" },
      zh: { placeholder: "选择时间", clear: "清除" },
      "zh-Hant": { placeholder: "選擇時間", clear: "清除" },
      ko: { placeholder: "시간 선택", clear: "지우기" },
      fr: { placeholder: "Choisir une heure", clear: "Effacer" },
      en: { placeholder: "Select a time", clear: "Clear" },
    },
    { placeholder, clear: clearLabel },
    locale,
  );
  const [time, change, hold] = useFormValue(
    { value, defaultValue, onValueChange },
    ref,
  );
  const slot = useRef<HTMLDivElement>(null);
  const chosen = minutesOf(time);
  const minutes = daySlots(step, min, max, time);
  const slots = minutes.map((each) => ({
    value: each,
    label: formatClock(onAnyDay(each), locale),
    spoken: formatSpokenClock(onAnyDay(each), locale),
    isTaken: unavailable?.(clockOf(each)) ?? false,
  }));
  return (
    <PickerField
      lang={givenLocale}
      {...rest}
      ref={hold}
      label={label}
      icon={Clock}
      written={
        chosen === undefined
          ? text.placeholder
          : formatClock(onAnyDay(chosen), locale)
      }
      sent={chosen === undefined ? "" : clockOf(chosen)}
      popupLabel={textIn(timesName, locale)(label)}
      popupClassName="ui-time-picker"
      initialFocus={slot}
    >
      {(close) => (
        <>
          <TimeColumn
            label={label}
            slotRef={slot}
            slots={slots}
            selected={chosen}
            anchor={chosen ?? nearest(minutes, morning)}
            onSelect={(next) => {
              change(clockOf(next));
              close();
            }}
          />
          {clearable && (
            <Button
              tone="plain"
              size="compact"
              className="ui-time-picker__clear"
              disabled={chosen === undefined}
              onClick={() => {
                change("");
                close();
              }}
            >
              {text.clear}
            </Button>
          )}
        </>
      )}
    </PickerField>
  );
}
