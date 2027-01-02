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
  /** The loyalty program or store name. */
  readonly name: string;
  /** The program logo or an `Icon` representing the store. */
  readonly mark?: ReactNode;
  /** Full brand wordmark rendered in place of both `name` and `mark`. */
  readonly wordmark?: ReactNode;
  /** Card background: a `CardPattern`, a custom element, or an image URL (automatically dimmed for legibility). */
  readonly background?: ReactNode;
  /** The member's tier name, such as “Gold”. */
  readonly level?: ReactNode;
  /** The point balance or other tracked count such as visits, paired with `pointsLabel` and `unit`. */
  readonly points?: number;
  /** Unit shown after the count, such as “points”. */
  readonly unit?: string;
  /** Monetary balance displayed on the card instead of `points`. */
  readonly balance?: number;
  /** Cash value of the points in the specified `currency`. */
  readonly worth?: number;
  /** The ISO currency code, such as `JPY` or `EUR`. */
  readonly currency?: string;
  /** The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale. */
  readonly locale?: string;
  /** Next tier progress: target tier `name`, remaining amount `left` in words, and progress `share` from 0 to 1. */
  readonly next?: {
    readonly name: string;
    // What is still missing, in words with its unit.
    readonly left: string;
    // From 0 to 1.
    readonly share: number;
  };
  /** Stamp card progress, with stamps earned (`got`) out of the required total (`of`). */
  readonly stamps?: { readonly got: number; readonly of: number };
  /** Footer note, such as an available reward or point expiration date. */
  readonly note?: ReactNode;
  /** Overrides the default text for the points heading. */
  readonly pointsLabel?: string;
  /** Overrides the default text for the card balance heading. */
  readonly balanceLabel?: string;
  /** Overrides the default text for the cash value of points, using `{amount}` for the sum. */
  readonly worthLabel?: string;
  /** Overrides the default text for next-tier progress, using `{left}` and `{name}`. */
  readonly nextLabel?: string;
  /** Overrides the default text for the accessible stamp count, using `{got}` and `{of}`. */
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
