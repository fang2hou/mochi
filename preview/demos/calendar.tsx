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
};

export const texts = defineTexts({
  ja: {
    period: "期間の選択",
    periodNote: "開始日と終了日の両方を選ぶとonChangeが呼ばれます。",
    booked: "料金と予約済みの日",
    bookedNote:
      'unit="nights" を指定すると宿泊の終了日に unavailable の日付を選べるようになり、dayNote で料金を表示できます。',
    weekday: "¥8,500",
    weekend: "¥9,800",
    limits: "選択可能な範囲",
    basic: "基本",
    basicNote:
      "月や曜日の表記、週の開始曜日、休日の色はページのロケールに従います。",
    limitsNote: "min と max で選択できる期間を指定します。",
    noClear: "クリアボタンなし",
    locales: "ロケールの指定",
    localesNote: "ページと違うロケールで表示するときだけ locale を指定します。",
    locale: "ロケール",
    date: "日付",
  },
  zh: {
    period: "日期范围",
    periodNote: "选定开始和结束日期后才会触发onChange。",
    booked: "房价与已订日期",
    bookedNote:
      '设置 unit="nights" 后，退房日可以落在 unavailable 的日期上，并通过 dayNote 显示价格。',
    weekday: "¥480",
    weekend: "¥680",
    limits: "最早与最晚日期",
    basic: "基本用法",
    basicNote:
      "月份、星期、每周起始日和休息日自动跟随页面语言，按方向键可跨月移动。",
    limitsNote: "只能选今天起两周内的日期。",
    noClear: "隐藏清除按钮",
    locales: "指定语言与地区",
    localesNote: "默认跟随页面语言，单独展示其他语言时再传 locale。",
    locale: "语言与地区",
    date: "日期",
  },
  en: {
    period: "Date range",
    periodNote: "onChange runs once both days are chosen.",
    booked: "Prices and booked days",
    bookedNote:
      'With unit="nights", a stay can end on an unavailable date, and dayNote displays the price.',
    weekday: "$129",
    weekend: "$168",
    limits: "Min and max dates",
    basic: "Basic",
    basicNote:
      "Month names, the first day of the week, and weekends follow the page locale automatically.",
    limitsNote:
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
  return <Calendar value={date} onValueChange={setDate} />;
}

function Period() {
  const [period, setPeriod] = useState({
    from: "2026-12-07",
    to: "2026-12-18",
  });
  return <Calendar mode="range" value={period} onValueChange={setPeriod} />;
}

function Booking() {
  const t = useTexts(texts);
  const [stay, setStay] = useState({ from: "2027-02-10", to: "2027-02-13" });
  const booked = ["2027-02-16", "2027-02-17", "2027-02-18", "2027-03-05"];
  const priceOf = (day: string) => {
    if (booked.includes(day)) return undefined;
    const weekday = new Date(`${day}T12:00`).getDay();
    return weekday === 5 || weekday === 6 ? t.weekend : t.weekday;
  };
  return (
    <Calendar
      mode="range"
      unit="nights"
      value={stay}
      onValueChange={setStay}
      min="2027-02-04"
      unavailable={(day) => booked.includes(day)}
      dayNote={(day) => (day < "2027-02-04" ? undefined : priceOf(day))}
    />
  );
}

function Limits() {
  const [date, setDate] = useState("");
  const inTwoWeeks = new Date();
  inTwoWeeks.setDate(inTwoWeeks.getDate() + 14);
  return (
    <Calendar
      value={date}
      onValueChange={setDate}
      min={isoOf(today())}
      max={isoOf(dayOf(inTwoWeeks))}
    />
  );
}

function WithoutClear() {
  const [date, setDate] = useState(() => isoOf(today()));
  return <Calendar value={date} onValueChange={setDate} clearable={false} />;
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
        <Calendar locale={locale} value={date} onValueChange={setDate} />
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
            onValueChange={setDate}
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
      <Example title={t.period} note={t.periodNote} of={Period} />
      <Example title={t.booked} note={t.bookedNote} of={Booking} />
      <Example title={t.limits} note={t.limitsNote} of={Limits} />
      <Example title={t.noClear} of={WithoutClear} />
      <Example title={t.locales} note={t.localesNote} of={OtherLocales} />
    </Examples>
  );
}
