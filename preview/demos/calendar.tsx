import { useState } from "react";
import { Calendar } from "../../registry/ui/calendar";
import { dayOf, isoOf, parseIso, today } from "../../registry/ui/calendar-days";
import { DatePicker } from "../../registry/ui/date-picker";
import { DateLabel } from "../../registry/ui/date-label";
import { Field, FieldLabel } from "../../registry/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../registry/ui/select";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "カレンダー", zh: "日历", en: "Calendar" },
  group: "time",
  order: 3,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote:
      "月や曜日の表記、週の開始曜日、休日の色はページのロケールに従います。",
    range: "選択できる期間",
    rangeNote: "min と max で選択できる期間を指定します。",
    noClear: "クリアボタンなし",
    locales: "ロケールの指定",
    localesNote: "ページと違うロケールで表示するときだけ locale を指定します。",
    locale: "ロケール",
    date: "日付",
  },
  zh: {
    basic: "基本用法",
    basicNote:
      "月份、星期、每周起始日和休息日自动跟随页面语言，按方向键可跨月移动。",
    range: "可选范围",
    rangeNote: "只能选今天起两周内的日期。",
    noClear: "隐藏清除按钮",
    locales: "指定语言与地区",
    localesNote: "默认跟随页面语言，单独展示其他语言时再传 locale。",
    locale: "语言与地区",
    date: "日期",
  },
  en: {
    basic: "Basic",
    basicNote:
      "Month names, the first day of the week, and weekends follow the page locale automatically.",
    range: "Min and max dates",
    rangeNote:
      "You can restrict selection to a date window, such as the next two weeks.",
    noClear: "Without clear button",
    locales: "Custom locale",
    localesNote:
      "Pass locale only when the calendar needs a different language or region than the rest of the page.",
    locale: "Language and region",
    date: "Date",
  },
});

function Basic() {
  const [date, setDate] = useState(() => isoOf(today()));
  return <Calendar value={date} onChange={setDate} />;
}

function Range() {
  const [date, setDate] = useState("");
  const inTwoWeeks = new Date();
  inTwoWeeks.setDate(inTwoWeeks.getDate() + 14);
  return (
    <Calendar
      value={date}
      onChange={setDate}
      min={isoOf(today())}
      max={isoOf(dayOf(inTwoWeeks))}
    />
  );
}

function WithoutClear() {
  const [date, setDate] = useState(() => isoOf(today()));
  return <Calendar value={date} onChange={setDate} clearable={false} />;
}

const locales = [
  { value: "en-GB", label: "English (United Kingdom)" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
  { value: "es", label: "Español" },
  { value: "pt-BR", label: "Português (Brasil)" },
  { value: "vi", label: "Tiếng Việt" },
  { value: "th", label: "ไทย" },
  { value: "ko", label: "한국어" },
  { value: "zh-TW", label: "繁體中文" },
  { value: "ar", label: "العربية" },
  { value: "ar-EG", label: "العربية (مصر)" },
];

function OtherLocales() {
  const t = useTexts(texts);
  const [locale, setLocale] = useState("fr");
  const [date, setDate] = useState(() => isoOf(today()));
  const day = parseIso(date) ?? today();
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-8)" }}
    >
      <Field style={{ width: 240 }}>
        <FieldLabel>{t.locale}</FieldLabel>
        <Select
          items={locales}
          value={locale}
          onValueChange={(next) => {
            if (next !== null) setLocale(next);
          }}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {locales.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <div
        dir={locale.startsWith("ar") ? "rtl" : "ltr"}
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "var(--space-8)",
        }}
      >
        <Calendar locale={locale} value={date} onChange={setDate} />
        <div
          style={{
            display: "grid",
            alignContent: "start",
            gap: "var(--space-5)",
            width: 220,
          }}
        >
          <DatePicker
            label={t.date}
            locale={locale}
            value={date}
            onChange={setDate}
          />
          <DateLabel
            locale={locale}
            at={new Date(day.year, day.month, day.day).getTime()}
            year
          />
        </div>
      </div>
    </div>
  );
}

export default function CalendarDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.range} note={t.rangeNote} of={Range} />
      <Example title={t.noClear} of={WithoutClear} />
      <Example title={t.locales} note={t.localesNote} of={OtherLocales} />
    </Examples>
  );
}
