"use client";

import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { Check } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "./icon";
import { classes } from "./part";
import { pressClass } from "./press";
import { useUiText } from "./ui-text";
import { useFormValue } from "./use-form-value";
import "./radio-group.css";

export interface RadioGroupProps<Value> extends Omit<
  BaseRadioGroup.Props<Value>,
  "className"
> {
  readonly className?: string;
}

export function RadioGroup<Value>({
  value,
  defaultValue,
  onValueChange,
  className,
  ref,
  ...rest
}: RadioGroupProps<Value>) {
  const [chosen, change, hold] = useFormValue(
    { value, defaultValue: defaultValue ?? (null as Value), onValueChange },
    ref,
  );
  return (
    <BaseRadioGroup<Value>
      ref={hold}
      className={classes("ui-radio-group", className)}
      value={chosen}
      onValueChange={change}
      {...rest}
    />
  );
}

export interface RadioProps extends Omit<
  ComponentProps<typeof BaseRadio.Root>,
  "className"
> {
  // Its name where no visible text stands beside it in a `FormControlLabel`.
  readonly label?: string;
  readonly className?: string;
}

export function Radio({ label, className, ...rest }: RadioProps) {
  return (
    <BaseRadio.Root
      aria-label={label}
      className={classes("ui-radio", pressClass, className)}
      {...rest}
    />
  );
}

export interface RadioTileProps extends Omit<
  ComponentProps<typeof BaseRadio.Root>,
  "className"
> {
  // Its name, in a word or two: a size, a colour, a time.
  readonly children: ReactNode;
  // What it looks like, as a CSS background: a colour, a gradient or a picture. The name beside it says it in words.
  readonly swatch?: string;
  readonly note?: ReactNode;
  // It cannot be had any more. A text says so in place of the note: "Back in May".
  readonly gone?: boolean | string;
  readonly goneText?: string;
  readonly className?: string;
}

// One of several short choices, all in view, side by side in a `RadioGroup`.
export function RadioTile({
  children,
  swatch,
  note,
  gone = false,
  goneText,
  disabled,
  className,
  ...rest
}: RadioTileProps) {
  const text = useUiText(
    {
      ja: { gone: "売り切れ" },
      zh: { gone: "已售罄" },
      "zh-Hant": { gone: "已售完" },
      ko: { gone: "품절" },
      fr: { gone: "Épuisé" },
      en: { gone: "Sold out" },
    },
    { gone: goneText },
  );
  const isGone = gone !== false;
  const second = typeof gone === "string" ? gone : note;
  const hasSecond = second !== undefined;
  return (
    <BaseRadio.Root
      disabled={disabled === true || isGone}
      className={classes("ui-radio-tile ui-lined", pressClass, className)}
      data-gone={isGone ? "" : undefined}
      data-lone={hasSecond ? undefined : ""}
      {...rest}
    >
      {swatch !== undefined && (
        <span
          className="ui-radio-tile__swatch"
          style={{ background: swatch }}
          aria-hidden
        />
      )}
      <span className="ui-radio-tile__lines ui-ink-box">
        <span className="ui-radio-tile__name ui-tabular">
          {children}
          {gone === true && (
            <span className="ui-beside-words">
              <span className="ui-spoken"> {text.gone}</span>
            </span>
          )}
        </span>
        {hasSecond && (
          <span className="ui-radio-tile__note ui-tabular"> {second}</span>
        )}
      </span>
      {hasSecond && !isGone && (
        <Icon icon={Check} className="ui-radio-tile__check" />
      )}
    </BaseRadio.Root>
  );
}
