var e={texts:{period:`日期範圍`,periodNote:`選定開始與結束日期後才會觸發onChange。`,booked:`房價與已預訂日期`,bookedNote:`設定 unit="nights" 時，住宿結束日可落在 unavailable 的日期，並透過 dayNote 顯示價格。`,weekday:`$3,200`,weekend:`$4,200`,limits:`最早與最晚日期`,basic:`基本用法`,basicNote:`月份名稱、每週起始日與休假日會自動跟隨頁面的語系設定。`,limitsNote:`可將可選範圍限制在特定區間內，例如未來兩週。`,noClear:`隱藏清除按鈕`,locales:`指定語系`,localesNote:`僅在日曆需要與頁面其他部分使用不同語言或地區格式時，才需額外傳入 locale。`,locale:`語言與地區`,date:`日期`},code:{basic:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, today } from "./ui/calendar-days";

export function Basic() {
  const [date, setDate] = useState(() => isoOf(today()));
  return <Calendar value={date} onValueChange={setDate} />;
}`,period:`import { useState } from "react";
import { Calendar } from "./ui/calendar";

export function Period() {
  const [period, setPeriod] = useState({
    from: "2026-12-07",
    to: "2026-12-18",
  });
  return <Calendar mode="range" value={period} onValueChange={setPeriod} />;
}`,booking:`import { useState } from "react";
import { Calendar } from "./ui/calendar";

export function Booking() {
  const [stay, setStay] = useState({ from: "2027-02-10", to: "2027-02-13" });
  const booked = ["2027-02-16", "2027-02-17", "2027-02-18", "2027-03-05"];
  const priceOf = (day: string) => {
    if (booked.includes(day)) return undefined;
    const weekday = new Date(\`\${day}T12:00\`).getDay();
    return weekday === 5 || weekday === 6 ? "$4,200" : "$3,200";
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
}`,limits:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf, today } from "./ui/calendar-days";

export function Limits() {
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
}`,"without-clear":`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, today } from "./ui/calendar-days";

export function WithoutClear() {
  const [date, setDate] = useState(() => isoOf(today()));
  return <Calendar value={date} onValueChange={setDate} clearable={false} />;
}`,"other-locales":`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, parseIso, today } from "./ui/calendar-days";
import { DatePicker } from "./ui/date-picker";
import { DateLabel } from "./ui/date-label";
import { Field, FieldLabel } from "./ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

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

export function OtherLocales() {
  const [locale, setLocale] = useState("fr");
  const [date, setDate] = useState(() => isoOf(today()));
  const day = parseIso(date) ?? today();
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-8)" }}
    >
      <Field style={{ width: 240 }}>
        <FieldLabel>語言與地區</FieldLabel>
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
            label="日期"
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
}`}};export{e as default};