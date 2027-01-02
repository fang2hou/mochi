import {
  Building2,
  Handshake,
  Hotel,
  type LucideIcon,
  TrainFront,
  TramFront,
  Warehouse,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Card, CardFooter } from "../../registry/ui/card";
import { Separator } from "../../registry/ui/separator";
import { Button } from "../../registry/ui/button";
import {
  DrawnCheck,
  FeedbackButton,
  useFeedback,
} from "../../registry/ui/feedback";
import { Notice } from "../../registry/ui/notice";
import {
  RadioGroup,
  RadioTile,
  type RadioTileProps,
} from "../../registry/ui/radio-group";
import { TextMorph } from "../../registry/ui/text-morph";
import {
  formatClock,
  formatDate,
  formatDuration,
} from "../../registry/ui/time-format";
import { TripTimeline } from "../../registry/ui/trip-timeline";
import { useUiLocale } from "../../registry/ui/ui-text";
import type { WorkProps } from "./chat-works";
import { JointedText } from "./jointed-text";
import { useTexts } from "./language";
import { type TripTexts, tripTexts } from "./trip-texts";
import {
  back,
  type BackId,
  dayStart,
  type HotelId,
  hotelWay,
  nearestHotel,
  outbound,
  type OutboundId,
  sameEvening,
  stopsOf,
  trainBack,
  type TripChoice,
  tripDays,
  type TripPlace,
} from "./trip-times";
import { useWorkMoney } from "./work-money";
import "./agent-work.css";
import "./time-work.css";

const icons: Readonly<Record<TripPlace, LucideIcon>> = {
  out: TrainFront,
  toCustomer: TramFront,
  meeting: Handshake,
  toHotel: TramFront,
  hotel: Hotel,
  night: Hotel,
  toTour: TramFront,
  tour: Warehouse,
  toStation: TramFront,
  back: TrainFront,
};
const main: ReadonlySet<TripPlace> = new Set(["meeting", "tour"]);

const askingMs = 1500;
const afterDoneMs = 900;
// The plan is seen as it was before the night falls away.
const beforeChangeMs = 900;
const evening: BackId = "e2";

interface Plan {
  readonly choice: TripChoice;
  readonly gone?: HotelId | undefined;
}

const first: Plan = { choice: { out: "o3", back: "b2", hotel: "h1" } };

const homeSameEvening = (choice: TripChoice): TripChoice => ({
  ...choice,
  back: evening,
  hotel: undefined,
});

interface Way extends Pick<RadioTileProps, "note" | "gone"> {
  readonly value: string;
  readonly label: string;
  readonly differences: readonly string[];
}

interface WaysProps {
  readonly label: string;
  readonly ways: readonly Way[];
  readonly value: string;
  readonly onValueChange: (value: string) => void;
}

const Ways = ({ label: name, ways, ...rest }: WaysProps) => (
  <RadioGroup aria-label={name} {...rest}>
    {ways.map(({ label, differences, ...way }) => (
      <RadioTile
        key={way.value}
        {...way}
        differences={differences.map((text, index) => (
          <TextMorph key={index} text={text} />
        ))}
      >
        {label}
      </RadioTile>
    ))}
  </RadioGroup>
);

const keysOf = <Key extends string>(record: Readonly<Record<Key, unknown>>) =>
  Object.keys(record) as Key[];

export const bookedCost = (
  { prices }: TripTexts,
  { out, back: home, hotel }: TripChoice,
): number =>
  prices[out] + prices[home] + (hotel === undefined ? 0 : prices[hotel]);

const ridesIn = ({ hotel }: TripChoice) => (hotel === undefined ? 2 : 4);

// The trip on one strand. Every choice in it moves what follows from it, and the sum below.
export function TripPlan({
  work,
  kept,
  onKeep,
  delivered,
  onDeliver,
}: WorkProps) {
  const t = useTexts(tripTexts);
  const locale = useUiLocale();
  const money = useWorkMoney(t.currency, t.sign);
  const booked = work.given as unknown as TripChoice | undefined;
  const plan = (kept as Plan | undefined) ?? {
    ...first,
    ...(booked && { choice: booked }),
  };
  const { choice, gone } = plan;
  const isChange = work.without?.includes("night") === true;
  const [open, setOpen] = useState<string | null>(null);
  const { state, run } = useFeedback();
  const section = useRef<HTMLDivElement>(null);
  // The button that was pressed goes with what it has put right.
  const focusNext = (selector: string) =>
    requestAnimationFrame(() =>
      section.current
        ?.querySelector<HTMLElement>(selector)
        ?.focus({ preventScroll: true }),
    );
  const change = (next: Partial<TripChoice>) =>
    onKeep({ ...plan, choice: { ...choice, ...next } });
  const isGone = gone !== undefined && choice.hotel === gone;
  const isBefore = isChange && choice.hotel !== undefined;

  useEffect(() => {
    if (!isBefore) return undefined;
    const timer = window.setTimeout(
      () => onKeep({ choice: homeSameEvening(choice) }),
      beforeChangeMs,
    );
    return () => window.clearTimeout(timer);
  }, [isBefore, choice, onKeep]);

  const minutes = (count: number) => formatDuration(count * 60_000, locale);
  const trainsOf = <Id extends OutboundId | BackId>(
    ids: readonly Id[],
    timeOf: (id: Id) => { readonly start: number; readonly end: number },
    chosen: Id,
  ): readonly Way[] =>
    ids.map((id) => {
      const { start, end } = timeOf(id);
      const by = (start - timeOf(chosen).start) / 60_000;
      const more = t.prices[id] - t.prices[chosen];
      return {
        value: id,
        label: formatClock(start, locale),
        note: t.arrives(formatClock(end, locale)),
        differences: [
          (by < 0 ? t.earlier : t.later)(minutes(Math.abs(by))),
          more === 0 ? t.samePrice : money.differ(more),
        ],
      };
    });
  const hotelsNow = (chosen: HotelId): readonly Way[] =>
    keysOf(hotelWay).map((id) => {
      const more = t.prices[id] - t.prices[chosen];
      return {
        value: id,
        label: t.hotels[id].name,
        note: `${t.fromCustomer(minutes(hotelWay[id]))}`,
        differences: [more === 0 ? t.samePrice : money.differ(more)],
        gone: id === gone && t.soldOut,
      };
    });
  const choices = (place: TripPlace) => {
    if (delivered) return undefined;
    if (place === "out" && !isChange)
      return (
        <Ways
          label={t.chooseOut}
          ways={trainsOf(keysOf(outbound), (id) => outbound[id], choice.out)}
          value={choice.out}
          onValueChange={(id) => change({ out: id as OutboundId })}
        />
      );
    if (place === "back" && !isBefore)
      return (
        <Ways
          label={t.chooseBack}
          ways={trainsOf(
            isChange ? keysOf(sameEvening) : keysOf(back),
            trainBack,
            choice.back,
          )}
          value={choice.back}
          onValueChange={(id) => change({ back: id as BackId })}
        />
      );
    if (place === "hotel" && choice.hotel !== undefined && !isChange)
      return (
        <Ways
          label={t.chooseHotel}
          ways={hotelsNow(choice.hotel)}
          value={choice.hotel}
          onValueChange={(id) => change({ hotel: id as HotelId })}
        />
      );
    return undefined;
  };
  const { hotel } = choice;
  const nameOf = (place: TripPlace) =>
    place === "hotel" && hotel !== undefined
      ? t.hotels[hotel].name
      : t.stops[place];
  const noteOf = (place: TripPlace) => {
    if (place === "out") return t.trains[choice.out];
    if (place === "back") return t.trains[choice.back];
    return place === "hotel" && hotel !== undefined
      ? t.hotels[hotel].note
      : undefined;
  };
  const priceOf = (place: TripPlace) => {
    if (place === "out") return money.write(t.prices[choice.out]);
    if (place === "back") return money.write(t.prices[choice.back]);
    return place === "hotel" && hotel !== undefined
      ? money.write(t.prices[hotel])
      : undefined;
  };
  const stops = useMemo(() => stopsOf(choice), [choice]);
  const before: OutboundId = choice.out === "o3" ? "o2" : "o1";
  const days = stops.flatMap((placed, index) =>
    placed.length === 0
      ? []
      : {
          id: String(index),
          label: formatDate(tripDays[index as 0 | 1].getTime(), locale, {
            weekday: true,
          }),
          start: dayStart(index as 0 | 1),
          stops: placed.map(({ id, start, end }) => ({
            id,
            start,
            end,
            icon: icons[id] ?? Building2,
            title: nameOf(id),
            note: noteOf(id),
            price: priceOf(id),
            main: main.has(id),
            opens:
              id === "hotel"
                ? ("end" as const)
                : id === "night"
                  ? ("start" as const)
                  : undefined,
            children: choices(id),
            warning: id === "meeting" && !delivered && !isChange && (
              <>
                <span>{t.tight}</span>
                <Button
                  tone="quiet"
                  size="compact"
                  onClick={() => {
                    change({ out: before });
                    focusNext(".ui-trip-timeline button");
                  }}
                >
                  <JointedText
                    text={t.takeTrain(
                      formatClock(outbound[before].start, locale),
                    )}
                  />
                </Button>
              </>
            ),
          })),
        },
  );
  const cost = bookedCost(t, choice);
  const rides = ridesIn(choice) * t.fare;
  const sum = money.write(cost + rides);
  const [refund] = useState(() =>
    booked === undefined ? 0 : bookedCost(t, booked),
  );
  // What the press gives back is said from the start, also while the plan still shows the night.
  const refunded = money.write(
    refund - bookedCost(t, isBefore ? homeSameEvening(choice) : choice),
  );
  const next = gone === undefined ? undefined : nearestHotel(gone);

  const press = () =>
    void run(async () => {
      await new Promise((done) => setTimeout(done, askingMs));
      if (!isChange && gone === undefined && choice.hotel !== undefined) {
        onKeep({ ...plan, gone: choice.hotel });
        return false;
      }
      window.setTimeout(
        () =>
          onDeliver(isChange ? "changed" : "booked", {
            out: choice.out,
            back: choice.back,
            ...(choice.hotel !== undefined && { hotel: choice.hotel }),
            sum: money.write(cost),
            refund: refunded,
            home: formatClock(trainBack(choice.back).end, locale),
          }),
        afterDoneMs,
      );
      return true;
    });
  return (
    <Card
      size="small"
      ref={section}
      className="pv-work pv-time-work ui-lined"
      aria-label={t.title}
    >
      <TripTimeline
        days={days}
        open={open}
        onOpenChange={setOpen}
        data-asking={(isChange && !delivered) || undefined}
      />
      <p className="pv-time-work__note">
        {isChange ? t.changeNote : t.until(money.write(rides))}
      </p>
      <Separator />
      <CardFooter className="pv-work__bar" sticky={!delivered}>
        {isGone && next !== undefined && (
          <Notice
            tone="warning"
            title={t.gone(t.hotels[gone].name)}
            actions={
              <Button
                tone="secondary"
                size="compact"
                onClick={() => {
                  change({ hotel: next });
                  focusNext(".pv-work__foot button");
                }}
              >
                {t.take(t.hotels[next].name)}
              </Button>
            }
          >
            {t.goneNote}
            <span className="pv-facts">
              <strong>{t.hotels[next].name}</strong>{" "}
              <span>{money.differ(t.prices[next] - t.prices[gone])}</span>{" "}
              <span>{t.fromCustomer(minutes(hotelWay[next]))}</span>
            </span>
          </Notice>
        )}
        <div className="pv-work__foot">
          <div className="pv-time-work__sum">
            <span>{t.total}</span> <TextMorph text={sum} />
          </div>
          {delivered ? (
            <span className="pv-work__done">
              <DrawnCheck size={16} />
              {isChange ? t.changed : t.booked}
            </span>
          ) : (
            <FeedbackButton
              tone="primary"
              feedback={state}
              disabled={isGone || isBefore}
              onClick={press}
            >
              <JointedText
                text={isChange ? t.change(refunded) : t.book(money.write(cost))}
              />
            </FeedbackButton>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
