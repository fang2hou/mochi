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
  /** The visible label above the slider. If omitted, provide an `aria-label` or wrap the slider in a `Field`. */
  readonly label?: ReactNode;
  /** Displays the current value opposite the label, formatted by `format` or by a custom render function. */
  readonly showValue?:
    | boolean
    | ((formatted: readonly string[], values: readonly number[]) => ReactNode);
  /** Ordered accessible names for each thumb in a range slider. */
  readonly thumbLabels?: readonly string[];
  /** Adds CSS classes to the root element. */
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
