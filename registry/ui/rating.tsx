"use client";

import { Radio as BaseRadio } from "@base-ui/react/radio";
import type { ComponentProps, CSSProperties } from "react";
import { type ByLanguage, textIn } from "./locale";
import { classes } from "./part";
import { pressClass } from "./press";
import { RadioGroup } from "./radio-group";
import { useUiLocale } from "./ui-text";
import { useFormChoice } from "./use-form-value";
import "./rating.css";

export interface RatingProps extends Omit<
  ComponentProps<"div">,
  "children" | "defaultValue"
> {
  /** The star rating from 1 to 5, supporting decimals for averages, or `null` when unrated. */
  readonly value?: number | null;
  /** The initial star rating, when uncontrolled. */
  readonly defaultValue?: number;
  /** The number of ratings submitted. When provided, displays the numeric average beside the stars. */
  readonly count?: number;
  /** Called with the selected star rating. Makes the stars interactive when provided, or when `name` is set. */
  readonly onValueChange?: (value: number) => void;
  /** Use `small` in a compact row, `regular` for display, or `large` for user input. */
  readonly size?: "small" | "regular" | "large";
  /** The accessible name of the item being rated. */
  readonly label?: string;
  /** The field name submitted with form data. */
  readonly name?: string;
  /** Requires a value before the form can be submitted. */
  readonly required?: boolean;
  /** Disables interaction and renders it in a muted state. */
  readonly disabled?: boolean;
  /** Formats the star rating for screen readers, such as “4.5 out of 5”. */
  readonly starsText?: (value: string) => string;
  /** Formats the rating count, such as “128 reviews”. */
  readonly countText?: (count: string) => string;
}

const most = 5;
const stars = [1, 2, 3, 4, 5] as const;

// On a grid of 24, as wide as high, with the round points of the icons.
const star =
  "M11.1 3.2a1 1 0 0 1 1.8 0l2.2 4.6a1 1 0 0 0 .8.55l5 .7a1 1 0 0 1 .55 1.7l-3.65 3.5a1 1 0 0 0-.3.9l.9 5a1 1 0 0 1-1.45 1.05l-4.5-2.4a1 1 0 0 0-.9 0l-4.5 2.4a1 1 0 0 1-1.45-1.05l.9-5a1 1 0 0 0-.3-.9L2.55 10.75a1 1 0 0 1 .55-1.7l5-.7a1 1 0 0 0 .8-.55Z";

const starsTexts: ByLanguage<(value: string) => string> = {
  ja: (value) => `5つ星のうち${value}`,
  zh: (value) => `${value}星（满分5星）`,
  "zh-Hant": (value) => `${value}顆星（滿分5顆星）`,
  ko: (value) => `별 5개 중 ${value}개`,
  fr: (value) => `${value} sur 5 étoiles`,
  en: (value) => `${value} out of 5 stars`,
};

const countTexts: ByLanguage<(count: string) => string> = {
  ja: (count) => `${count}件のレビュー`,
  zh: (count) => `${count}条评价`,
  "zh-Hant": (count) => `${count}則評價`,
  ko: (count) => `리뷰 ${count}개`,
  fr: (count) => `${count} avis`,
  en: (count) => (count === "1" ? "1 review" : `${count} reviews`),
};

// Stars, to read or to give.
export function Rating({
  value: givenValue,
  defaultValue,
  count,
  onValueChange,
  name,
  required,
  size,
  label,
  disabled,
  starsText,
  countText,
  className,
  ref,
  ...rest
}: RatingProps) {
  const isGiven = [onValueChange, name, required, defaultValue].some(
    (each) => each !== undefined,
  );
  const { chosen, group } = useFormChoice(
    { value: givenValue, defaultValue, onValueChange },
    ref,
  );
  const value = chosen ?? null;
  const locale = useUiLocale();
  const starsOf = starsText ?? textIn(starsTexts, locale);
  const countOf = countText ?? textIn(countTexts, locale);
  const drawnSize = size ?? (isGiven ? "large" : "regular");
  const root = classes(
    "ui-rating",
    drawnSize !== "regular" && `ui-rating--${drawnSize}`,
    className,
  );
  if (isGiven)
    return (
      <RadioGroup<number | null>
        aria-label={label}
        {...rest}
        className={classes("ui-rating--given", root)}
        name={name}
        disabled={disabled}
        required={required}
        {...group}
      >
        {stars.map((each) => (
          <BaseRadio.Root
            key={each}
            value={each}
            aria-label={starsOf(String(each))}
            className={`ui-rating__star ${pressClass}`}
            data-filled={(value !== null && each <= value) || undefined}
          >
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d={star} />
            </svg>
          </BaseRadio.Root>
        ))}
      </RadioGroup>
    );
  const shown = value ?? 0;
  const half = Math.round(shown * 2) / 2;
  const figure = shown.toLocaleString(locale, {
    minimumFractionDigits: count === undefined ? 0 : 1,
    maximumFractionDigits: 1,
  });
  const number = count?.toLocaleString(locale);
  const spoken = [
    label,
    value !== null && starsOf(figure),
    number !== undefined && countOf(number),
  ].filter(Boolean);
  return (
    <div {...rest} ref={ref} className={root}>
      <span className="ui-spoken">{spoken.join(", ")}</span>
      <span
        className="ui-rating__row"
        style={{ "--rated": half / most } as CSSProperties}
        aria-hidden
      >
        <Row />
        <Row isFilled />
      </span>
      {number !== undefined && (
        <span className="ui-rating__figures ui-tabular" aria-hidden>
          {value !== null && <strong>{figure}</strong>}
          <span>{number}</span>
        </span>
      )}
    </div>
  );
}

function Row({ isFilled = false }: { readonly isFilled?: boolean }) {
  return (
    <svg
      className={classes(
        "ui-rating__stars",
        isFilled && "ui-rating__stars--filled",
      )}
      viewBox="0 0 120 24"
    >
      {stars.map((each) => (
        <path
          key={each}
          d={star}
          transform={`translate(${(each - 1) * 24} 0)`}
        />
      ))}
    </svg>
  );
}
