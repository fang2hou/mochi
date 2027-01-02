"use client";

import type { ComponentProps, ReactNode } from "react";
import { classes } from "./part";
import { Price } from "./price";
import { TextMorph } from "./text-morph";
import { useUiText } from "./ui-text";
import "./order-summary.css";

export interface OrderItem {
  readonly id: string;
  readonly name: string;
  // Colour, size, how many.
  readonly note?: ReactNode;
  readonly picture?: ReactNode;
  readonly amount: string;
}

export interface OrderSummaryProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  /** What is bought, each with its name, its amount and, if you like, a note and a picture. */
  readonly items: readonly OrderItem[];
  /** What is added and what comes off, as pairs of name and amount. */
  readonly parts?: readonly (readonly [name: string, amount: string])[];
  /** The total, as a text that is already written. */
  readonly total: string;
  /** The total before something changed. It stands struck beside the new one. */
  readonly before?: string;
  /** Below the total, such as the points that come back later. */
  readonly note?: ReactNode;
  /** Your own words for the name of the total. */
  readonly totalLabel?: string;
  /** Your own words for the former total, for a screen reader. */
  readonly beforeLabel?: string;
}

// What is bought and every part of its sum, with the total as the one figure that stands out.
export function OrderSummary({
  items,
  parts = [],
  total,
  before,
  note,
  totalLabel,
  beforeLabel,
  className,
  ...rest
}: OrderSummaryProps) {
  const text = useUiText(
    {
      ja: { total: "合計", now: "現在", before: "変更前" },
      zh: { total: "合计", now: "当前", before: "原合计" },
      "zh-Hant": { total: "合計", now: "目前", before: "原合計" },
      ko: { total: "합계", now: "현재", before: "변경 전" },
      fr: { total: "Total", now: "Actuel", before: "Avant" },
      en: { total: "Total", now: "Now", before: "Before" },
    },
    { total: totalLabel, before: beforeLabel },
  );
  return (
    <div {...rest} className={classes("ui-order-summary", className)}>
      <ul className="ui-order-summary__items">
        {items.map((item) => (
          <li key={item.id}>
            {item.picture !== undefined && (
              <span className="ui-order-summary__picture" aria-hidden>
                {item.picture}
              </span>
            )}
            <span className="ui-order-summary__lines ui-ink-box">
              <strong>{item.name}</strong>
              {item.note !== undefined && (
                <span className="ui-order-summary__note">{item.note}</span>
              )}
            </span>
            <TextMorph
              className="ui-order-summary__amount"
              text={item.amount}
            />
          </li>
        ))}
      </ul>
      <dl className="ui-order-summary__parts">
        {parts.map(([name, amount]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>
              <TextMorph text={amount} />
            </dd>
          </div>
        ))}
        <div className="ui-order-summary__total">
          <dt>{text.total}</dt>
          <dd>
            <Price
              className="ui-order-summary__sum"
              amount={total}
              before={before}
              nowLabel={text.now}
              beforeLabel={text.before}
            />
          </dd>
        </div>
      </dl>
      {note !== undefined && <p className="ui-order-summary__note">{note}</p>}
    </div>
  );
}
