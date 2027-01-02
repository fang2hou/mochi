"use client";

import { useRef } from "react";
import { formatMoney } from "./money-format";
import { classes } from "./part";
import { useUiLocale } from "./ui-text";
import { useCountUp } from "./use-count-up";

export interface CountedAmountProps {
  /** ISO 4217 currency code such as `JPY` or `EUR`. Defaults to formatting as a plain number, such as points. */
  readonly currency?: string;
  /** The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale. */
  readonly locale?: string;
  /** Numeric amount; updates animate smoothly from the previous value. */
  readonly value: number;
  /** Omits trailing zero decimals on whole currency amounts, matching `formatMoney`. */
  readonly short?: boolean;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
}

// A sum of money, or a count, that goes to its new value through those between them.
export function CountedAmount({
  value,
  short = false,
  currency,
  locale: givenLocale,
  className,
}: CountedAmountProps) {
  const locale = useUiLocale(givenLocale);
  const figure = useRef<HTMLSpanElement>(null);
  const cents = Number.isInteger(value) ? 0 : 2;
  const write = (sum: number) => {
    if (currency === undefined) return Math.round(sum).toLocaleString(locale);
    return formatMoney(cents === 0 ? sum : Number(sum.toFixed(2)), {
      currency,
      locale,
      short,
    });
  };
  useCountUp(figure, value, write);
  const text = write(value);
  return (
    <span className={classes("ui-tabular", className)}>
      <span key={text} className="ui-spoken">
        {text}
      </span>
      <span ref={figure} aria-hidden>
        {text}
      </span>
    </span>
  );
}
