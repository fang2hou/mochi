"use client";

import type { ReactNode } from "react";
import { CountedAmount } from "./counted-amount";
import { Icon } from "./icon";
import { formatMoney } from "./money-format";
import { classes } from "./part";
import { MemberCardIcon } from "./payment-icons";
import { SmallMochi } from "./small-mochi";
import { TillCard, type TillCardProps } from "./till-card";
import { useUiLocale, useUiText } from "./ui-text";
import "./member-card.css";

const memberTexts = {
  ja: {
    points: "ポイント",
    balance: "残高",
    worth: "{amount}相当",
    next: "{name}まであと{left}",
    stamps: "スタンプ{of}個中{got}個",
  },
  zh: {
    points: "积分",
    balance: "余额",
    worth: "价值 {amount}",
    next: "距{name}还差 {left}",
    stamps: "已集 {got} 个章，共 {of} 个",
  },
  "zh-Hant": {
    points: "點數",
    balance: "餘額",
    worth: "價值 {amount}",
    next: "還差 {left}升為{name}",
    stamps: "已蓋 {got} 個章，共 {of} 個",
  },
  ko: {
    points: "포인트",
    balance: "잔액",
    worth: "{amount} 상당",
    next: "{name}까지 {left}",
    stamps: "스탬프 {of}개 중 {got}개",
  },
  fr: {
    points: "Points",
    balance: "Solde",
    worth: "soit {amount}",
    next: "{left} avant {name}",
    stamps: "{got} tampons sur {of}",
  },
  en: {
    points: "Points",
    balance: "Balance",
    worth: "worth {amount}",
    next: "{left} to {name}",
    stamps: "{got} of {of} stamps",
  },
};

export interface MemberCardProps extends Omit<TillCardProps, "children"> {
  /** The name of the programme or the shop. */
  readonly name: string;
  /** The sign of the programme, or an `Icon` of what the shop sells. */
  readonly mark?: ReactNode;
  /** The whole mark of a programme whose sign is its name. It stands in place of `name` and `mark`. */
  readonly wordmark?: ReactNode;
  /** The ground of the card: a `CardPattern`, an element, or the address of a picture, which is toned down. */
  readonly background?: ReactNode;
  /** The level of the member, such as “Gold”. */
  readonly level?: ReactNode;
  /** The points on the card, or whatever is counted, such as visits; then name it with `pointsLabel` and `unit`. */
  readonly points?: number;
  /** What is counted, after the figure, such as “points”. */
  readonly unit?: string;
  /** The money on the card, in place of `points`. */
  readonly balance?: number;
  /** What the points are worth in a shop, in the money of `currency`. */
  readonly worth?: number;
  /** The currency as a code such as `JPY` or `EUR`. */
  readonly currency?: string;
  /** The language to write in, as a tag such as `en-GB`. Without it that of the page holds. */
  readonly locale?: string;
  /** The next level: its `name`, what is `left` in words, and the `share` reached from 0 to 1. */
  readonly next?: {
    readonly name: string;
    // What is still missing, in words with its unit.
    readonly left: string;
    // From 0 to 1.
    readonly share: number;
  };
  /** The stamps collected (`got`) out of those needed (`of`). */
  readonly stamps?: { readonly got: number; readonly of: number };
  /** The line at the foot, such as a reward or when points expire. */
  readonly note?: ReactNode;
  /** Your own words for the name of the points. */
  readonly pointsLabel?: string;
  /** Your own words for the name of the money on the card. */
  readonly balanceLabel?: string;
  /** Your own words for what the points are worth, with `{amount}` in the place of the sum. */
  readonly worthLabel?: string;
  /** Your own words for the way to the next level, with `{left}` and `{name}` in it. */
  readonly nextLabel?: string;
  /** Your own words for the stamps for a screen reader, with `{got}` and `{of}` in it. */
  readonly stampsLabel?: string;
}

// A card of a programme or of one shop, with whatever of it there is: points, a level, stamps to collect.
export function MemberCard({
  name,
  mark,
  wordmark,
  background,
  level,
  points,
  unit,
  balance,
  worth,
  currency = "JPY",
  locale: givenLocale,
  next,
  stamps,
  note,
  pointsLabel,
  balanceLabel,
  worthLabel,
  nextLabel,
  stampsLabel,
  className,
  ...rest
}: MemberCardProps) {
  const locale = useUiLocale(givenLocale);
  const words = useUiText(
    memberTexts,
    {
      points: pointsLabel,
      balance: balanceLabel ?? pointsLabel,
      worth: worthLabel,
      next: nextLabel,
      stamps: stampsLabel,
    },
    givenLocale,
  );
  const figure = balance ?? points;
  const grows = background === undefined && stamps === undefined;
  return (
    <TillCard
      {...rest}
      className={classes(
        "ui-member-card",
        grows && "ui-member-card--grows",
        className,
      )}
    >
      {background !== undefined && (
        <span className="ui-member-card__background">
          {typeof background === "string" ? (
            <img alt="" src={background} draggable={false} />
          ) : (
            background
          )}
        </span>
      )}
      <span
        className="ui-member-card__mark"
        data-form={wordmark === undefined ? undefined : "word"}
        data-head
      >
        {wordmark ?? mark ?? <Icon icon={MemberCardIcon} size={24} />}
      </span>
      <span className="ui-member-card__head" data-head>
        <span
          className={classes(
            "ui-member-card__name",
            wordmark !== undefined && "ui-spoken",
          )}
        >
          {name}
        </span>
        {level !== undefined && (
          <span className="ui-member-card__level">{level}</span>
        )}
      </span>
      {figure !== undefined && (
        <span className="ui-member-card__points">
          <span className="ui-member-card__label">
            {balance === undefined ? words.points : words.balance}
          </span>
          <span className="ui-member-card__sum">
            <CountedAmount
              className="ui-member-card__figure"
              value={figure}
              locale={locale}
              {...(balance !== undefined && {
                currency,
                short: Number.isInteger(balance),
              })}
            />
            {unit !== undefined && (
              <span className="ui-member-card__unit">{unit}</span>
            )}
          </span>
          {worth !== undefined && (
            <span className="ui-member-card__worth ui-tabular">
              {words.worth.replace(
                "{amount}",
                formatMoney(worth, { currency, locale }),
              )}
            </span>
          )}
        </span>
      )}
      {stamps !== undefined && (
        <span
          role="img"
          aria-label={words.stamps
            .replace("{got}", String(stamps.got))
            .replace("{of}", String(stamps.of))}
          className="ui-member-card__stamps"
        >
          {Array.from({ length: stamps.of }, (_, place) => (
            <span
              key={place}
              className="ui-member-card__stamp"
              data-got={place < stamps.got || undefined}
            >
              <SmallMochi />
            </span>
          ))}
        </span>
      )}
      {(next !== undefined || note !== undefined) && (
        <span className="ui-member-card__foot">
          {next !== undefined && (
            <span className="ui-member-card__track">
              <span
                style={{
                  translate: `${(Math.min(1, Math.max(0, next.share)) - 1) * 100}% 0`,
                }}
              />
            </span>
          )}
          <span className="ui-member-card__note">
            {note ??
              words.next
                .replace("{left}", next?.left ?? "")
                .replace("{name}", next?.name ?? "")}
          </span>
        </span>
      )}
    </TillCard>
  );
}
