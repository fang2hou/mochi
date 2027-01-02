"use client";

import {
  ArrowRight,
  type LucideIcon,
  Plus,
  ShoppingBag,
  TrainFront,
} from "lucide-react";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { CardFace, type CardFaceProps, type CardLook } from "./card-face";
import { Icon } from "./icon";
import { List, ListItem, ListRow } from "./list";
import { CountedAmount } from "./counted-amount";
import { formatMoney } from "./money-format";
import { classes } from "./part";
import { RadioGroup, RadioTile } from "./radio-group";
import { SmallMochi } from "./small-mochi";
import { TextMorph } from "./text-morph";
import { formatDate } from "./time-format";
import { useUiLocale, useUiText } from "./ui-text";
import { useTimeZone } from "./use-time-zone";
import "./transit-card.css";

const transitTexts = {
  ja: {
    name: "交通系ICカード",
    balance: "残高",
    riding: "乗車中",
    topUp: "チャージ",
    after: "チャージ後の残高",
    sums: "チャージ金額",
    trips: "利用履歴",
  },
  zh: {
    name: "交通卡",
    balance: "余额",
    riding: "行程中",
    topUp: "充值",
    after: "充值后余额",
    sums: "充值金额",
    trips: "最近行程",
  },
  "zh-Hant": {
    name: "交通卡",
    balance: "餘額",
    riding: "搭乘中",
    topUp: "加值",
    after: "加值後餘額",
    sums: "加值金額",
    trips: "近期搭乘紀錄",
  },
  ko: {
    name: "교통카드",
    balance: "잔액",
    riding: "이동 중",
    topUp: "충전",
    after: "충전 후 잔액",
    sums: "충전 금액",
    trips: "이용 내역",
  },
  fr: {
    name: "Carte de transport",
    balance: "Solde",
    riding: "Trajet en cours",
    topUp: "Rechargement",
    after: "Solde après rechargement",
    sums: "Montant à recharger",
    trips: "Derniers trajets",
  },
  en: {
    name: "Transit card",
    balance: "Balance",
    riding: "Trip in progress",
    topUp: "Top-up",
    after: "Balance after top-up",
    sums: "Top-up amount",
    trips: "Recent trips",
  },
};

export interface TransitMoney {
  /** The ISO currency code, such as `JPY` or `EUR`. */
  readonly currency: string;
  /** The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale. */
  readonly locale?: string;
}

export interface TransitTrip {
  readonly from: string;
  // Not there yet as long as one is on the way.
  readonly to?: string;
}

export interface TransitCardProps
  extends
    Omit<CardFaceProps, "back" | "turned" | "children" | "size">,
    CardLook,
    TransitMoney {
  /** The current stored-value balance on the card. */
  readonly balance: number;
  /** An active or recent ride on the card's line, from boarding station to exit station. */
  readonly trip?: TransitTrip;
  /** The display name of the transit card. */
  readonly name?: string;
  /** The logo or emblem of the card issuer. */
  readonly mark?: ReactNode;
  /** Overrides the default text for the balance label. */
  readonly balanceLabel?: string;
  /** Overrides the default text for the in-transit status. */
  readonly ridingLabel?: string;
}

export function TransitCard({
  balance,
  currency,
  locale,
  trip,
  name,
  mark,
  color,
  className,
  balanceLabel,
  ridingLabel,
  ...rest
}: TransitCardProps) {
  const words = useUiText(
    transitTexts,
    { name, balance: balanceLabel, riding: ridingLabel },
    locale,
  );
  const state =
    trip === undefined ? "resting" : trip.to === undefined ? "riding" : "there";
  return (
    <CardFace
      {...rest}
      {...(color !== undefined && { color })}
      className={classes("ui-transit-card", className)}
      data-state={state}
    >
      <span className="ui-transit-card__head">
        {mark ?? <Icon icon={TrainFront} size={20} />}
        <span className="ui-transit-card__name">{words.name}</span>
      </span>
      <span className="ui-transit-card__balance">
        <span className="ui-transit-card__label ui-chrome">
          {words.balance}
        </span>
        <CountedAmount
          className="ui-transit-card__amount"
          value={balance}
          currency={currency}
          {...(locale !== undefined && { locale })}
        />
      </span>
      <span className="ui-transit-card__line">
        <span className="ui-transit-card__way" />
        <span className="ui-transit-card__stop" data-stop="from" />
        <span className="ui-transit-card__stop" data-stop="to" />
        <SmallMochi className="ui-transit-card__rider" />
      </span>
      <span className="ui-transit-card__station" data-stop="from">
        <TextMorph text={trip?.from ?? ""} />
      </span>
      <span className="ui-transit-card__station" data-stop="to">
        <TextMorph text={trip === undefined ? "" : (trip.to ?? words.riding)} />
      </span>
    </CardFace>
  );
}

export interface TransitEntry {
  readonly id: string;
  readonly kind: "ride" | "top-up" | "shop";
  // For a ride where it began; for the others the name of the place.
  readonly from?: string;
  readonly to?: string;
  // In milliseconds.
  readonly at: number;
  // Below zero for what was paid.
  readonly amount: number;
}

const kindIcons: Readonly<Record<TransitEntry["kind"], LucideIcon>> = {
  ride: TrainFront,
  "top-up": Plus,
  shop: ShoppingBag,
};

export interface TransitTripsProps extends TransitMoney {
  /** Rides and top-ups ordered newest first, each with its timestamp and amount. */
  readonly entries: readonly TransitEntry[];
  /** The time zone, such as `Asia/Tokyo`. Defaults to the reader's own, which is unknown during server rendering. */
  readonly timeZone?: string;
  /** Overrides the default heading above the trip history. */
  readonly label?: string;
  /** Overrides the default text for a top-up entry. */
  readonly topUpLabel?: string;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** Inline styles applied to the root element. */
  readonly style?: CSSProperties;
}

export function TransitTrips({
  entries,
  currency,
  locale: givenLocale,
  label,
  topUpLabel,
  timeZone: givenZone,
  className,
  style,
}: TransitTripsProps) {
  const { timeZone, waits } = useTimeZone(givenZone);
  const locale = useUiLocale(givenLocale);
  const words = useUiText(
    transitTexts,
    { trips: label, topUp: topUpLabel },
    givenLocale,
  );
  return (
    <List
      aria-label={words.trips}
      className={classes("ui-transit-trips", className)}
      style={style}
    >
      {entries.map(({ id, kind, from, to, at, amount }) => (
        <ListItem key={id}>
          <ListRow render={<div />}>
            <span className="ui-transit-trips__kind">
              <Icon icon={kindIcons[kind]} sign />
            </span>
            <span className="ui-transit-trips__text ui-ink-box">
              <span className="ui-transit-trips__way">
                {kind === "top-up" && from === undefined ? words.topUp : from}
                {to !== undefined && (
                  <>
                    <Icon icon={ArrowRight} size={14} />
                    <span className="ui-spoken">→</span>
                    {to}
                  </>
                )}
              </span>
              <span
                className="ui-transit-trips__date ui-local-time"
                data-waits={waits}
              >
                {formatDate(at, locale, { timeZone })}
              </span>
            </span>
            <span
              className="ui-transit-trips__amount ui-tabular"
              data-in={amount > 0 || undefined}
            >
              {formatMoney(amount, { currency, locale, signed: true })}
            </span>
          </ListRow>
        </ListItem>
      ))}
    </List>
  );
}

export interface TransitTopUpProps
  extends Omit<ComponentProps<"div">, "onChange">, TransitMoney {
  /** Preset top-up amounts to choose from. */
  readonly sums: readonly number[];
  /** The selected top-up amount. */
  readonly value: number;
  /** Called with the newly selected top-up amount. */
  readonly onValueChange: (value: number) => void;
  /** The card balance prior to topping up. */
  readonly balance: number;
  /** The maximum allowed balance on the card; amounts exceeding this limit are disabled. */
  readonly most?: number;
  /** Disables interaction and renders it in a muted state. */
  readonly disabled?: boolean;
  /** Overrides the default text for the top-up amount options. */
  readonly sumsLabel?: string;
  /** Overrides the default text for the resulting balance after top-up. */
  readonly afterLabel?: string;
}

// The sums to choose from, and what the card will hold. The button that pays stands below as `children`.
export function TransitTopUp({
  sums,
  value,
  onValueChange,
  balance,
  most = Infinity,
  disabled,
  currency,
  locale: givenLocale,
  sumsLabel,
  afterLabel,
  className,
  children,
  ...rest
}: TransitTopUpProps) {
  const locale = useUiLocale(givenLocale);
  const words = useUiText(
    transitTexts,
    { sums: sumsLabel, after: afterLabel },
    givenLocale,
  );
  return (
    <div {...rest} className={classes("ui-transit-top-up", className)}>
      <RadioGroup
        aria-label={words.sums}
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
      >
        {sums.map((sum) => (
          <RadioTile key={sum} value={sum} disabled={sum > most - balance}>
            {formatMoney(sum, { currency, locale, short: true })}
          </RadioTile>
        ))}
      </RadioGroup>
      <p className="ui-transit-top-up__after">
        <span>{words.after}</span>
        <strong>
          <TextMorph
            className="ui-tabular"
            text={formatMoney(balance + value, { currency, locale })}
          />
        </strong>
      </p>
      {children}
    </div>
  );
}
