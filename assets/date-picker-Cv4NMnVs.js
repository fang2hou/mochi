var e={texts:{period:`Plage de dates`,periodNote:`Avec mode="range", un seul champ réunit la date de début et la date de fin.`,reporting:`Période du rapport`,openEnd:`Date de fin ouverte`,basic:`Exemple de base`,empty:`Vide`,kept:`Sans bouton effacer`,bounds:`Dates min et max`,keptNote:`Passez clearable={false} pour masquer le bouton « Effacer ».`,boundsNote:`Les dates hors de la période du 7 au 25 décembre sont désactivées.`,langs:`Langues`,langsNote:`Le format de date, les jours et les boutons s’adaptent à la langue de la page.`,disabled:`Désactivé`,due:`Échéance`,sceneNote:`Associez deux sélecteurs pour empêcher une date de fin antérieure à la date de début.`,start:`Date de début`,end:`Date de fin`,open:`Non définie`},code:{basic:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Basic() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="Échéance"
      value={date}
      onValueChange={setDate}
      style={{ width: 200 }}
    />
  );
}`,empty:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Empty() {
  const [date, setDate] = useState("");
  return (
    <DatePicker
      label="Échéance"
      value={date}
      onValueChange={setDate}
      style={{ width: 200 }}
    />
  );
}`,reporting:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Reporting() {
  const [period, setPeriod] = useState({
    from: "2026-12-07",
    to: "2026-12-18",
  });
  return (
    <DatePicker
      mode="range"
      label="Période du rapport"
      value={period}
      onValueChange={setPeriod}
      max="2026-12-31"
      style={{ width: 260 }}
    />
  );
}`,kept:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Kept() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="Échéance"
      value={date}
      onValueChange={setDate}
      clearable={false}
      style={{ width: 200 }}
    />
  );
}`,bounds:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Bounds() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="Échéance"
      value={date}
      onValueChange={setDate}
      min="2026-12-07"
      max="2026-12-25"
      style={{ width: 200 }}
    />
  );
}`,disabled:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Disabled() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="Échéance"
      value={date}
      onValueChange={setDate}
      disabled
      style={{ width: 200 }}
    />
  );
}`,languages:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";
import { UiTextProvider } from "./ui/ui-text";

const row = {
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--space-6)",
} as const;

const field = { width: 200 };

export function Languages() {
  const [date, setDate] = useState("2026-12-17");
  const [empty, setEmpty] = useState("");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <UiTextProvider language="ja">
        <div lang="ja" style={row}>
          <DatePicker
            label="期限"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="期限"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <div lang="zh" style={row}>
          <DatePicker
            label="截止日期"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="截止日期"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <div lang="ko" style={row}>
          <DatePicker
            label="마감일"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="마감일"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="en">
        <div lang="en" style={row}>
          <DatePicker
            label="Due date"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="Due date"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
    </div>
  );
}`,period:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-3)",
  width: 188,
} as const;

export function Period() {
  const [start, setStart] = useState("2026-12-07");
  const [end, setEnd] = useState("2026-12-25");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-6)" }}>
      <div style={column}>
        <span className="ui-label">Date de début</span>
        <DatePicker
          label="Date de début"
          value={start}
          clearable={false}
          onValueChange={(next) => {
            setStart(next);
            if (end !== "" && next > end) setEnd(next);
          }}
        />
      </div>
      <div style={column}>
        <span className="ui-label">Date de fin</span>
        <DatePicker
          label="Date de fin"
          value={end}
          onValueChange={setEnd}
          min={start}
          placeholder="Non définie"
        />
      </div>
    </div>
  );
}`}};export{e as default};