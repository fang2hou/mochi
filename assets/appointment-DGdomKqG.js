var e={texts:{exampleBooking:`날짜와 시간 선택`,exampleStates:`마감, 방금 예약됨, 취소됨`,service:`자전거 점검`,length:`45분`,place:`항구 자전거 공방`,who:`담당자`,anyone:`상관없음`,nora:`이지은`,samuel:`박현우`,nextFree:e=>`${e}부터 가능`,day:`날짜`,morning:`오전`,afternoon:`오후`,taken:`마감`,fullTitle:e=>`${e}은 예약이 마감되었습니다`,nextDay:e=>`${e} 보기`,book:`예약하기`,save:`새 시간 저장`,keep:`기존 예약 유지`,chooseTime:`시간 선택`,withWho:e=>`${e} 담당`,bring:`준비물`,bringText:`자전거와 자물쇠 열쇠`,addToCalendar:`캘린더에 추가`,change:`시간 변경`,cancel:`취소`,cancelTitle:`예약을 취소할까요?`,cancelText:`취소하면 다른 사람이 이 시간을 예약할 수 있습니다.`,cancelIt:`예약 취소`,cancelledTitle:`예약이 취소되었습니다`,chooseAgain:`새 시간 선택`,state:`상태`,stateFull:`마감`,stateTaken:`방금 마감`,stateCancelled:`취소됨`,takenTitle:e=>`${e}은 예약할 수 없습니다`,takenText:`방금 다른 분이 먼저 예약했습니다.`,takeOther:e=>`${e} 예약`,closedTitle:e=>`${e} 예약을 취소하게 되었습니다`,closedText:`이지은 정비사가 병가를 냈습니다. 불편을 드려 죄송합니다. 우선 예약 순번은 그대로 유지됩니다.`,currency:`KRW`,rate:1e3},code:{booking:`import { Bike, CalendarPlus, CalendarX } from "lucide-react";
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
  return { nora: "이지은", samuel: "박현우" };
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
      goneText="마감"
    >
      {dates.time(day, time)}
    </RadioTile>
  );
  const tiles = { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" };
  return (
    <div style={column}>
      <div style={{ display: "grid", gap: "var(--space-4)" }}>
        <h3 style={heading}>오전</h3>
        <RadioGroup
          aria-label="오전"
          value={value}
          onValueChange={onChange}
          style={tiles}
        >
          {mornings.map(tile)}
        </RadioGroup>
      </div>
      <div style={{ display: "grid", gap: "var(--space-4)" }}>
        <h3 style={heading}>오후</h3>
        <RadioGroup
          aria-label="오후"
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
      title={\`\${dates.short(day)}은 예약이 마감되었습니다\`}
      actions={
        <Button tone="secondary" onClick={onNext}>
          {\`\${dates.short(next)} 보기\`}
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
      title="자전거 점검"
      note="항구 자전거 공방"
      from={{ time: dates.time(day, time), place: dates.short(day) }}
      to={{ time: dates.end(day, time), place: "45분" }}
      number="BK-2093"
      facts={[
        ["담당자", names[who]],
        ["준비물", "자전거와 자물쇠 열쇠"],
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
          <h3 style={heading}>담당자</h3>
          <RadioGroup<Who | "anyone">
            aria-label="담당자"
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
              note={\`\${dates.weekday(firstDay)}부터 가능\`}
            >
              상관없음
            </RadioTile>
            <RadioTile
              value="nora"
              note={\`\${dates.weekday(firstDay)}부터 가능\`}
            >
              이지은
            </RadioTile>
            <RadioTile
              value="samuel"
              note={\`\${dates.weekday(nextFreeDay("samuel", firstDay))}부터 가능\`}
            >
              박현우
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
            aria-label="날짜"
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
                  "시간 선택"
                ) : (
                  <InlineMeta
                    uniform
                    items={[dates.time(day, time), \`\${names[person]} 담당\`]}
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
              {booked === undefined ? "예약하기" : "새 시간 저장"}
            </FeedbackButton>
            {booked !== undefined && (
              <Button tone="ghost" onClick={onKeep}>
                기존 예약 유지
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
                자전거 점검
              </h2>
              <InlineMeta
                uniform
                items={[
                  "45분",
                  formatMoney(35 * 1000, {
                    currency: "KRW",
                    locale,
                    short: true,
                  }),
                  "항구 자전거 공방",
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
                    <Notice tone="success" title="예약이 취소되었습니다" />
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
                        새 시간 선택
                      </Button>
                    </div>
                  ) : (
                    <div style={buttons}>
                      <Button
                        tone="primary"
                        leading={<Icon icon={CalendarPlus} />}
                        onClick={() =>
                          saveToCalendar("자전거 점검", appointment)
                        }
                      >
                        캘린더에 추가
                      </Button>
                      <Button tone="ghost" onClick={() => setView("choose")}>
                        시간 변경
                      </Button>
                      <Button tone="ghost" onClick={() => setIsAsking(true)}>
                        취소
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
        title="예약을 취소할까요?"
        body="취소하면 다른 사람이 이 시간을 예약할 수 있습니다."
        confirmLabel="예약 취소"
        cancelLabel="기존 예약 유지"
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
  return { nora: "이지은", samuel: "박현우" };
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
      goneText="마감"
    >
      {dates.time(day, time)}
    </RadioTile>
  );
  const tiles = { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" };
  return (
    <div style={column}>
      <div style={{ display: "grid", gap: "var(--space-4)" }}>
        <h3 style={heading}>오전</h3>
        <RadioGroup
          aria-label="오전"
          value={value}
          onValueChange={onChange}
          style={tiles}
        >
          {mornings.map(tile)}
        </RadioGroup>
      </div>
      <div style={{ display: "grid", gap: "var(--space-4)" }}>
        <h3 style={heading}>오후</h3>
        <RadioGroup
          aria-label="오후"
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
      title={\`\${dates.short(day)}은 예약이 마감되었습니다\`}
      actions={
        <Button tone="secondary" onClick={onNext}>
          {\`\${dates.short(next)} 보기\`}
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
      title="자전거 점검"
      note="항구 자전거 공방"
      from={{ time: dates.time(day, time), place: dates.short(day) }}
      to={{ time: dates.end(day, time), place: "45분" }}
      number="BK-2093"
      facts={[
        ["담당자", names[who]],
        ["준비물", "자전거와 자물쇠 열쇠"],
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
        label="상태"
        widths="own"
        options={[
          { value: "full", label: "마감" },
          { value: "taken", label: "방금 마감" },
          { value: "cancelled", label: "취소됨" },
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
                title={\`\${dates.time(firstDay, "09:00")}은 예약할 수 없습니다\`}
              >
                방금 다른 분이 먼저 예약했습니다.
              </Notice>
              <Times
                day={firstDay}
                who="nora"
                value={time}
                onChange={setTime}
              />
              <div style={buttons}>
                <Button tone="primary" onClick={() => setState("cancelled")}>
                  {\`\${dates.time(firstDay, time)} 예약\`}
                </Button>
              </div>
            </>
          )}
          {state === "cancelled" && (
            <>
              <Notice
                tone="warning"
                title={\`\${dates.short(firstDay)} 예약을 취소하게 되었습니다\`}
              >
                이지은 정비사가 병가를 냈습니다. 불편을 드려 죄송합니다. 우선
                예약 순번은 그대로 유지됩니다.
              </Notice>
              <AppointmentCard
                appointment={{ day: firstDay, time, who: "nora" }}
                state="cancelled"
              />
              <div style={buttons}>
                <Button tone="primary" onClick={() => setState("taken")}>
                  새 시간 선택
                </Button>
              </div>
            </>
          )}
        </Card>
      </ContentTransition>
    </div>
  );
}`}};export{e as default};