"use client";

import { Slider as BaseSlider } from "@base-ui/react/slider";
import type { ReactNode } from "react";
import { classes } from "./part";
import { useFormValue } from "./use-form-value";
import "./slider.css";

type SliderValue = number | readonly number[];

export interface SliderProps<Value extends SliderValue> extends Omit<
  BaseSlider.Root.Props<Value>,
  "className" | "children"
> {
  /** The name over the slider. Without it give an `aria-label` or put the slider in a `Field`. */
  readonly label?: ReactNode;
  /** Shows the value at the end of the line with the label, as `format` writes it or as this function does. */
  readonly showValue?:
    | boolean
    | ((formatted: readonly string[], values: readonly number[]) => ReactNode);
  /** The names of the thumbs of a range, in their order, for a screen reader. */
  readonly thumbLabels?: readonly string[];
  /** Adds classes to its outermost element. */
  readonly className?: string;
}

const countOf = (value: SliderValue | undefined) =>
  typeof value === "object" ? value.length : 1;

export function Slider<Value extends SliderValue>({
  label,
  showValue = false,
  thumbLabels,
  value,
  defaultValue,
  onValueChange,
  className,
  ref,
  "aria-label": name,
  ...rest
}: SliderProps<Value>) {
  type Own = BaseSlider.Root.Props<Value>;
  const [current, change, hold] = useFormValue(
    {
      value,
      defaultValue: defaultValue ?? ((rest.min ?? 0) as Value),
      onValueChange: onValueChange as
        | ((value: Value, details: BaseSlider.Root.ChangeEventDetails) => void)
        | undefined,
    },
    ref,
  );
  const thumbs = countOf(current);
  const joined = (formatted: readonly string[]) => formatted.join(" – ");
  return (
    <BaseSlider.Root
      thumbAlignment="edge"
      ref={hold}
      className={classes("ui-slider ui-chrome", className)}
      value={current}
      onValueChange={change as Own["onValueChange"]}
      {...rest}
    >
      {(label !== undefined || showValue !== false) && (
        <div className="ui-slider__head">
          {label !== undefined && (
            <BaseSlider.Label className="ui-slider__label">
              {label}
            </BaseSlider.Label>
          )}
          {showValue !== false && (
            <BaseSlider.Value className="ui-slider__value ui-tabular">
              {showValue === true ? joined : showValue}
            </BaseSlider.Value>
          )}
        </div>
      )}
      <BaseSlider.Control className="ui-slider__control ui-touch">
        <BaseSlider.Track className="ui-slider__track">
          <BaseSlider.Indicator className="ui-slider__fill" />
          {Array.from({ length: thumbs }, (_, index) => (
            <BaseSlider.Thumb
              key={index}
              index={index}
              aria-label={thumbLabels?.[index] ?? name}
              className="ui-slider__thumb"
            />
          ))}
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}
