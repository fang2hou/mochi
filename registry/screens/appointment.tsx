"use client";

import { Bike, CalendarPlus, CalendarX } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "@/registry/mochi/ui/alert-dialog";
import { BookingCard } from "@/registry/mochi/ui/booking-card";
import { Button } from "@/registry/mochi/ui/button";
import { Calendar } from "@/registry/mochi/ui/calendar";
import { dayOf, isoOf } from "@/registry/mochi/ui/calendar-days";
import { Card } from "@/registry/mochi/ui/card";
import { ContentTransition } from "@/registry/mochi/ui/content-transition";
import { EmptyState } from "@/registry/mochi/ui/empty-state";
import { FeedbackButton, useFeedback } from "@/registry/mochi/ui/feedback";
import { Icon } from "@/registry/mochi/ui/icon";
import { InlineMeta } from "@/registry/mochi/ui/metadata";
import { formatMoney } from "@/registry/mochi/ui/money-format";
import { Notice } from "@/registry/mochi/ui/notice";
import { Page } from "@/registry/mochi/ui/page";
import { RadioGroup, RadioTile } from "@/registry/mochi/ui/radio-group";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { formatDate } from "@/registry/mochi/ui/time-format";
import { useUiLocale } from "@/registry/mochi/ui/ui-text";
import { useNarrow } from "@/registry/mochi/ui/use-narrow";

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

const momentOf = (day: string, time = "12:00") => new Date(`${day}T${time}`);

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
  return { nora: "Nora Lindgren", samuel: "Samuel Okafor" };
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
      goneText="Booked"
    >
      {dates.time(day, time)}
    </RadioTile>
  );
  const tiles = { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" };
  return (
    <div style={column}>
      <div style={{ display: "grid", gap: "var(--space-4)" }}>
        <h3 style={heading}>Morning</h3>
        <RadioGroup
          aria-label="Morning"
          value={value}
          onValueChange={onChange}
          style={tiles}
        >
          {mornings.map(tile)}
        </RadioGroup>
      </div>
      <div style={{ display: "grid", gap: "var(--space-4)" }}>
        <h3 style={heading}>Afternoon</h3>
        <RadioGroup
          aria-label="Afternoon"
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
      title={`${dates.short(day)} is fully booked`}
      actions={
        <Button tone="secondary" onClick={onNext}>
          {`Go to ${dates.short(next)}`}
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
      title="Bike tune-up"
      note="Harbor workshop"
      from={{ time: dates.time(day, time), place: dates.short(day) }}
      to={{ time: dates.end(day, time), place: "45 min" }}
      number="BK-2093"
      facts={[
        ["Mechanic", names[who]],
        ["What to bring", "Bike and lock key"],
      ]}
      state={state}
    />
  );
}

function saveToCalendar(name: string, { day, time }: Appointment) {
  const plain = (date: Date) =>
    date.toISOString().replaceAll(/[-:]|\.\d+/gu, "");
  const start = momentOf(day, time);
  const file = new Blob(
    [
      [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Appointment//EN",
        "BEGIN:VEVENT",
        `UID:${plain(start)}@example.com`,
        `DTSTAMP:${plain(start)}`,
        `DTSTART:${plain(start)}`,
        "DURATION:PT45M",
        `SUMMARY:${name}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n"),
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
          <h3 style={heading}>Mechanic</h3>
          <RadioGroup<Who | "anyone">
            aria-label="Mechanic"
            value={who}
            onValueChange={(chosen) => {
              setWho(chosen);
              if (personAt(chosen, day, time) === undefined) setTime("");
            }}
            style={
              isPhone ? { gridTemplateColumns: "minmax(0, 1fr)" } : undefined
            }
          >
            <RadioTile value="anyone" note={`from ${dates.weekday(firstDay)}`}>
              Anyone
            </RadioTile>
            <RadioTile value="nora" note={`from ${dates.weekday(firstDay)}`}>
              Nora Lindgren
            </RadioTile>
            <RadioTile
              value="samuel"
              note={`from ${dates.weekday(nextFreeDay("samuel", firstDay))}`}
            >
              Samuel Okafor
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
            aria-label="Date"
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
          <ContentTransition value={`${day} ${full}`} style={{ flex: 1 }}>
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
                  "Select a time"
                ) : (
                  <InlineMeta
                    uniform
                    items={[dates.time(day, time), `with ${names[person]}`]}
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
              {booked === undefined ? "Book" : "Save new time"}
            </FeedbackButton>
            {booked !== undefined && (
              <Button tone="ghost" onClick={onKeep}>
                Keep appointment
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
                Bike tune-up
              </h2>
              <InlineMeta
                uniform
                items={[
                  "45 min",
                  formatMoney(35 * 1, {
                    currency: "USD",
                    locale,
                    short: true,
                  }),
                  "Harbor workshop",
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
                      title="Your appointment is canceled"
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
                        Book a new time
                      </Button>
                    </div>
                  ) : (
                    <div style={buttons}>
                      <Button
                        tone="primary"
                        leading={<Icon icon={CalendarPlus} />}
                        onClick={() =>
                          saveToCalendar("Bike tune-up", appointment)
                        }
                      >
                        Add to calendar
                      </Button>
                      <Button tone="ghost" onClick={() => setView("choose")}>
                        Reschedule
                      </Button>
                      <Button tone="ghost" onClick={() => setIsAsking(true)}>
                        Cancel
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
        title="Cancel your appointment?"
        body="This opens the slot for someone else."
        confirmLabel="Cancel appointment"
        cancelLabel="Keep appointment"
        onCancel={() => setIsAsking(false)}
        onConfirm={() => {
          setIsAsking(false);
          setView("cancelled");
        }}
      />
    </div>
  );
}
