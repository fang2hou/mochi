"use client";

import type { ComponentProps } from "react";
import { formatMoney } from "./money-format";
import { classes } from "./part";
import { TextMorph } from "./text-morph";
import { useUiLocale, useUiText } from "./ui-text";
import "./price.css";

export interface PriceProps extends Omit<ComponentProps<"span">, "children"> {
  /** The price as a number in the `currency`, or as a text that is already written. */
  readonly amount: number | string;
  /** The currency as a code such as `JPY` or `EUR`. */
  readonly currency?: string;
  /** The language to write in, as a tag such as `en-GB`. Without it that of the page holds. */
  readonly locale?: string;
  /** The former price, which stands struck beside the new one. Nothing is shown where the two are the same. */
  readonly before?: number | string | undefined;
  /** Says that it is the lowest of several prices. */
  readonly from?: boolean;
  /** What one gets for it, after the amount: “per month”, “per 100 g”. */
  readonly per?: string;
  /** `large` for the price of a page, `regular` for a card, `small` for a row. */
  readonly size?: "small" | "regular" | "large";
  /** Every price it shows in turn, as with a switch of the period. It keeps the height of the tallest. */
  readonly variants?: readonly Pick<PriceProps, "amount" | "before">[];
  /** Your own words for the price of now, for a screen reader. */
  readonly nowLabel?: string | undefined;
  /** Your own words for the former price, for a screen reader. */
  readonly beforeLabel?: string | undefined;
  /** Your own words for a lowest price, with `{amount}` in the place of the amount. */
  readonly fromText?: string;
}

// What something costs, with what it was before.
export function Price({
  amount,
  currency,
  locale: givenLocale,
  before,
  from = false,
  per,
  size = "regular",
  variants,
  nowLabel,
  beforeLabel,
  fromText,
  className,
  ...rest
}: PriceProps) {
  const locale = useUiLocale(givenLocale);
  const text = useUiText(
    {
      ja: { now: "セール価格", before: "通常価格", from: "{amount}から" },
      zh: { now: "折扣价", before: "原价", from: "{amount}起" },
      "zh-Hant": { now: "優惠價", before: "原價", from: "{amount}起" },
      ko: { now: "할인가", before: "정가", from: "{amount}부터" },
      fr: {
        now: "Prix réduit",
        before: "Prix d’origine",
        from: "À partir de {amount}",
      },
      en: { now: "Sale price", before: "Regular price", from: "From {amount}" },
    },
    { now: nowLabel, before: beforeLabel, from: fromText },
  );
  const short = [{ amount, before }, ...(variants ?? [])].every((each) =>
    [each.amount, each.before].every(
      (sum) => typeof sum !== "number" || Number.isInteger(sum),
    ),
  );
  const write = (sum: number | string) => {
    if (typeof sum === "string") return sum;
    return currency === undefined
      ? sum.toLocaleString(locale)
      : formatMoney(sum, { currency, locale, short });
  };
  const now = write(amount);
  const earlier = before === undefined ? now : write(before);
  const hasFallen = earlier !== now;
  const [ahead = "", behind = ""] = from ? text.from.split("{amount}") : [];
  const sums = (
    <>
      <span className="ui-price__now">
        {hasFallen && <span className="ui-spoken">{text.now} </span>}
        {ahead !== "" && <span className="ui-price__word">{ahead}</span>}
        <TextMorph className="ui-price__amount" text={now} />
        {behind !== "" && <span className="ui-price__word">{behind}</span>}
      </span>
      {hasFallen && (
        <>
          {" "}
          <span className="ui-price__earlier">
            <span className="ui-spoken">{text.before} </span>
            <s>{earlier}</s>
          </span>
        </>
      )}
    </>
  );
  return (
    <span
      {...rest}
      className={classes(
        "ui-price ui-tabular",
        size !== "regular" && `ui-price--${size}`,
        className,
      )}
    >
      {variants === undefined ? (
        sums
      ) : (
        <span className="ui-price__variants">
          <span>{sums}</span>
          {variants.map((each) => {
            const own = write(each.amount);
            const former = each.before === undefined ? own : write(each.before);
            return (
              <span key={`${own} ${former}`} aria-hidden>
                <span className="ui-price__now">
                  <span className="ui-price__word">{ahead}</span>
                  <span className="ui-price__amount">{own}</span>
                  <span className="ui-price__word">{behind}</span>
                </span>
                {former !== own && (
                  <span className="ui-price__earlier">{former}</span>
                )}
              </span>
            );
          })}
        </span>
      )}
      {per !== undefined && (
        <>
          {" "}
          <span className="ui-price__word ui-price__per">{per}</span>
        </>
      )}
    </span>
  );
}
