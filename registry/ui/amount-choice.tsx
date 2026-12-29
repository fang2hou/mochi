"use client";

import type { CSSProperties } from "react";
import { formatMoney } from "./money-format";
import { classes } from "./part";
import { RadioGroup, RadioTile } from "./radio-group";
import { useUiLocale } from "./ui-text";
import { useFormChoice } from "./use-form-value";

export interface AmountChoiceProps {
  readonly sums: readonly number[];
  readonly value?: number | undefined;
  readonly defaultValue?: number;
  readonly onValueChange?: (value: number) => void;
  // The name in a form.
  readonly name?: string;
  readonly required?: boolean;
  // A larger sum cannot be chosen.
  readonly most?: number;
  readonly disabled?: boolean | undefined;
  readonly currency: string;
  readonly locale?: string;
  readonly label: string;
  readonly className?: string;
  readonly style?: CSSProperties;
}

/** @deprecated Use `RadioGroup` of `radio-group`, with a `RadioTile` for each sum and `formatMoney`. */
export function AmountChoice({
  sums,
  value,
  defaultValue,
  onValueChange,
  name,
  required,
  most = Infinity,
  disabled = false,
  currency,
  locale: givenLocale,
  label,
  className,
  style,
}: AmountChoiceProps) {
  const locale = useUiLocale(givenLocale);
  const { group } = useFormChoice({ value, defaultValue, onValueChange });
  return (
    <RadioGroup<number | null>
      aria-label={label}
      className={classes("ui-amount-choice", className)}
      style={style}
      disabled={disabled}
      {...group}
      name={name}
      required={required}
    >
      {sums.map((sum) => (
        <RadioTile key={sum} value={sum} disabled={sum > most}>
          {formatMoney(sum, { currency, locale, short: true })}
        </RadioTile>
      ))}
    </RadioGroup>
  );
}
