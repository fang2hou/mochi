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
  /** An icon representing the booking type, such as lodging or rail. */
  readonly icon: LucideIcon;
  /** The primary booking subject, such as the hotel or train name. */
  readonly title: string;
  /** Secondary details below the title, such as room type or seat assignment. */
  readonly note?: ReactNode;
  /** The pre-formatted price string. */
  readonly price?: string;
  /** Origin or check-in details including time and location; pair with `to`. */
  readonly from?: BookingPlace;
  /** Destination or check-out details including time and location; pair with `from`. */
  readonly to?: BookingPlace;
  /** The confirmation number displayed below the divider with a copy button. */
  readonly number?: string;
  /** Key-value details needed at check-in or boarding, shown below the divider. */
  readonly facts?: readonly (readonly [name: string, value: string])[];
  /** The reservation status: `booked`, `cancelled`, or `held` for a temporary unconfirmed hold. */
  readonly state?: "booked" | "held" | "cancelled";
  /** Overrides the default text for the confirmation number label. */
  readonly numberLabel?: string;
  /** Overrides the default text for the `booked` status. */
  readonly bookedText?: string;
  /** Overrides the default text for the `held` status. */
  readonly heldText?: string;
  /** Overrides the default text for the `cancelled` status. */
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
