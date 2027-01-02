"use client";

import { useRef } from "react";
import { formatMoney } from "./money-format";
import { classes } from "./part";
import { useUiLocale } from "./ui-text";
import { useCountUp } from "./use-count-up";

export interface CountedAmountProps {
  /** A code such as `JPY` or `EUR`. Without it the figure is a plain count, such as points. */
  readonly currency?: string;
  /** The language to write in, as a tag such as `en-GB`. Without it that of the page holds. */
  readonly locale?: string;
  /** The amount. When it changes, the figure counts to it. */
  readonly value: number;
  /** Leaves out the cents of a round sum, as in `formatMoney`. */
  readonly short?: boolean;
  /** Adds classes to its outermost element. */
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
