"use client";

import type { CSSProperties } from "react";
import { formatMoney } from "./money-format";
import { classes } from "./part";
import { RadioGroup, RadioTile } from "./radio-group";
import { useUiLocale } from "./ui-text";
import "./amount-choice.css";

export interface AmountChoiceProps {
  readonly sums: readonly number[];
  readonly value: number | undefined;
  readonly onValueChange: (value: number) => void;
  // A larger sum cannot be chosen.
  readonly most?: number;
  readonly disabled?: boolean | undefined;
  readonly currency: string;
  readonly locale?: string;
  readonly label: string;
  readonly className?: string;
  readonly style?: CSSProperties;
}

// Round sums of money to choose one from.
export function AmountChoice({
  sums,
  value,
  onValueChange,
  most = Infinity,
  disabled = false,
  currency,
  locale: givenLocale,
  label,
  className,
  style,
}: AmountChoiceProps) {
  const locale = useUiLocale(givenLocale);
  return (
    <RadioGroup<number | null>
      aria-label={label}
      className={classes("ui-amount-choice", className)}
      style={style}
      disabled={disabled}
      value={value ?? null}
      onValueChange={(next) => {
        if (next !== null) onValueChange(next);
      }}
    >
      {sums.map((sum) => (
        <RadioTile
          key={sum}
          value={sum}
          disabled={disabled || sum > most}
          className="ui-amount-choice__sum"
        >
          {formatMoney(sum, { currency, locale, short: true })}
        </RadioTile>
      ))}
    </RadioGroup>
  );
}
