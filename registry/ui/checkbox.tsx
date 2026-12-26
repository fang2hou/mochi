"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";
import { type ComponentProps, useRef } from "react";
import { successGlow } from "./success-glow";
import { classes } from "./part";
import { pressClass } from "./press";
import "./checkbox.css";

export interface CheckboxProps extends Omit<
  ComponentProps<typeof BaseCheckbox.Root>,
  "className"
> {
  // Its name where no visible text stands beside it in a `FormControlLabel` or a `Field`.
  readonly label?: string;
  readonly className?: string;
}

const checkDrawnMs = 160;

export function Checkbox({
  label,
  className,
  onCheckedChange,
  ...rest
}: CheckboxProps) {
  const mark = useRef<SVGSVGElement>(null);
  return (
    <BaseCheckbox.Root
      aria-label={label}
      className={classes("ui-checkbox", pressClass, className)}
      onCheckedChange={(checked, details) => {
        onCheckedChange?.(checked, details);
        const box = mark.current?.parentElement;
        if (checked && box)
          successGlow(box, { after: checkDrawnMs, holds: "[data-checked]" });
      }}
      {...rest}
    >
      <svg
        ref={mark}
        className="ui-checkbox__mark"
        viewBox="0 0 16 16"
        aria-hidden
      >
        <path
          className="ui-checkbox__check"
          pathLength={1}
          d="M3.75 8.125 6.5 10.875l5.75-5.75"
        />
        <path className="ui-checkbox__dash" pathLength={1} d="M4.5 8h7" />
      </svg>
    </BaseCheckbox.Root>
  );
}

export interface CheckboxGroupProps extends Omit<
  ComponentProps<typeof BaseCheckboxGroup>,
  "className"
> {
  readonly className?: string;
}

// Holds the chosen values. A `Checkbox` with `parent` in it stands for all of `allValues`.
export function CheckboxGroup({ className, ...rest }: CheckboxGroupProps) {
  return (
    <BaseCheckboxGroup
      className={classes("ui-checkbox-group", className)}
      {...rest}
    />
  );
}
