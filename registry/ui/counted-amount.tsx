"use client";

import { useRef } from "react";
import { formatMoney } from "./money-format";
import { classes } from "./part";
import { useUiLocale } from "./ui-text";
import { useCountUp } from "./use-count-up";

export interface CountedAmountProps {
  // A code such as `JPY` or `EUR`. Without it the figure is a plain count, such as points.
  readonly currency?: string;
  readonly locale?: string;
  readonly value: number;
  // As in `formatMoney`: a round sum without its cents.
  readonly short?: boolean;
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
