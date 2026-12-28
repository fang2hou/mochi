"use client";

import type { ComponentProps } from "react";
import { formatMoney } from "./money-format";
import { classes } from "./part";
import { TextMorph } from "./text-morph";
import { useUiLocale, useUiText } from "./ui-text";
import "./price.css";

export interface PriceProps extends Omit<ComponentProps<"span">, "children"> {
  // In the currency, or as a text that is already written.
  readonly amount: number | string;
  // A code such as `JPY` or `EUR`.
  readonly currency?: string;
  readonly locale?: string;
  // What it was. It stands struck beside the new one, and not at all where the two are the same.
  readonly before?: number | string | undefined;
  // It is the least of several.
  readonly from?: boolean;
  // What one gets for it, as one says it after the amount: "per month", "per 100 g".
  readonly per?: string;
  readonly size?: "small" | "regular" | "large";
  readonly nowLabel?: string | undefined;
  readonly beforeLabel?: string | undefined;
  // With `{amount}` in the place of the amount.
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
  const short = [amount, before].every(
    (sum) => typeof sum !== "number" || Number.isInteger(sum),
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
  return (
    <span
      {...rest}
      className={classes(
        "ui-price ui-tabular",
        size !== "regular" && `ui-price--${size}`,
        className,
      )}
    >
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
      {per !== undefined && (
        <>
          {" "}
          <span className="ui-price__word">{per}</span>
        </>
      )}
    </span>
  );
}
