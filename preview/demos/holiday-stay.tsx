import { CalendarPlus, House } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "../../registry/ui/alert-dialog";
import { BookingCard } from "../../registry/ui/booking-card";
import { Button } from "../../registry/ui/button";
import { Calendar } from "../../registry/ui/calendar";
import { type DayRange, dayOf, isoOf } from "../../registry/ui/calendar-days";
import { Card, CardMedia } from "../../registry/ui/card";
import { ContentTransition } from "../../registry/ui/content-transition";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Field, FieldLabel } from "../../registry/ui/field";
import { Icon } from "../../registry/ui/icon";
import { DescriptionList, InlineMeta } from "../../registry/ui/metadata";
import { formatMoney } from "../../registry/ui/money-format";
import { Notice } from "../../registry/ui/notice";
import { NumberField } from "../../registry/ui/number-field";
import { OrderSummary } from "../../registry/ui/order-summary";
import { Page } from "../../registry/ui/page";
import { Rating } from "../../registry/ui/rating";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { formatDate, formatDateRange } from "../../registry/ui/time-format";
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
  title: { ja: "宿泊予約", zh: "度假住宿", en: "Vacation stay" },
  group: "screens",
  topic: "shop",
};

export const texts = defineTexts({
  ja: {
    exampleStay: "泊数で選ぶ宿泊予約",
    exampleStates: "予約済み、日程変更、キャンセル",
    house: "湖畔の家",
    place: "スウェーデン、ヴェーネルン湖",
    sleeps: "最大4名",
    rooms: "2寝室",
    sauna: "サウナ",
    boat: "手漕ぎボート",
    days: "宿泊日程",
    arrival: "チェックイン",
    departure: "チェックアウト",
    choose: "日付を選択",
    guests: "人数",
    nights: (n: string) => `${n}泊`,
    oneNight: "1泊",
    cleaning: "清掃費",
    book: "予約する",
    save: "日程を変更",
    keep: "変更しない",
    freeUntil: "2月3日までキャンセル無料",
    from3: "15:00から",
    until11: "11:00まで",
    guestsOf: (n: string) => `${n}名`,
    oneGuest: "1名",
    addToCalendar: "カレンダーに追加",
    change: "日程を変更",
    cancel: "予約をキャンセル",
    cancelTitle: "予約をキャンセルしますか？",
    cancelText: (sum: string) => `${sum}が全額返金されます。`,
    cancelledTitle: "予約をキャンセルしました",
    cancelledText: (sum: string) =>
      `${sum}は2月5日までにカードへ返金されます。`,
    chooseAgain: "別の日程を選ぶ",
    state: "状態",
    stateTaken: "直前に満室",
    stateChanged: "変更済み",
    stateCancelled: "キャンセル済み",
    takenTitle: "2月12日は直前に予約されました",
    takenText: "2月16日から3泊の空きがあります。",
    takeOther: "2月16日〜19日で予約",
    changedTitle: "日程を変更しました",
    changedText: (sum: string) =>
      `1泊分の追加料金として${sum}がカードに請求されました。`,
    currency: "JPY",
    rate: 100,
  },
  zh: {
    exampleStay: "按晚预订度假屋",
    exampleStates: "已被预订、已改期、已取消",
    house: "湖畔木屋",
    place: "瑞典维纳恩湖",
    sleeps: "可住 4 人",
    rooms: "2 间卧室",
    sauna: "桑拿房",
    boat: "划桨小船",
    days: "入住日期",
    arrival: "入住",
    departure: "退房",
    choose: "选择日期",
    guests: "房客",
    nights: (n: string) => `${n} 晚`,
    oneNight: "1 晚",
    cleaning: "清洁费",
    book: "预订",
    save: "保存新日期",
    keep: "保留原预订",
    freeUntil: "2 月 3 日前可免费取消",
    from3: "15:00 后",
    until11: "11:00 前",
    guestsOf: (n: string) => `${n} 人`,
    oneGuest: "1 人",
    addToCalendar: "添加到日历",
    change: "修改日期",
    cancel: "取消预订",
    cancelTitle: "确定取消住宿吗？",
    cancelText: (sum: string) => `你将获得 ${sum} 全额退款。`,
    cancelledTitle: "住宿已取消",
    cancelledText: (sum: string) => `${sum}将于 2 月 5 日前退回你的银行卡。`,
    chooseAgain: "重选日期",
    state: "状态",
    stateTaken: "刚被订走",
    stateChanged: "已改期",
    stateCancelled: "已取消",
    takenTitle: "2 月 12 日刚刚被人订走",
    takenText: "2 月 16 日起连续三晚仍可预订。",
    takeOther: "改订 2 月 16 日至 19 日",
    changedTitle: "入住日期已更新",
    changedText: (sum: string) => `已从你的银行卡扣取增加一晚的差价 ${sum}。`,
    currency: "CNY",
    rate: 5,
  },
  en: {
    exampleStay: "A nightly stay",
    exampleStates: "Taken, updated, canceled",
    house: "Lakefront house",
    place: "Lake Vänern, Sweden",
    sleeps: "4 guests",
    rooms: "2 bedrooms",
    sauna: "Sauna",
    boat: "Rowboat",
    days: "Stay dates",
    arrival: "Check-in",
    departure: "Check-out",
    choose: "Add date",
    guests: "Guests",
    nights: (n: string) => `${n} nights`,
    oneNight: "1 night",
    cleaning: "Cleaning fee",
    book: "Reserve",
    save: "Save new dates",
    keep: "Keep reservation",
    freeUntil: "Free cancellation until Feb 3",
    from3: "from 3:00 PM",
    until11: "until 11:00 AM",
    guestsOf: (n: string) => `${n} guests`,
    oneGuest: "1 guest",
    addToCalendar: "Add to calendar",
    change: "Change dates",
    cancel: "Cancel stay",
    cancelTitle: "Cancel your stay?",
    cancelText: (sum: string) => `You'll get a full refund of ${sum}.`,
    cancelledTitle: "Your stay is canceled",
    cancelledText: (sum: string) =>
      `${sum} will be refunded to your card by Feb 5.`,
    chooseAgain: "Choose new dates",
    state: "Status",
    stateTaken: "Just booked",
    stateChanged: "Updated",
    stateCancelled: "Canceled",
    takenTitle: "Someone just booked Feb 12",
    takenText: "The house is available for three nights starting Feb 16.",
    takeOther: "Book Feb 16 to 19",
    changedTitle: "Your dates are updated",
    changedText: (sum: string) =>
      `Your card was charged ${sum} for the extra night.`,
    currency: "USD",
    rate: 1,
  },
});

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

// The nights of other guests.
const takenNights = [
  "2027-02-13",
  "2027-02-14",
  "2027-02-19",
  "2027-02-20",
  "2027-02-26",
  "2027-02-27",
  "2027-03-05",
  "2027-03-06",
  "2027-03-07",
];

const firstDay = "2027-02-06";
const lastDay = "2027-03-31";
const cleaningPrice = 40;

const timeOf = (day: string) => new Date(`${day}T12:00`).getTime();

const nightsOf = ({ from, to }: DayRange) =>
  from === "" ? 0 : Math.round((timeOf(to) - timeOf(from)) / 86_400_000);

const nightPrice = (day: string) =>
  [5, 6].includes(new Date(timeOf(day)).getDay()) ? 140 : 110;

function dayAfter(day: string, days: number) {
  const date = new Date(timeOf(day));
  date.setDate(date.getDate() + days);
  return isoOf(dayOf(date));
}

function priceOf(stay: DayRange) {
  let sum = 0;
  for (let night = 0; night < nightsOf(stay); night += 1)
    sum += nightPrice(dayAfter(stay.from, night));
  return sum;
}

function useMoney() {
  const t = useTexts(texts);
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount * t.rate, { currency: t.currency, locale, short: true });
}

function useDates() {
  const locale = useUiLocale();
  return {
    day: (day: string) =>
      formatDate(timeOf(day), locale, { month: "short", weekday: true }),
    short: (day: string) => formatDate(timeOf(day), locale, { month: "short" }),
    range: ({ from, to }: DayRange) =>
      formatDateRange(timeOf(from), timeOf(to), locale),
  };
}

function Lake() {
  return (
    <svg viewBox="0 0 640 320" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="640" height="320" fill="#f3d9b8" />
      <circle cx="486" cy="92" r="34" fill="#e8895a" />
      <path fill="#a9b79a" d="M0 176c80-54 150-60 236-18s180 8 404-26v72H0Z" />
      <path fill="#7f9478" d="M0 190c120-30 220-24 330-8s210 0 310-14v40H0Z" />
      <rect y="200" width="640" height="120" fill="#7fa3b0" />
      <path fill="#5b7457" d="M0 208c120-14 250-10 372 6L322 232H0Z" />
      <path
        fill="#3f5a48"
        d="m62 74 26 60H36ZM62 104l32 66H30ZM62 140l36 66H26Z"
      />
      <path
        fill="#4b6753"
        d="m126 100 20 46h-40ZM126 124l26 50h-52ZM126 152l30 54H96Z"
      />
      <path fill="#a5432f" d="M196 142h118v70H196Z" />
      <path fill="#4a2f28" d="m184 144 71-50 71 50Z" />
      <path fill="#4a2f28" d="M288 96h14v30h-14Z" />
      <path fill="#fbeeda" d="M212 160h24v24h-24ZM274 160h24v24h-24Z" />
      <path fill="#f6c968" d="M215 163h18v18h-18ZM277 163h18v18h-18Z" />
      <path fill="#fbeeda" d="M246 164h18v48h-18Z" />
      <g fill="#6b4a3a">
        <path d="M314 212h108v7H314Z" />
        <path d="M336 219h6v22h-6ZM374 219h6v22h-6ZM410 219h6v22h-6Z" />
      </g>
      <path fill="#fbeeda" d="M452 226h92l-14 20h-62Z" />
      <path
        fill="none"
        stroke="#fbeeda"
        strokeWidth="3"
        strokeLinecap="round"
        d="m488 238-40-22M508 238l42-20"
      />
      <path
        fill="none"
        stroke="#a9c3cb"
        strokeWidth="4"
        strokeLinecap="round"
        d="M60 262h70M190 282h100M430 276h64M540 258h50M330 256h30M96 300h44M476 302h90"
      />
    </svg>
  );
}

function Room() {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="200" fill="#e9dcc6" />
      <rect y="160" width="320" height="40" fill="#b98d64" />
      <rect x="196" y="28" width="84" height="74" rx="4" fill="#fffaf0" />
      <path fill="#a9c9cf" d="M202 34h33v62h-33ZM241 34h33v62h-33Z" />
      <path fill="#8b5e3c" d="M34 92h10v84H34ZM168 118h10v58h-10Z" />
      <path fill="#fffaf0" d="M44 124h124v32H44Z" />
      <path fill="#5f7f9c" d="M86 118h82a10 10 0 0 1 10 10v30H86Z" />
      <rect x="48" y="108" width="36" height="20" rx="8" fill="#fffaf0" />
      <path
        fill="none"
        stroke="#4a3a2c"
        strokeWidth="4"
        d="M242 176v-32M226 144h32"
      />
      <path fill="#e8b04f" d="M230 144l5-18h14l5 18Z" />
    </svg>
  );
}

function Sauna() {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="200" fill="#8a5a3b" />
      <g fill="#a06c48">
        <path d="M0 24h320v20H0ZM0 72h320v20H0ZM0 120h320v20H0Z" />
      </g>
      <path fill="#d9a673" d="M0 128h196v14H0ZM0 160h226v14H0Z" />
      <path
        fill="#6d4329"
        d="M16 142h12v58H16ZM168 142h12v18h-12ZM196 174h12v26h-12Z"
      />
      <path fill="#33291f" d="M246 118h56v82h-56Z" />
      <path fill="#e8895a" d="M256 152h36v26h-36Z" />
      <g fill="#c9c2b6">
        <circle cx="258" cy="112" r="9" />
        <circle cx="276" cy="109" r="10" />
        <circle cx="292" cy="113" r="8" />
      </g>
      <path
        fill="none"
        stroke="#f3e6d2"
        strokeWidth="5"
        strokeLinecap="round"
        d="M262 88c-8-12 8-18 0-32M282 84c-8-12 8-18 0-32"
      />
      <path fill="#f3e6d2" d="M58 112h44v16H58Z" />
    </svg>
  );
}

function Pictures() {
  const isPhone = useNarrow(600);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: isPhone
          ? "repeat(2, minmax(0, 1fr))"
          : "minmax(0, 2fr) minmax(0, 1fr)",
        gap: "var(--space-4)",
      }}
    >
      <Card
        style={{
          gridColumn: isPhone ? "1 / -1" : undefined,
          gridRow: isPhone ? undefined : "1 / span 2",
        }}
      >
        <CardMedia ratio={isPhone ? 16 / 9 : 1.9} style={{ flex: 1 }}>
          <Lake />
        </CardMedia>
      </Card>
      <Card>
        <CardMedia ratio={isPhone ? 1.4 : 1.9} style={{ flex: 1 }}>
          <Room />
        </CardMedia>
      </Card>
      <Card>
        <CardMedia ratio={isPhone ? 1.4 : 1.9} style={{ flex: 1 }}>
          <Sauna />
        </CardMedia>
      </Card>
    </div>
  );
}

interface Booking {
  readonly stay: DayRange;
  readonly guests: number;
}

interface StayCardProps {
  readonly booking: Booking;
  readonly state?: "booked" | "cancelled";
}

function StayCard({ booking, state = "booked" }: StayCardProps) {
  const t = useTexts(texts);
  const money = useMoney();
  const dates = useDates();
  const { stay, guests } = booking;
  return (
    <BookingCard
      icon={House}
      title={t.house}
      note={t.place}
      from={{ time: dates.short(stay.from), place: t.from3 }}
      to={{ time: dates.short(stay.to), place: t.until11 }}
      number="LV-4821"
      facts={[
        [t.guests, guests === 1 ? t.oneGuest : t.guestsOf(String(guests))],
      ]}
      price={money(priceOf(stay) + cleaningPrice)}
      state={state}
    />
  );
}

// A file every calendar can read.
function saveToCalendar(name: string, { from, to }: DayRange) {
  const plain = (day: string) => day.replaceAll("-", "");
  const file = new Blob(
    [
      [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Stay//EN",
        "BEGIN:VEVENT",
        `UID:${from}@example.com`,
        `DTSTAMP:${plain(from)}T000000Z`,
        `DTSTART;VALUE=DATE:${plain(from)}`,
        `DTEND;VALUE=DATE:${plain(to)}`,
        `SUMMARY:${name}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n"),
    ],
    { type: "text/calendar" },
  );
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "stay.ics";
  link.click();
  URL.revokeObjectURL(link.href);
}

interface ChoiceProps {
  // What is booked already, while it is being changed.
  readonly booked: Booking | undefined;
  readonly onBook: (booking: Booking) => void;
  readonly onKeep: () => void;
}

function Choice({ booked, onBook, onKeep }: ChoiceProps) {
  const t = useTexts(texts);
  const locale = useUiLocale();
  const isPhone = useNarrow(600);
  const money = useMoney();
  const dates = useDates();
  const { state, run } = useFeedback();
  const [stay, setStay] = useState<DayRange>(
    booked?.stay ?? { from: "2027-02-10", to: "2027-02-13" },
  );
  const [guests, setGuests] = useState(booked?.guests ?? 2);
  const nights = nightsOf(stay);
  const sum = priceOf(stay);
  const short = new Intl.NumberFormat(locale, {
    notation: "compact",
    maximumFractionDigits: 1,
  });
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: isPhone
          ? "minmax(0, 1fr)"
          : "minmax(0, 1fr) minmax(0, 304px)",
        alignItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card>
        <Calendar
          aria-label={t.days}
          mode="range"
          unit="nights"
          value={stay}
          onValueChange={setStay}
          min={firstDay}
          max={lastDay}
          unavailable={(day) => takenNights.includes(day)}
          dayNote={(day) =>
            day < firstDay || takenNights.includes(day)
              ? undefined
              : short.format(nightPrice(day) * t.rate)
          }
          style={{ width: "100%", padding: 0 }}
        />
      </Card>
      <Card>
        <DescriptionList
          items={[
            [t.arrival, stay.from === "" ? t.choose : dates.day(stay.from)],
            [t.departure, stay.to === "" ? t.choose : dates.day(stay.to)],
          ]}
        />
        <Field>
          <FieldLabel>{t.guests}</FieldLabel>
          <NumberField
            min={1}
            max={4}
            value={guests}
            onValueChange={(next) => setGuests(next ?? 1)}
          />
        </Field>
        <OrderSummary
          items={[]}
          parts={[
            [nights === 1 ? t.oneNight : t.nights(String(nights)), money(sum)],
            [t.cleaning, money(nights === 0 ? 0 : cleaningPrice)],
          ]}
          total={money(nights === 0 ? 0 : sum + cleaningPrice)}
          before={
            booked === undefined
              ? undefined
              : money(priceOf(booked.stay) + cleaningPrice)
          }
        />
        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          <FeedbackButton
            tone="primary"
            feedback={state}
            disabled={nights === 0}
            onClick={() =>
              void run(async () => {
                await new Promise((resolve) => {
                  window.setTimeout(resolve, 1200);
                });
                window.setTimeout(() => onBook({ stay, guests }), 700);
              })
            }
          >
            {booked === undefined ? t.book : t.save}
          </FeedbackButton>
          {booked === undefined ? (
            <span
              style={{
                color: "var(--color-text-2)",
                fontSize: "var(--text-note)",
                lineHeight: "var(--leading-note)",
                textAlign: "center",
                textWrap: "var(--centered-wrap)",
              }}
            >
              {t.freeUntil}
            </span>
          ) : (
            <Button tone="ghost" onClick={onKeep}>
              {t.keep}
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}

const buttons = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "var(--group-gap)",
} as const;

function Stay() {
  const t = useTexts(texts);
  const money = useMoney();
  const [booking, setBooking] = useState<Booking>();
  const [view, setView] = useState<"choose" | "booked" | "cancelled">("choose");
  const [isAsking, setIsAsking] = useState(false);
  const sum =
    booking === undefined ? "" : money(priceOf(booking.stay) + cleaningPrice);
  return (
    <div style={{ height: "100dvh" }}>
      <Page>
        <ScrollArea style={{ flex: 1 }}>
          <main
            style={{
              ...column,
              // The scroll bar has its own 16 px at the end.
              padding: "var(--space-8) 0 var(--space-12) var(--space-8)",
            }}
          >
            <Pictures />
            <div style={{ display: "grid", gap: "var(--space-3)" }}>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "var(--space-2) var(--space-8)",
                }}
              >
                <h2
                  style={{
                    margin: 0,
                    color: "var(--color-text-strong)",
                    fontSize: "var(--text-page)",
                    lineHeight: "var(--leading-page)",
                  }}
                >
                  {t.house}
                </h2>
                <Rating value={4.8} count={64} />
              </div>
              <InlineMeta
                uniform
                items={[t.place, t.sleeps, t.rooms, t.sauna, t.boat]}
                style={{ flexWrap: "wrap" }}
              />
            </div>
            <ContentTransition value={view}>
              {view === "choose" || booking === undefined ? (
                <Choice
                  booked={booking}
                  onBook={(next) => {
                    setBooking(next);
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
                    <Notice tone="success" title={t.cancelledTitle}>
                      {t.cancelledText(sum)}
                    </Notice>
                  )}
                  <StayCard booking={booking} state={view} />
                  {view === "cancelled" ? (
                    <div style={buttons}>
                      <Button
                        tone="primary"
                        onClick={() => {
                          setBooking(undefined);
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
                        onClick={() => saveToCalendar(t.house, booking.stay)}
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
        body={t.cancelText(sum)}
        confirmLabel={t.cancel}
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
  const money = useMoney();
  const [state, setState] = useState("taken");
  const booking = { stay: { from: "2027-02-16", to: "2027-02-19" }, guests: 2 };
  return (
    <div style={{ ...column, alignItems: "center", width: 520 }}>
      <SegmentedControl
        label={t.state}
        widths="own"
        options={[
          { value: "taken", label: t.stateTaken },
          { value: "changed", label: t.stateChanged },
          { value: "cancelled", label: t.stateCancelled },
        ]}
        value={state}
        onValueChange={setState}
      />
      <ContentTransition value={state} style={{ width: "100%" }}>
        <Card>
          {state === "taken" && (
            <>
              <Notice tone="warning" title={t.takenTitle}>
                {t.takenText}
              </Notice>
              <div style={buttons}>
                <Button tone="primary" onClick={() => setState("changed")}>
                  {t.takeOther}
                </Button>
              </div>
            </>
          )}
          {state === "changed" && (
            <>
              <Notice tone="success" title={t.changedTitle}>
                {t.changedText(money(110))}
              </Notice>
              <StayCard booking={booking} />
              <div style={buttons}>
                <Button tone="ghost" onClick={() => setState("cancelled")}>
                  {t.cancel}
                </Button>
              </div>
            </>
          )}
          {state === "cancelled" && (
            <>
              <Notice tone="success" title={t.cancelledTitle}>
                {t.cancelledText(money(priceOf(booking.stay) + cleaningPrice))}
              </Notice>
              <StayCard booking={booking} state="cancelled" />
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

export default function HolidayStayDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleStay} flush of={Stay} />
      <Example title={t.exampleStates} ground="desk" of={WhatCanHappen} />
    </Examples>
  );
}
