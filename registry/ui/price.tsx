"use client";

import type { ComponentProps } from "react";
import { formatMoney } from "./money-format";
import { classes } from "./part";
import { TextMorph } from "./text-morph";
import { useUiLocale, useUiText } from "./ui-text";
import "./price.css";

export interface PriceProps extends Omit<ComponentProps<"span">, "children"> {
  /** The price as a numeric value in `currency`, or as a preformatted string. */
  readonly amount: number | string;
  /** The ISO currency code, such as `JPY` or `EUR`. */
  readonly currency?: string;
  /** The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale. */
  readonly locale?: string;
  /** The previous price, shown struck through beside the current one. Hidden when both prices match. */
  readonly before?: number | string | undefined;
  /** Indicates that this is the lowest of several prices. */
  readonly from?: boolean;
  /** The unit shown after the amount, such as “per month” or “per 100 g”. */
  readonly per?: string;
  /** Use `large` for a main page price, `regular` on a card, or `small` in a row. */
  readonly size?: "small" | "regular" | "large";
  /** All prices it shows in turn, such as one for each billing period. Reserves the height of the tallest. */
  readonly variants?: readonly Pick<PriceProps, "amount" | "before">[];
  /** Overrides the default text for the current price. Read by screen readers. */
  readonly nowLabel?: string | undefined;
  /** Overrides the default text for the previous price. Read by screen readers. */
  readonly beforeLabel?: string | undefined;
  /** Overrides the default text for a starting price, with `{amount}` as the placeholder. */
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
