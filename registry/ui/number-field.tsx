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
  /** The accessible name of the input when no `FieldLabel` is present. */
  readonly label?: string;
  /**
   * Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and
   * tables.
   */
  readonly size?: FieldSize;
  /** Content placed before the number, such as an icon or currency symbol. */
  readonly leading?: ReactNode;
  /** Trailing unit indicator, such as `%`, a currency code, or a compact unit selector. */
  readonly unit?: ReactNode;
  /** Shows decrement and increment buttons that adjust the value by `step`. */
  readonly steppers?: boolean;
  /** Placeholder text shown while the input is empty. */
  readonly placeholder?: string;
  /** Overrides the default label of the decrement button. */
  readonly decreaseLabel?: string;
  /** Overrides the default label of the increment button. */
  readonly increaseLabel?: string;
  /** Ref to the underlying number input; `className` and other wrapper props go to the outer frame. */
  readonly ref?: Ref<HTMLInputElement>;
  /** Adds CSS classes to the root element. */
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
