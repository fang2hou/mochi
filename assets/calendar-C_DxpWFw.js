var e={texts:{period:`Plage de dates`,periodNote:`onChange est appelé une fois les deux dates choisies.`,booked:`Tarifs et jours réservés`,bookedNote:`Avec unit="nights", un séjour peut se terminer sur un jour unavailable, et dayNote affiche le tarif.`,weekday:`115 €`,weekend:`150 €`,limits:`Dates minimale et maximale`,basic:`Exemple de base`,basicNote:`Les mois, le premier jour de la semaine et les week-ends suivent automatiquement la langue de la page.`,limitsNote:`Vous pouvez restreindre le choix à une plage précise, par exemple les deux prochaines semaines.`,noClear:`Sans bouton effacer`,locales:`Locale spécifique`,localesNote:`Ne passez locale que si le calendrier doit utiliser une autre langue ou région que le reste de la page.`,locale:`Langue et région`,date:`Date`},code:{basic:`import { useState } from "react";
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
    return weekday === 5 || weekday === 6 ? "150 €" : "115 €";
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
        <FieldLabel>Langue et région</FieldLabel>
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
            label="Date"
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