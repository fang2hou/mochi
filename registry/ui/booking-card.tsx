"use client";

import type { LucideIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Badge } from "./badge";
import { CopyButton } from "./copy-button";
import { DrawnCheck } from "./feedback";
import { Icon } from "./icon";
import { classes } from "./part";
import { useUiText } from "./ui-text";
import "./booking-card.css";

export interface BookingPlace {
  readonly time: string;
  readonly place: string;
}

export interface BookingCardProps extends Omit<
  ComponentProps<"article">,
  "children" | "title"
> {
  /** The icon for the kind of booking, such as a bed or a train. */
  readonly icon: LucideIcon;
  /** What is booked, such as the name of the hotel or the train. */
  readonly title: string;
  /** A quiet line below the title, such as the room or the seat. */
  readonly note?: ReactNode;
  /** The price, as a text that is already written. */
  readonly price?: string;
  /** Where a journey begins, or the first day, with its time and place. Give it together with `to`. */
  readonly from?: BookingPlace;
  /** Where a journey ends, or the last day, with its time and place. Give it together with `from`. */
  readonly to?: BookingPlace;
  /** The number of the booking, below the seam, with a button that copies it. */
  readonly number?: string;
  /** What one shows at the door, below the seam, as pairs of name and value. */
  readonly facts?: readonly (readonly [name: string, value: string])[];
  /** Whether it is `booked`, `cancelled` or only `held`, which means set aside and not booked yet. */
  readonly state?: "booked" | "held" | "cancelled";
  /** Your own words for the name of the booking number. */
  readonly numberLabel?: string;
  /** Your own words for the state `booked`. */
  readonly bookedText?: string;
  /** Your own words for the state `held`. */
  readonly heldText?: string;
  /** Your own words for the state `cancelled`. */
  readonly cancelledText?: string;
}

// One thing that is booked, torn like a ticket: above the seam what it is, below it what one shows.
export function BookingCard({
  icon,
  title,
  note,
  price,
  from,
  to,
  number,
  facts = [],
  state = "booked",
  numberLabel,
  bookedText,
  heldText,
  cancelledText,
  className,
  ...rest
}: BookingCardProps) {
  const text = useUiText(
    {
      ja: {
        number: "予約番号",
        booked: "予約済み",
        held: "仮押さえ",
        cancelled: "キャンセル済み",
      },
      zh: {
        number: "预订编号",
        booked: "已预订",
        held: "已预留",
        cancelled: "已取消",
      },
      "zh-Hant": {
        number: "預訂編號",
        booked: "已預訂",
        held: "保留中",
        cancelled: "已取消",
      },
      ko: {
        number: "예약 번호",
        booked: "예약 완료",
        held: "임시 보류",
        cancelled: "취소됨",
      },
      fr: {
        number: "Référence",
        booked: "Réservé",
        held: "En option",
        cancelled: "Annulé",
      },
      en: {
        number: "Booking reference",
        booked: "Booked",
        held: "On hold",
        cancelled: "Canceled",
      },
    },
    {
      number: numberLabel,
      booked: bookedText,
      held: heldText,
      cancelled: cancelledText,
    },
  );
  const hasFacts = number !== undefined || facts.length > 0;
  return (
    <article
      aria-label={title}
      {...rest}
      className={classes("ui-booking-card", className)}
      data-state={state}
    >
      <div className="ui-booking-card__main">
        <div className="ui-booking-card__head">
          <Icon icon={icon} sign={note !== undefined} size={20} />
          <div className="ui-booking-card__words">
            <div className="ui-booking-card__lines ui-ink-box">
              <strong className="ui-booking-card__title">{title}</strong>
              {note !== undefined && (
                <span className="ui-booking-card__note">{note}</span>
              )}
            </div>
            {state === "booked" ? (
              <span className="ui-booking-card__booked">
                <DrawnCheck size={16} />
                {text.booked}
              </span>
            ) : (
              <Badge size="row" tone={state === "held" ? "warning" : "neutral"}>
                {text[state]}
              </Badge>
            )}
          </div>
        </div>
        {from !== undefined && to !== undefined && (
          <div className="ui-booking-card__way">
            <span className="ui-booking-card__place">
              <span className="ui-booking-card__time ui-tabular">
                {from.time}
              </span>{" "}
              <span>{from.place}</span>
            </span>{" "}
            <span className="ui-booking-card__path" aria-hidden />
            <span className="ui-booking-card__place">
              <span className="ui-booking-card__time ui-tabular">
                {to.time}
              </span>{" "}
              <span>{to.place}</span>
            </span>
          </div>
        )}
      </div>
      {(hasFacts || price !== undefined) && (
        <div className="ui-booking-card__stub">
          {hasFacts && (
            <dl className="ui-booking-card__facts">
              {number !== undefined && (
                <div>
                  <dt>{text.number}</dt>
                  <dd className="ui-booking-card__number ui-tabular">
                    {number}
                    {state !== "cancelled" && <CopyButton text={number} />}
                  </dd>
                </div>
              )}
              {facts.map(([name, value]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
          {price !== undefined && (
            <span className="ui-booking-card__price ui-tabular">{price}</span>
          )}
        </div>
      )}
    </article>
  );
}
