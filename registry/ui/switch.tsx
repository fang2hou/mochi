"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type { ComponentProps } from "react";
import { classes } from "./part";
import { pressClass } from "./press";
import { useFormValue } from "./use-form-value";
import "./switch.css";

export interface SwitchProps extends Omit<
  ComponentProps<typeof BaseSwitch.Root>,
  "className"
> {
  /** Its name where no visible text stands beside it in a `FormControlLabel` or a `Field`. */
  readonly label?: string;
  /** `small` for a row of a list or a menu. */
  readonly size?: "regular" | "small";
  /** Adds classes to its outermost element. */
  readonly className?: string;
}

export function Switch({
  label,
  size = "regular",
  className,
  checked,
  defaultChecked,
  onCheckedChange,
  ref,
  ...rest
}: SwitchProps) {
  const [isOn, change, hold] = useFormValue(
    {
      value: checked,
      defaultValue: defaultChecked ?? false,
      onValueChange: onCheckedChange,
    },
    ref,
  );
  return (
    <BaseSwitch.Root
      ref={hold}
      aria-label={label}
      checked={isOn}
      onCheckedChange={change}
      className={classes(
        "ui-switch ui-holder",
        pressClass,
        `ui-switch--${size}`,
        className,
      )}
      {...rest}
    >
      <BaseSwitch.Thumb className="ui-switch__thumb" />
    </BaseSwitch.Root>
  );
}
