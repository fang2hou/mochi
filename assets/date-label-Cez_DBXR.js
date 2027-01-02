var e={texts:{basic:`Exemple de base`,sizes:`Tailles`,withYear:`Avec l’année`,langs:`Langues et tailles`,langsNote:``,weekday:`Jours alignés`,weekdayNote:`Chaque badge de jour a la même largeur pour aligner une colonne de dates.`,scene:`Liste de réunions`,sceneNote:``,first:`Lancement du chantier V2`,second:`Point mensuel`,third:`Point recrutement T2`,fourth:`Bilan de fin d’année`},code:{basic:`import { DateLabel } from "./ui/date-label";

export function Basic() {
  const at = new Date(2026, 11, 7).getTime();
  return <DateLabel at={at} />;
}`,sizes:`import { DateLabel } from "./ui/date-label";

export function Sizes() {
  const at = new Date(2026, 11, 7).getTime();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <DateLabel at={at} size="regular" />
      <DateLabel at={at} size="small" />
    </div>
  );
}`,"with-year":`import { DateLabel } from "./ui/date-label";

export function WithYear() {
  const at = new Date(2026, 11, 7).getTime();
  return <DateLabel at={at} year />;
}`,languages:`import { DateLabel } from "./ui/date-label";
import { UiTextProvider } from "./ui/ui-text";

export function Languages() {
  const at = new Date(2026, 11, 7).getTime();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja">
          <DateLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh">
          <DateLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko">
          <DateLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en">
          <DateLabel at={at} />
        </span>
      </UiTextProvider>
    </div>
  );
}`,weekdays:`import { WeekdayBadge } from "./ui/date-label";
import { UiTextProvider } from "./ui/ui-text";

export function Weekdays() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
    </div>
  );
}`,meetings:`import { DateLabel } from "./ui/date-label";
import { formatClock } from "./ui/time-format";

function Meeting({
  title,
  start,
  end,
}: {
  readonly title: string;
  readonly start: number;
  readonly end: number;
}) {
  return (
    <li
      style={{
        display: "grid",
        gridTemplateColumns: "108px 108px minmax(0, 1fr)",
        alignItems: "center",
        minHeight: 45,
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <DateLabel at={start} />
      <span
        className="ui-tabular"
        style={{ color: "var(--color-text-2)", fontSize: "var(--text-note)" }}
      >
        {formatClock(start)}〜{formatClock(end)}
      </span>
      <strong>{title}</strong>
    </li>
  );
}

export function Meetings() {
  return (
    <ul style={{ width: 520, margin: 0, padding: 0, listStyle: "none" }}>
      <Meeting
        title="Lancement du chantier V2"
        start={new Date(2026, 11, 7, 10).getTime()}
        end={new Date(2026, 11, 7, 11).getTime()}
      />
      <Meeting
        title="Point mensuel"
        start={new Date(2026, 11, 9, 13, 30).getTime()}
        end={new Date(2026, 11, 9, 14, 15).getTime()}
      />
      <Meeting
        title="Point recrutement T2"
        start={new Date(2026, 11, 11, 9, 5).getTime()}
        end={new Date(2026, 11, 11, 10).getTime()}
      />
      <Meeting
        title="Bilan de fin d’année"
        start={new Date(2026, 11, 28, 16).getTime()}
        end={new Date(2026, 11, 28, 16, 30).getTime()}
      />
    </ul>
  );
}`}};export{e as default};