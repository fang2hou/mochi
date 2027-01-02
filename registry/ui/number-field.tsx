"use client";

import { NumberField as BaseNumberField } from "@base-ui/react/number-field";
import { Minus, Plus } from "lucide-react";
import type { ReactNode, Ref } from "react";
import { FieldBox, fieldIconSize, type FieldSize } from "./field-box";
import { Icon } from "./icon";
import { classes } from "./part";
import { pressClass } from "./press";
import { useUiText } from "./ui-text";
import { useFormValue } from "./use-form-value";
import "./number-field.css";

const texts = {
  ja: { decrease: "減らす", increase: "増やす" },
  zh: { decrease: "减少", increase: "增加" },
  "zh-Hant": { decrease: "減少", increase: "增加" },
  ko: { decrease: "줄이기", increase: "늘리기" },
  fr: { decrease: "Diminuer", increase: "Augmenter" },
  en: { decrease: "Decrease", increase: "Increase" },
};

export interface NumberFieldProps extends Omit<
  BaseNumberField.Root.Props,
  "className" | "children" | "ref"
> {
  /** The name of the field, where no `FieldLabel` gives one. */
  readonly label?: string;
  /** `regular` in a form, `large` for a field that leads a page, `small` and `compact` for bars and tables. */
  readonly size?: FieldSize;
  /** Before the number, such as an icon or a currency sign. */
  readonly leading?: ReactNode;
  /** Behind the number, such as `%`, a currency or a small field for the unit. */
  readonly unit?: ReactNode;
  /** Shows the two buttons that make the number smaller and larger by `step`. */
  readonly steppers?: boolean;
  /** What stands there while the field is empty. */
  readonly placeholder?: string;
  /** Your own words for the button that makes the number smaller. */
  readonly decreaseLabel?: string;
  /** Your own words for the button that makes the number larger. */
  readonly increaseLabel?: string;
  /** Leads to the field with the number; `className` and the rest go to its frame. */
  readonly ref?: Ref<HTMLInputElement>;
  /** Adds classes to its outermost element. */
  readonly className?: string;
}

export function NumberField({
  label,
  size = "regular",
  leading,
  unit,
  steppers = true,
  placeholder,
  decreaseLabel,
  increaseLabel,
  value,
  defaultValue,
  onValueChange,
  ref,
  className,
  ...rest
}: NumberFieldProps) {
  const [number, change, hold] = useFormValue<
    number | null,
    [BaseNumberField.Root.ChangeEventDetails],
    HTMLInputElement
  >({ value, defaultValue: defaultValue ?? null, onValueChange }, ref);
  const text = useUiText(texts, {
    decrease: decreaseLabel,
    increase: increaseLabel,
  });
  return (
    <BaseNumberField.Root
      className={classes("ui-number-field", className)}
      value={number}
      onValueChange={change}
      {...rest}
    >
      <BaseNumberField.Group
        render={
          <FieldBox
            size={size}
            leading={leading}
            trailing={
              unit === undefined && !steppers ? undefined : (
                <>
                  {unit !== undefined && (
                    <span className="ui-number-field__unit">{unit}</span>
                  )}
                  {steppers && (
                    <span className="ui-number-field__steps">
                      <BaseNumberField.Decrement
                        className={`ui-number-field__step ui-field-box__plate ui-hover-fade ${pressClass}`}
                        aria-label={text.decrease}
                      >
                        <Icon icon={Minus} size={fieldIconSize[size]} />
                      </BaseNumberField.Decrement>
                      <BaseNumberField.Increment
                        className={`ui-number-field__step ui-field-box__plate ui-hover-fade ${pressClass}`}
                        aria-label={text.increase}
                      >
                        <Icon icon={Plus} size={fieldIconSize[size]} />
                      </BaseNumberField.Increment>
                    </span>
                  )}
                </>
              )
            }
          />
        }
      >
        <BaseNumberField.Input
          ref={hold}
          aria-label={label}
          placeholder={placeholder}
          className="ui-field-box__control ui-tabular"
        />
      </BaseNumberField.Group>
    </BaseNumberField.Root>
  );
}
