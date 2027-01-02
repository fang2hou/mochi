var e={texts:{exampleBooking:`Choisir un jour et un créneau`,exampleStates:`Complet, pris, annulé`,service:`Révision du vélo`,length:`45 min`,place:`Atelier du port`,who:`Mécanicien`,anyone:`Peu importe`,nora:`Claire Moreau`,samuel:`Lucas Diallo`,nextFree:e=>`dès ${e}`,day:`Jour`,morning:`Matin`,afternoon:`Après-midi`,taken:`Réservé`,fullTitle:e=>`Le ${e} est complet`,nextDay:e=>`Voir le ${e}`,book:`Réserver`,save:`Enregistrer`,keep:`Garder mon créneau`,chooseTime:`Choisir un horaire`,withWho:e=>`avec ${e}`,bring:`À apporter`,bringText:`Vélo et clé d’antivol`,addToCalendar:`Ajouter au calendrier`,change:`Changer l’horaire`,cancel:`Annuler`,cancelTitle:`Annuler votre rendez-vous ?`,cancelText:`Le créneau sera libéré pour une autre personne.`,cancelIt:`Annuler le rendez-vous`,cancelledTitle:`Votre rendez-vous est annulé`,chooseAgain:`Choisir un autre créneau`,state:`État`,stateFull:`Complet`,stateTaken:`Tout juste pris`,stateCancelled:`Annulé`,takenTitle:e=>`Le créneau de ${e} n’est plus libre`,takenText:`Quelqu’un vient tout juste de le réserver.`,takeOther:e=>`Prendre ${e}`,closedTitle:e=>`Nous devons annuler le ${e}`,closedText:`Claire Moreau est malade. Toutes nos excuses. Votre priorité sur la liste est conservée.`,currency:`EUR`,rate:1},code:{booking:`import { Bike, CalendarPlus, CalendarX } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { BookingCard } from "./ui/booking-card";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf } from "./ui/calendar-days";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { InlineMeta } from "./ui/metadata";
import { formatMoney } from "./ui/money-format";
import { Notice } from "./ui/notice";
import { Page } from "./ui/page";
import { RadioGroup, RadioTile } from "./ui/radio-group";
import { ScrollArea } from "./ui/scroll-area";
import { formatDate } from "./ui/time-format";
import { useUiLocale } from "./ui/ui-text";
import { useNarrow } from "./ui/use-narrow";

type Who = "nora" | "samuel";

interface Appointment {
  readonly day: string;
  readonly time: string;
  readonly who: Who;
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const heading = {
  margin: 0,
  color: "var(--color-text-strong)",
  fontSize: "var(--text-label)",
  lineHeight: "var(--leading-label)",
} as const;

const quiet = {
  color: "var(--color-text-2)",
  fontSize: "var(--text-note)",
  lineHeight: "var(--leading-note)",
} as const;

const buttons = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "var(--group-gap)",
} as const;

const firstDay = "2027-01-12";

const lastDay = "2027-02-27";

const mornings = ["09:00", "09:45", "10:30", "11:15"];

const afternoons = ["13:00", "13:45", "14:30", "15:15"];

const freeTimes: Record<Who, readonly (readonly string[])[]> = {
  nora: [
    ["09:45", "10:30", "14:30"],
    ["09:00", "11:15", "13:00", "13:45"],
    [],
    ["10:30", "13:45", "14:30", "15:15"],
    ["09:00", "09:45"],
  ],
  samuel: [
    [],
    ["09:45", "13:00", "15:15"],
    ["09:00", "10:30", "11:15", "14:30"],
    ["13:00", "13:45"],
    ["10:30", "11:15"],
  ],
};

const momentOf = (day: string, time = "12:00") => new Date(\`\${day}T\${time}\`);

const timesOf = (who: Who, day: string) =>
  freeTimes[who][momentOf(day).getDay() - 2] ?? [];

function personAt(who: Who | "anyone", day: string, time: string) {
  const people: readonly Who[] = who === "anyone" ? ["nora", "samuel"] : [who];
  return people.find((person) => timesOf(person, day).includes(time));
}

const isFull = (who: Who | "anyone", day: string) =>
  [...mornings, ...afternoons].every(
    (time) => personAt(who, day, time) === undefined,
  );

function nextFreeDay(who: Who | "anyone", day: string) {
  const date = momentOf(day);
  do date.setDate(date.getDate() + 1);
  while (isFull(who, isoOf(dayOf(date))));
  return isoOf(dayOf(date));
}

function useDates() {
  const locale = useUiLocale();
  const clock = new Intl.DateTimeFormat(locale, { timeStyle: "short" });
  const weekday = new Intl.DateTimeFormat(locale, { weekday: "short" });
  return {
    time: (day: string, time: string) => clock.format(momentOf(day, time)),
    end: (day: string, time: string) =>
      clock.format(momentOf(day, time).getTime() + 45 * 60_000),
    weekday: (day: string) => weekday.format(momentOf(day)),
    short: (day: string) => formatDate(momentOf(day).getTime(), locale),
    long: (day: string) =>
      formatDate(momentOf(day).getTime(), locale, {
        month: "long",
        weekday: true,
      }),
  };
}

function useNames() {
  return { nora: "Claire Moreau", samuel: "Lucas Diallo" };
}

interface TimesProps {
  readonly day: string;
  readonly who: Who | "anyone";
  readonly value: string;
  readonly onChange: (time: string) => void;
}

function Times({ day, who, value, onChange }: TimesProps) {
  const dates = useDates();
  const tile = (time: string) => (
    <RadioTile
      key={time}
      value={time}
      gone={personAt(who, day, time) === undefined}
      goneText="Réservé"
    >
      {dates.time(day, time)}
    </RadioTile>
  );
  const tiles = { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" };
  return (
    <div style={column}>
      <div style={{ display: "grid", gap: "var(--space-4)" }}>
        <h3 style={heading}>Matin</h3>
        <RadioGroup
          aria-label="Matin"
          value={value}
          onValueChange={onChange}
          style={tiles}
        >
          {mornings.map(tile)}
        </RadioGroup>
      </div>
      <div style={{ display: "grid", gap: "var(--space-4)" }}>
        <h3 style={heading}>Après-midi</h3>
        <RadioGroup
          aria-label="Après-midi"
          value={value}
          onValueChange={onChange}
          style={tiles}
        >
          {afternoons.map(tile)}
        </RadioGroup>
      </div>
    </div>
  );
}

interface FullDayProps {
  readonly day: string;
  readonly next: string;
  readonly onNext: () => void;
}

function FullDay({ day, next, onNext }: FullDayProps) {
  const dates = useDates();
  return (
    <EmptyState
      icon={CalendarX}
      title={\`Le \${dates.short(day)} est complet\`}
      actions={
        <Button tone="secondary" onClick={onNext}>
          {\`Voir le \${dates.short(next)}\`}
        </Button>
      }
    />
  );
}

interface AppointmentCardProps {
  readonly appointment: Appointment;
  readonly state?: "booked" | "cancelled";
}

function AppointmentCard({
  appointment,
  state = "booked",
}: AppointmentCardProps) {
  const dates = useDates();
  const names = useNames();
  const { day, time, who } = appointment;
  return (
    <BookingCard
      icon={Bike}
      title="Révision du vélo"
      note="Atelier du port"
      from={{ time: dates.time(day, time), place: dates.short(day) }}
      to={{ time: dates.end(day, time), place: "45 min" }}
      number="BK-2093"
      facts={[
        ["Mécanicien", names[who]],
        ["À apporter", "Vélo et clé d’antivol"],
      ]}
      state={state}
    />
  );
}

function saveToCalendar(name: string, { day, time }: Appointment) {
  const plain = (date: Date) =>
    date.toISOString().replaceAll(/[-:]|\\.\\d+/gu, "");
  const start = momentOf(day, time);
  const file = new Blob(
    [
      [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Appointment//EN",
        "BEGIN:VEVENT",
        \`UID:\${plain(start)}@example.com\`,
        \`DTSTAMP:\${plain(start)}\`,
        \`DTSTART:\${plain(start)}\`,
        "DURATION:PT45M",
        \`SUMMARY:\${name}\`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\\r\\n"),
    ],
    { type: "text/calendar" },
  );
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "appointment.ics";
  link.click();
  URL.revokeObjectURL(link.href);
}

interface ChoiceProps {
  // What is booked already, while it is being changed.
  readonly booked: Appointment | undefined;
  readonly onBook: (appointment: Appointment) => void;
  readonly onKeep: () => void;
}

function Choice({ booked, onBook, onKeep }: ChoiceProps) {
  const isPhone = useNarrow(600);
  const dates = useDates();
  const names = useNames();
  const { state, run } = useFeedback();
  const [who, setWho] = useState<Who | "anyone">(booked?.who ?? "anyone");
  const [day, setDay] = useState(booked?.day ?? firstDay);
  const [time, setTime] = useState(booked?.time ?? "");
  const person = time === "" ? undefined : personAt(who, day, time);
  const full = isFull(who, day);
  const next = nextFreeDay(who, day);
  return (
    <div style={column}>
      <Card>
        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          <h3 style={heading}>Mécanicien</h3>
          <RadioGroup<Who | "anyone">
            aria-label="Mécanicien"
            value={who}
            onValueChange={(chosen) => {
              setWho(chosen);
              if (personAt(chosen, day, time) === undefined) setTime("");
            }}
            style={
              isPhone ? { gridTemplateColumns: "minmax(0, 1fr)" } : undefined
            }
          >
            <RadioTile
              value="anyone"
              note={\`d\\xE8s \${dates.weekday(firstDay)}\`}
            >
              Peu importe
            </RadioTile>
            <RadioTile value="nora" note={\`d\\xE8s \${dates.weekday(firstDay)}\`}>
              Claire Moreau
            </RadioTile>
            <RadioTile
              value="samuel"
              note={\`d\\xE8s \${dates.weekday(nextFreeDay("samuel", firstDay))}\`}
            >
              Lucas Diallo
            </RadioTile>
          </RadioGroup>
        </div>
      </Card>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isPhone
            ? "minmax(0, 1fr)"
            : "repeat(2, minmax(0, 1fr))",
          gap: "var(--space-8)",
        }}
      >
        <Card>
          <Calendar
            aria-label="Jour"
            value={day}
            onValueChange={(chosen) => {
              setDay(chosen);
              setTime("");
            }}
            min={firstDay}
            max={lastDay}
            clearable={false}
            unavailable={(date) => isFull(who, date)}
            style={{ width: "100%", padding: 0 }}
          />
        </Card>
        <Card>
          <ContentTransition value={\`\${day} \${full}\`} style={{ flex: 1 }}>
            {full ? (
              <FullDay
                day={day}
                next={next}
                onNext={() => {
                  setDay(next);
                  setTime("");
                }}
              />
            ) : (
              <Times day={day} who={who} value={time} onChange={setTime} />
            )}
          </ContentTransition>
          <div style={{ display: "grid", gap: "var(--space-6)" }}>
            <div style={{ display: "grid" }}>
              <strong style={{ color: "var(--color-text-strong)" }}>
                {dates.long(day)}
              </strong>
              <span style={quiet}>
                {person === undefined ? (
                  "Choisir un horaire"
                ) : (
                  <InlineMeta
                    uniform
                    items={[dates.time(day, time), \`avec \${names[person]}\`]}
                  />
                )}
              </span>
            </div>
            <FeedbackButton
              tone="primary"
              feedback={state}
              disabled={person === undefined}
              onClick={() =>
                void run(async () => {
                  await new Promise((resolve) => {
                    window.setTimeout(resolve, 1200);
                  });
                  window.setTimeout(() => {
                    if (person !== undefined)
                      onBook({ day, time, who: person });
                  }, 700);
                })
              }
            >
              {booked === undefined ? "Réserver" : "Enregistrer"}
            </FeedbackButton>
            {booked !== undefined && (
              <Button tone="ghost" onClick={onKeep}>
                Garder mon créneau
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

export function Booking() {
  const locale = useUiLocale();
  const [appointment, setAppointment] = useState<Appointment>();
  const [view, setView] = useState<"choose" | "booked" | "cancelled">("choose");
  const [isAsking, setIsAsking] = useState(false);
  return (
    <div style={{ height: "100dvh" }}>
      <Page>
        <ScrollArea style={{ flex: 1 }}>
          <main
            style={{
              ...column,
              // The scroll bar has its own 16 px at the end.
              padding: "var(--space-12) 0 var(--space-12) var(--space-8)",
            }}
          >
            <div style={{ display: "grid", gap: "var(--space-3)" }}>
              <h2
                style={{
                  margin: 0,
                  color: "var(--color-text-strong)",
                  fontSize: "var(--text-page)",
                  lineHeight: "var(--leading-page)",
                }}
              >
                Révision du vélo
              </h2>
              <InlineMeta
                uniform
                items={[
                  "45 min",
                  formatMoney(35 * 1, {
                    currency: "EUR",
                    locale,
                    short: true,
                  }),
                  "Atelier du port",
                ]}
                style={{ flexWrap: "wrap" }}
              />
            </div>
            <ContentTransition value={view}>
              {view === "choose" || appointment === undefined ? (
                <Choice
                  booked={appointment}
                  onBook={(next) => {
                    setAppointment(next);
                    setView("booked");
                  }}
                  onKeep={() => setView("booked")}
                />
              ) : (
                <Card
                  style={{
                    width: "100%",
                    maxWidth: 520,
                    marginInline: "auto",
                  }}
                >
                  {view === "cancelled" && (
                    <Notice
                      tone="success"
                      title="Votre rendez-vous est annulé"
                    />
                  )}
                  <AppointmentCard appointment={appointment} state={view} />
                  {view === "cancelled" ? (
                    <div style={buttons}>
                      <Button
                        tone="primary"
                        onClick={() => {
                          setAppointment(undefined);
                          setView("choose");
                        }}
                      >
                        Choisir un autre créneau
                      </Button>
                    </div>
                  ) : (
                    <div style={buttons}>
                      <Button
                        tone="primary"
                        leading={<Icon icon={CalendarPlus} />}
                        onClick={() =>
                          saveToCalendar("Révision du vélo", appointment)
                        }
                      >
                        Ajouter au calendrier
                      </Button>
                      <Button tone="ghost" onClick={() => setView("choose")}>
                        Changer l’horaire
                      </Button>
                      <Button tone="ghost" onClick={() => setIsAsking(true)}>
                        Annuler
                      </Button>
                    </div>
                  )}
                </Card>
              )}
            </ContentTransition>
          </main>
        </ScrollArea>
      </Page>
      <ConfirmDialog
        open={isAsking}
        tone="danger"
        title="Annuler votre rendez-vous ?"
        body="Le créneau sera libéré pour une autre personne."
        confirmLabel="Annuler le rendez-vous"
        cancelLabel="Garder mon créneau"
        onCancel={() => setIsAsking(false)}
        onConfirm={() => {
          setIsAsking(false);
          setView("cancelled");
        }}
      />
    </div>
  );
}`,"what-can-happen":`import { Bike, CalendarX } from "lucide-react";
import { useState } from "react";
import { BookingCard } from "./ui/booking-card";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { Notice } from "./ui/notice";
import { RadioGroup, RadioTile } from "./ui/radio-group";
import { SegmentedControl } from "./ui/segmented-control";
import { formatDate } from "./ui/time-format";
import { useUiLocale } from "./ui/ui-text";

type Who = "nora" | "samuel";

interface Appointment {
  readonly day: string;
  readonly time: string;
  readonly who: Who;
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const heading = {
  margin: 0,
  color: "var(--color-text-strong)",
  fontSize: "var(--text-label)",
  lineHeight: "var(--leading-label)",
} as const;

const buttons = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "var(--group-gap)",
} as const;

const firstDay = "2027-01-12";

const mornings = ["09:00", "09:45", "10:30", "11:15"];

const afternoons = ["13:00", "13:45", "14:30", "15:15"];

const freeTimes: Record<Who, readonly (readonly string[])[]> = {
  nora: [
    ["09:45", "10:30", "14:30"],
    ["09:00", "11:15", "13:00", "13:45"],
    [],
    ["10:30", "13:45", "14:30", "15:15"],
    ["09:00", "09:45"],
  ],
  samuel: [
    [],
    ["09:45", "13:00", "15:15"],
    ["09:00", "10:30", "11:15", "14:30"],
    ["13:00", "13:45"],
    ["10:30", "11:15"],
  ],
};

const momentOf = (day: string, time = "12:00") => new Date(\`\${day}T\${time}\`);

const timesOf = (who: Who, day: string) =>
  freeTimes[who][momentOf(day).getDay() - 2] ?? [];

function personAt(who: Who | "anyone", day: string, time: string) {
  const people: readonly Who[] = who === "anyone" ? ["nora", "samuel"] : [who];
  return people.find((person) => timesOf(person, day).includes(time));
}

function useDates() {
  const locale = useUiLocale();
  const clock = new Intl.DateTimeFormat(locale, { timeStyle: "short" });
  const weekday = new Intl.DateTimeFormat(locale, { weekday: "short" });
  return {
    time: (day: string, time: string) => clock.format(momentOf(day, time)),
    end: (day: string, time: string) =>
      clock.format(momentOf(day, time).getTime() + 45 * 60_000),
    weekday: (day: string) => weekday.format(momentOf(day)),
    short: (day: string) => formatDate(momentOf(day).getTime(), locale),
    long: (day: string) =>
      formatDate(momentOf(day).getTime(), locale, {
        month: "long",
        weekday: true,
      }),
  };
}

function useNames() {
  return { nora: "Claire Moreau", samuel: "Lucas Diallo" };
}

interface TimesProps {
  readonly day: string;
  readonly who: Who | "anyone";
  readonly value: string;
  readonly onChange: (time: string) => void;
}

function Times({ day, who, value, onChange }: TimesProps) {
  const dates = useDates();
  const tile = (time: string) => (
    <RadioTile
      key={time}
      value={time}
      gone={personAt(who, day, time) === undefined}
      goneText="Réservé"
    >
      {dates.time(day, time)}
    </RadioTile>
  );
  const tiles = { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" };
  return (
    <div style={column}>
      <div style={{ display: "grid", gap: "var(--space-4)" }}>
        <h3 style={heading}>Matin</h3>
        <RadioGroup
          aria-label="Matin"
          value={value}
          onValueChange={onChange}
          style={tiles}
        >
          {mornings.map(tile)}
        </RadioGroup>
      </div>
      <div style={{ display: "grid", gap: "var(--space-4)" }}>
        <h3 style={heading}>Après-midi</h3>
        <RadioGroup
          aria-label="Après-midi"
          value={value}
          onValueChange={onChange}
          style={tiles}
        >
          {afternoons.map(tile)}
        </RadioGroup>
      </div>
    </div>
  );
}

interface FullDayProps {
  readonly day: string;
  readonly next: string;
  readonly onNext: () => void;
}

function FullDay({ day, next, onNext }: FullDayProps) {
  const dates = useDates();
  return (
    <EmptyState
      icon={CalendarX}
      title={\`Le \${dates.short(day)} est complet\`}
      actions={
        <Button tone="secondary" onClick={onNext}>
          {\`Voir le \${dates.short(next)}\`}
        </Button>
      }
    />
  );
}

interface AppointmentCardProps {
  readonly appointment: Appointment;
  readonly state?: "booked" | "cancelled";
}

function AppointmentCard({
  appointment,
  state = "booked",
}: AppointmentCardProps) {
  const dates = useDates();
  const names = useNames();
  const { day, time, who } = appointment;
  return (
    <BookingCard
      icon={Bike}
      title="Révision du vélo"
      note="Atelier du port"
      from={{ time: dates.time(day, time), place: dates.short(day) }}
      to={{ time: dates.end(day, time), place: "45 min" }}
      number="BK-2093"
      facts={[
        ["Mécanicien", names[who]],
        ["À apporter", "Vélo et clé d’antivol"],
      ]}
      state={state}
    />
  );
}

export function WhatCanHappen() {
  const dates = useDates();
  const [state, setState] = useState("full");
  const [time, setTime] = useState("10:30");
  return (
    <div style={{ ...column, alignItems: "center", width: 520 }}>
      <SegmentedControl
        label="État"
        widths="own"
        options={[
          { value: "full", label: "Complet" },
          { value: "taken", label: "Tout juste pris" },
          { value: "cancelled", label: "Annulé" },
        ]}
        value={state}
        onValueChange={setState}
      />
      <ContentTransition value={state} style={{ width: "100%" }}>
        <Card>
          {state === "full" && (
            <FullDay
              day="2027-01-14"
              next="2027-01-15"
              onNext={() => setState("taken")}
            />
          )}
          {state === "taken" && (
            <>
              <Notice
                tone="warning"
                title={\`Le cr\\xE9neau de \${dates.time(firstDay, "09:00")} n’est plus libre\`}
              >
                Quelqu’un vient tout juste de le réserver.
              </Notice>
              <Times
                day={firstDay}
                who="nora"
                value={time}
                onChange={setTime}
              />
              <div style={buttons}>
                <Button tone="primary" onClick={() => setState("cancelled")}>
                  {\`Prendre \${dates.time(firstDay, time)}\`}
                </Button>
              </div>
            </>
          )}
          {state === "cancelled" && (
            <>
              <Notice
                tone="warning"
                title={\`Nous devons annuler le \${dates.short(firstDay)}\`}
              >
                Claire Moreau est malade. Toutes nos excuses. Votre priorité sur
                la liste est conservée.
              </Notice>
              <AppointmentCard
                appointment={{ day: firstDay, time, who: "nora" }}
                state="cancelled"
              />
              <div style={buttons}>
                <Button tone="primary" onClick={() => setState("taken")}>
                  Choisir un autre créneau
                </Button>
              </div>
            </>
          )}
        </Card>
      </ContentTransition>
    </div>
  );
}`}};export{e as default};