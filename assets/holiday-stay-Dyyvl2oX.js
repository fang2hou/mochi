var e={texts:{exampleStay:`Séjour à la nuitée`,exampleStates:`Pris, modifié, annulé`,house:`Maison au bord du lac`,place:`Lac Vänern, Suède`,sleeps:`4 voyageurs`,rooms:`2 chambres`,sauna:`Sauna`,boat:`Barque`,days:`Dates du séjour`,arrival:`Arrivée`,departure:`Départ`,choose:`Choisir`,guests:`Voyageurs`,nights:e=>`${e} nuits`,oneNight:`1 nuit`,cleaning:`Ménage`,book:`Réserver`,save:`Enregistrer`,keep:`Garder mon séjour`,freeUntil:`Annulation gratuite jusqu’au 3 février`,from3:`à partir de 15 h`,until11:`jusqu’à 11 h`,guestsOf:e=>`${e} voyageurs`,oneGuest:`1 voyageur`,addToCalendar:`Ajouter au calendrier`,change:`Modifier les dates`,cancel:`Annuler le séjour`,cancelTitle:`Annuler votre séjour ?`,cancelText:e=>`Vous serez intégralement remboursé de ${e}.`,cancelledTitle:`Votre séjour est annulé`,cancelledText:e=>`${e} seront recrédités sur votre carte d’ici le 5 février.`,chooseAgain:`Choisir d’autres dates`,state:`État`,stateTaken:`Tout juste pris`,stateChanged:`Modifié`,stateCancelled:`Annulé`,takenTitle:`Le 12 février vient d’être réservé`,takenText:`La maison est libre pour trois nuits à partir du 16 février.`,takeOther:`Prendre du 16 au 19 févr.`,changedTitle:`Vos dates sont modifiées`,changedText:e=>`${e} ont été débités de votre carte pour la nuit supplémentaire.`,currency:`EUR`,rate:1},code:{stay:`import { CalendarPlus, House } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { BookingCard } from "./ui/booking-card";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { type DayRange, dayOf, isoOf } from "./ui/calendar-days";
import { Card, CardMedia } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel } from "./ui/field";
import { Icon } from "./ui/icon";
import { DescriptionList, InlineMeta } from "./ui/metadata";
import { formatMoney } from "./ui/money-format";
import { Notice } from "./ui/notice";
import { NumberField } from "./ui/number-field";
import { OrderSummary } from "./ui/order-summary";
import { Page } from "./ui/page";
import { Rating } from "./ui/rating";
import { ScrollArea } from "./ui/scroll-area";
import { formatDate, formatDateRange } from "./ui/time-format";
import { useUiLocale } from "./ui/ui-text";
import { useNarrow } from "./ui/use-narrow";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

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

const timeOf = (day: string) => new Date(\`\${day}T12:00\`).getTime();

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
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount * 1, { currency: "EUR", locale, short: true });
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
  const money = useMoney();
  const dates = useDates();
  const { stay, guests } = booking;
  return (
    <BookingCard
      icon={House}
      title="Maison au bord du lac"
      note="Lac Vänern, Suède"
      from={{ time: dates.short(stay.from), place: "à partir de 15 h" }}
      to={{ time: dates.short(stay.to), place: "jusqu’à 11 h" }}
      number="LV-4821"
      facts={[
        [
          "Voyageurs",
          guests === 1 ? "1 voyageur" : \`\${String(guests)} voyageurs\`,
        ],
      ]}
      price={money(priceOf(stay) + cleaningPrice)}
      state={state}
    />
  );
}

function saveToCalendar(name: string, { from, to }: DayRange) {
  const plain = (day: string) => day.replaceAll("-", "");
  const file = new Blob(
    [
      [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Stay//EN",
        "BEGIN:VEVENT",
        \`UID:\${from}@example.com\`,
        \`DTSTAMP:\${plain(from)}T000000Z\`,
        \`DTSTART;VALUE=DATE:\${plain(from)}\`,
        \`DTEND;VALUE=DATE:\${plain(to)}\`,
        \`SUMMARY:\${name}\`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\\r\\n"),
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
          aria-label="Dates du séjour"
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
              : short.format(nightPrice(day) * 1)
          }
          style={{ width: "100%", padding: 0 }}
        />
      </Card>
      <Card>
        <DescriptionList
          items={[
            ["Arrivée", stay.from === "" ? "Choisir" : dates.day(stay.from)],
            ["Départ", stay.to === "" ? "Choisir" : dates.day(stay.to)],
          ]}
        />
        <Field>
          <FieldLabel>Voyageurs</FieldLabel>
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
            [nights === 1 ? "1 nuit" : \`\${String(nights)} nuits\`, money(sum)],
            ["Ménage", money(nights === 0 ? 0 : cleaningPrice)],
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
            {booked === undefined ? "Réserver" : "Enregistrer"}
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
              Annulation gratuite jusqu’au 3 février
            </span>
          ) : (
            <Button tone="ghost" onClick={onKeep}>
              Garder mon séjour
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

export function Stay() {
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
                  Maison au bord du lac
                </h2>
                <Rating value={4.8} count={64} />
              </div>
              <InlineMeta
                uniform
                items={[
                  "Lac Vänern, Suède",
                  "4 voyageurs",
                  "2 chambres",
                  "Sauna",
                  "Barque",
                ]}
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
                    <Notice tone="success" title="Votre séjour est annulé">
                      {\`\${sum} seront recr\\xE9dit\\xE9s sur votre carte d’ici le 5 f\\xE9vrier.\`}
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
                        Choisir d’autres dates
                      </Button>
                    </div>
                  ) : (
                    <div style={buttons}>
                      <Button
                        tone="primary"
                        leading={<Icon icon={CalendarPlus} />}
                        onClick={() =>
                          saveToCalendar("Maison au bord du lac", booking.stay)
                        }
                      >
                        Ajouter au calendrier
                      </Button>
                      <Button tone="ghost" onClick={() => setView("choose")}>
                        Modifier les dates
                      </Button>
                      <Button tone="ghost" onClick={() => setIsAsking(true)}>
                        Annuler le séjour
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
        title="Annuler votre séjour ?"
        body={\`Vous serez int\\xE9gralement rembours\\xE9 de \${sum}.\`}
        confirmLabel="Annuler le séjour"
        cancelLabel="Garder mon séjour"
        onCancel={() => setIsAsking(false)}
        onConfirm={() => {
          setIsAsking(false);
          setView("cancelled");
        }}
      />
    </div>
  );
}`,"what-can-happen":`import { House } from "lucide-react";
import { useState } from "react";
import { BookingCard } from "./ui/booking-card";
import { Button } from "./ui/button";
import { type DayRange, dayOf, isoOf } from "./ui/calendar-days";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { formatMoney } from "./ui/money-format";
import { Notice } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { formatDate, formatDateRange } from "./ui/time-format";
import { useUiLocale } from "./ui/ui-text";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const cleaningPrice = 40;

const timeOf = (day: string) => new Date(\`\${day}T12:00\`).getTime();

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
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount * 1, { currency: "EUR", locale, short: true });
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

interface Booking {
  readonly stay: DayRange;
  readonly guests: number;
}

interface StayCardProps {
  readonly booking: Booking;
  readonly state?: "booked" | "cancelled";
}

function StayCard({ booking, state = "booked" }: StayCardProps) {
  const money = useMoney();
  const dates = useDates();
  const { stay, guests } = booking;
  return (
    <BookingCard
      icon={House}
      title="Maison au bord du lac"
      note="Lac Vänern, Suède"
      from={{ time: dates.short(stay.from), place: "à partir de 15 h" }}
      to={{ time: dates.short(stay.to), place: "jusqu’à 11 h" }}
      number="LV-4821"
      facts={[
        [
          "Voyageurs",
          guests === 1 ? "1 voyageur" : \`\${String(guests)} voyageurs\`,
        ],
      ]}
      price={money(priceOf(stay) + cleaningPrice)}
      state={state}
    />
  );
}

const buttons = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "var(--group-gap)",
} as const;

export function WhatCanHappen() {
  const money = useMoney();
  const [state, setState] = useState("taken");
  const booking = { stay: { from: "2027-02-16", to: "2027-02-19" }, guests: 2 };
  return (
    <div style={{ ...column, alignItems: "center", width: 520 }}>
      <SegmentedControl
        label="État"
        widths="own"
        options={[
          { value: "taken", label: "Tout juste pris" },
          { value: "changed", label: "Modifié" },
          { value: "cancelled", label: "Annulé" },
        ]}
        value={state}
        onValueChange={setState}
      />
      <ContentTransition value={state} style={{ width: "100%" }}>
        <Card>
          {state === "taken" && (
            <>
              <Notice tone="warning" title="Le 12 février vient d’être réservé">
                La maison est libre pour trois nuits à partir du 16 février.
              </Notice>
              <div style={buttons}>
                <Button tone="primary" onClick={() => setState("changed")}>
                  Prendre du 16 au 19 févr.
                </Button>
              </div>
            </>
          )}
          {state === "changed" && (
            <>
              <Notice tone="success" title="Vos dates sont modifiées">
                {\`\${money(110)} ont \\xE9t\\xE9 d\\xE9bit\\xE9s de votre carte pour la nuit suppl\\xE9mentaire.\`}
              </Notice>
              <StayCard booking={booking} />
              <div style={buttons}>
                <Button tone="ghost" onClick={() => setState("cancelled")}>
                  Annuler le séjour
                </Button>
              </div>
            </>
          )}
          {state === "cancelled" && (
            <>
              <Notice tone="success" title="Votre séjour est annulé">
                {\`\${money(priceOf(booking.stay) + cleaningPrice)} seront recr\\xE9dit\\xE9s sur votre carte d’ici le 5 f\\xE9vrier.\`}
              </Notice>
              <StayCard booking={booking} state="cancelled" />
              <div style={buttons}>
                <Button tone="primary" onClick={() => setState("taken")}>
                  Choisir d’autres dates
                </Button>
              </div>
            </>
          )}
        </Card>
      </ContentTransition>
    </div>
  );
}`}};export{e as default};