import { CalendarPlus, Hotel, TrainFront } from "lucide-react";
import { BookingCard } from "../../registry/ui/booking-card";
import {
  DrawnCheck,
  FeedbackButton,
  useFeedback,
} from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { formatClock, formatDate } from "../../registry/ui/time-format";
import { useUiLocale } from "../../registry/ui/ui-text";
import type { WorkProps } from "./chat-works";
import { useTexts } from "./language";
import { tripTexts } from "./trip-texts";
import { outbound, trainBack, type TripChoice, tripDays } from "./trip-times";
import { useWorkMoney } from "./work-money";
import "./time-work.css";

const enteringMs = 900;

// What came of the trip: the tickets with their numbers, and one press into the calendar.
export function TripBookings({ work, kept, onKeep }: WorkProps) {
  const t = useTexts(tripTexts);
  const locale = useUiLocale();
  const money = useWorkMoney(t.currency, t.sign);
  const { state, run } = useFeedback();
  const choice = work.given as unknown as TripChoice | undefined;
  if (choice?.hotel === undefined) return null;
  const { out, back, hotel } = choice;
  const isChanged = work.without?.includes("night") === true;
  const home = trainBack(back);
  const day = (time: number) => formatDate(time, locale, { weekday: true });
  return (
    <div className="pv-bookings">
      <BookingCard
        icon={TrainFront}
        title={t.stops.out}
        note={day(outbound[out].start)}
        from={{
          time: formatClock(outbound[out].start, locale),
          place: t.places.home,
        }}
        to={{
          time: formatClock(outbound[out].end, locale),
          place: t.places.away,
        }}
        number={t.numbers.out}
        facts={[
          [t.train, t.trains[out]],
          [t.seat, t.seats.out],
        ]}
        price={money.write(t.prices[out])}
      />
      <BookingCard
        icon={Hotel}
        title={t.hotels[hotel].name}
        note={
          <span className="pv-facts">
            <span>{day(tripDays[0].getTime())}</span> <span>{t.nights}</span>
          </span>
        }
        state={isChanged ? "cancelled" : "booked"}
        number={t.numbers.hotels[hotel]}
        price={money.write(t.prices[hotel])}
      />
      <BookingCard
        icon={TrainFront}
        title={t.stops.back}
        note={day(home.start)}
        from={{ time: formatClock(home.start, locale), place: t.places.away }}
        to={{ time: formatClock(home.end, locale), place: t.places.home }}
        number={isChanged ? t.numbers.changed : t.numbers.back}
        facts={[
          [t.train, t.trains[back]],
          [t.seat, t.seats.back],
        ]}
        price={money.write(t.prices[back])}
      />
      <div className="pv-bookings__foot">
        {kept === true && state === "idle" ? (
          <span className="pv-work__done">
            <DrawnCheck size={16} />
            {t.inCalendar}
          </span>
        ) : (
          <FeedbackButton
            tone="quiet"
            leading={<Icon icon={CalendarPlus} />}
            feedback={state}
            onClick={() =>
              void run(async () => {
                await new Promise((done) => setTimeout(done, enteringMs));
                onKeep(true);
              })
            }
          >
            {t.toCalendar}
          </FeedbackButton>
        )}
      </div>
    </div>
  );
}
