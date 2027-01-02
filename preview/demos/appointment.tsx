import { Bike, CalendarPlus, CalendarX } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "../../registry/ui/alert-dialog";
import { BookingCard } from "../../registry/ui/booking-card";
import { Button } from "../../registry/ui/button";
import { Calendar } from "../../registry/ui/calendar";
import { dayOf, isoOf } from "../../registry/ui/calendar-days";
import { Card } from "../../registry/ui/card";
import { ContentTransition } from "../../registry/ui/content-transition";
import { EmptyState } from "../../registry/ui/empty-state";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { InlineMeta } from "../../registry/ui/metadata";
import { formatMoney } from "../../registry/ui/money-format";
import { Notice } from "../../registry/ui/notice";
import { Page } from "../../registry/ui/page";
import { RadioGroup, RadioTile } from "../../registry/ui/radio-group";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { formatDate } from "../../registry/ui/time-format";
import { useUiLocale } from "../../registry/ui/ui-text";
import { useNarrow } from "../../registry/ui/use-narrow";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "日時予約", zh: "预约", en: "Appointment" },
  group: "screens",
  topic: "shop",
};

export const texts = defineTexts({
  ja: {
    exampleBooking: "日時を選んで予約",
    exampleStates: "満枠、直前に埋まり、キャンセル",
    service: "自転車の点検",
    length: "45分",
    place: "港の工房",
    who: "担当者",
    anyone: "指名なし",
    nora: "高橋 彩",
    samuel: "鈴木 健太",
    nextFree: (day: string) => `${day}から`,
    day: "日付",
    morning: "午前",
    afternoon: "午後",
    taken: "予約済み",
    fullTitle: (day: string) => `${day}は空きがありません`,
    nextDay: (day: string) => `${day}を見る`,
    book: "予約する",
    save: "日時を変更",
    keep: "変更しない",
    chooseTime: "時間を選択",
    withWho: (name: string) => `担当：${name}`,
    bring: "持ち物",
    bringText: "自転車と鍵",
    addToCalendar: "カレンダーに追加",
    change: "日時を変更",
    cancel: "キャンセル",
    cancelTitle: "予約をキャンセルしますか？",
    cancelText: "キャンセルすると、ほかの方がこの枠を予約できます。",
    cancelIt: "予約をキャンセル",
    cancelledTitle: "予約をキャンセルしました",
    chooseAgain: "別の日時を選ぶ",
    state: "状態",
    stateFull: "満枠",
    stateTaken: "直前に埋まり",
    stateCancelled: "店舗都合",
    takenTitle: (time: string) => `${time}は埋まりました`,
    takenText: "直前にほかの方の予約が入りました。",
    takeOther: (time: string) => `${time}で予約`,
    closedTitle: (day: string) => `${day}の予約を承れなくなりました`,
    closedText:
      "高橋 彩が体調不良のためお休みします。申し訳ありません。優先予約枠はそのまま確保されています。",
    currency: "JPY",
    rate: 100,
  },
  zh: {
    exampleBooking: "选择日期与时间",
    exampleStates: "约满、刚被约走、已取消",
    service: "自行车检修",
    length: "45 分钟",
    place: "海港单车工坊",
    who: "技师",
    anyone: "不限",
    nora: "林舒",
    samuel: "周凯",
    nextFree: (day: string) => `${day}起可约`,
    day: "日期",
    morning: "上午",
    afternoon: "下午",
    taken: "已约",
    fullTitle: (day: string) => `${day}已约满`,
    nextDay: (day: string) => `查看${day}`,
    book: "预约",
    save: "保存新时间",
    keep: "保留原预约",
    chooseTime: "选择时间",
    withWho: (name: string) => `技师：${name}`,
    bring: "请携带",
    bringText: "自行车与车锁钥匙",
    addToCalendar: "添加到日历",
    change: "修改时间",
    cancel: "取消",
    cancelTitle: "确定取消预约吗？",
    cancelText: "取消后，该时段将释放给其他人。",
    cancelIt: "取消预约",
    cancelledTitle: "预约已取消",
    chooseAgain: "重选时间",
    state: "状态",
    stateFull: "已满",
    stateTaken: "刚被约走",
    stateCancelled: "已取消",
    takenTitle: (time: string) => `${time} 已不可约`,
    takenText: "刚才有人先一步预约了这个时段。",
    takeOther: (time: string) => `改约 ${time}`,
    closedTitle: (day: string) => `很抱歉，需取消${day}的预约`,
    closedText: "林舒生病请假，非常抱歉。我们已为你保留优先顺位。",
    currency: "CNY",
    rate: 5,
  },
  en: {
    exampleBooking: "Pick a date and time",
    exampleStates: "Full, taken, canceled",
    service: "Bike tune-up",
    length: "45 min",
    place: "Harbor workshop",
    who: "Mechanic",
    anyone: "Anyone",
    nora: "Nora Lindgren",
    samuel: "Samuel Okafor",
    nextFree: (day: string) => `from ${day}`,
    day: "Date",
    morning: "Morning",
    afternoon: "Afternoon",
    taken: "Booked",
    fullTitle: (day: string) => `${day} is fully booked`,
    nextDay: (day: string) => `Go to ${day}`,
    book: "Book",
    save: "Save new time",
    keep: "Keep appointment",
    chooseTime: "Select a time",
    withWho: (name: string) => `with ${name}`,
    bring: "What to bring",
    bringText: "Bike and lock key",
    addToCalendar: "Add to calendar",
    change: "Reschedule",
    cancel: "Cancel",
    cancelTitle: "Cancel your appointment?",
    cancelText: "This opens the slot for someone else.",
    cancelIt: "Cancel appointment",
    cancelledTitle: "Your appointment is canceled",
    chooseAgain: "Book a new time",
    state: "Status",
    stateFull: "Full",
    stateTaken: "Just taken",
    stateCancelled: "Canceled",
    takenTitle: (time: string) => `${time} is no longer open`,
    takenText: "Someone else booked it just now.",
    takeOther: (time: string) => `Book ${time}`,
    closedTitle: (day: string) => `We had to cancel ${day}`,
    closedText:
      "Nora Lindgren is out sick. We're sorry for the trouble. Your priority spot is saved.",
    currency: "USD",
    rate: 1,
  },
});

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

// The free times of each person from Tuesday to Saturday, the days the workshop is open.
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

// Who has this time, for somebody who does not mind.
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
  const t = useTexts(texts);
  return { nora: t.nora, samuel: t.samuel };
}

interface TimesProps {
  readonly day: string;
  readonly who: Who | "anyone";
  readonly value: string;
  readonly onChange: (time: string) => void;
}

function Times({ day, who, value, onChange }: TimesProps) {
  const t = useTexts(texts);
  const dates = useDates();
  const tile = (time: string) => (
    <RadioTile
      key={time}
      value={time}
      gone={personAt(who, day, time) === undefined}
      goneText={t.taken}
    >
      {dates.time(day, time)}
    </RadioTile>
  );
  const tiles = { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" };
  return (
    <div style={column}>
      <div style={{ display: "grid", gap: "var(--space-4)" }}>
        <h3 style={heading}>{t.morning}</h3>
        <RadioGroup
          aria-label={t.morning}
          value={value}
          onValueChange={onChange}
          style={tiles}
        >
          {mornings.map(tile)}
        </RadioGroup>
      </div>
      <div style={{ display: "grid", gap: "var(--space-4)" }}>
        <h3 style={heading}>{t.afternoon}</h3>
        <RadioGroup
          aria-label={t.afternoon}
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
  const t = useTexts(texts);
  const dates = useDates();
  return (
    <EmptyState
      icon={CalendarX}
      title={t.fullTitle(dates.short(day))}
      actions={
        <Button tone="secondary" onClick={onNext}>
          {t.nextDay(dates.short(next))}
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
  const t = useTexts(texts);
  const dates = useDates();
  const names = useNames();
  const { day, time, who } = appointment;
  return (
    <BookingCard
      icon={Bike}
      title={t.service}
      note={t.place}
      from={{ time: dates.time(day, time), place: dates.short(day) }}
      to={{ time: dates.end(day, time), place: t.length }}
      number="BK-2093"
      facts={[
        [t.who, names[who]],
        [t.bring, t.bringText],
      ]}
      state={state}
    />
  );
}

// A file every calendar can read.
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
  const t = useTexts(texts);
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
          <h3 style={heading}>{t.who}</h3>
          <RadioGroup<Who | "anyone">
            aria-label={t.who}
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
              note={t.nextFree(dates.weekday(firstDay))}
            >
              {t.anyone}
            </RadioTile>
            <RadioTile value="nora" note={t.nextFree(dates.weekday(firstDay))}>
              {t.nora}
            </RadioTile>
            <RadioTile
              value="samuel"
              note={t.nextFree(dates.weekday(nextFreeDay("samuel", firstDay)))}
            >
              {t.samuel}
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
            aria-label={t.day}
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
                  t.chooseTime
                ) : (
                  <InlineMeta
                    uniform
                    items={[dates.time(day, time), t.withWho(names[person])]}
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
              {booked === undefined ? t.book : t.save}
            </FeedbackButton>
            {booked !== undefined && (
              <Button tone="ghost" onClick={onKeep}>
                {t.keep}
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Booking() {
  const t = useTexts(texts);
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
                {t.service}
              </h2>
              <InlineMeta
                uniform
                items={[
                  t.length,
                  formatMoney(35 * t.rate, {
                    currency: t.currency,
                    locale,
                    short: true,
                  }),
                  t.place,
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
                    <Notice tone="success" title={t.cancelledTitle} />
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
                        {t.chooseAgain}
                      </Button>
                    </div>
                  ) : (
                    <div style={buttons}>
                      <Button
                        tone="primary"
                        leading={<Icon icon={CalendarPlus} />}
                        onClick={() => saveToCalendar(t.service, appointment)}
                      >
                        {t.addToCalendar}
                      </Button>
                      <Button tone="ghost" onClick={() => setView("choose")}>
                        {t.change}
                      </Button>
                      <Button tone="ghost" onClick={() => setIsAsking(true)}>
                        {t.cancel}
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
        title={t.cancelTitle}
        body={t.cancelText}
        confirmLabel={t.cancelIt}
        cancelLabel={t.keep}
        onCancel={() => setIsAsking(false)}
        onConfirm={() => {
          setIsAsking(false);
          setView("cancelled");
        }}
      />
    </div>
  );
}

function WhatCanHappen() {
  const t = useTexts(texts);
  const dates = useDates();
  const [state, setState] = useState("full");
  const [time, setTime] = useState("10:30");
  return (
    <div style={{ ...column, alignItems: "center", width: 520 }}>
      <SegmentedControl
        label={t.state}
        widths="own"
        options={[
          { value: "full", label: t.stateFull },
          { value: "taken", label: t.stateTaken },
          { value: "cancelled", label: t.stateCancelled },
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
                title={t.takenTitle(dates.time(firstDay, "09:00"))}
              >
                {t.takenText}
              </Notice>
              <Times
                day={firstDay}
                who="nora"
                value={time}
                onChange={setTime}
              />
              <div style={buttons}>
                <Button tone="primary" onClick={() => setState("cancelled")}>
                  {t.takeOther(dates.time(firstDay, time))}
                </Button>
              </div>
            </>
          )}
          {state === "cancelled" && (
            <>
              <Notice
                tone="warning"
                title={t.closedTitle(dates.short(firstDay))}
              >
                {t.closedText}
              </Notice>
              <AppointmentCard
                appointment={{ day: firstDay, time, who: "nora" }}
                state="cancelled"
              />
              <div style={buttons}>
                <Button tone="primary" onClick={() => setState("taken")}>
                  {t.chooseAgain}
                </Button>
              </div>
            </>
          )}
        </Card>
      </ContentTransition>
    </div>
  );
}

export default function AppointmentDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleBooking} flush of={Booking} />
      <Example title={t.exampleStates} ground="desk" of={WhatCanHappen} />
    </Examples>
  );
}
