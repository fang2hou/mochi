"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";
import {
  type ComponentProps,
  createContext,
  use,
  useMemo,
  useRef,
} from "react";
import { successGlow } from "./success-glow";
import { classes } from "./part";
import { pressClass } from "./press";
import { useFormValue } from "./use-form-value";
import "./checkbox.css";

export interface CheckboxProps extends Omit<
  ComponentProps<typeof BaseCheckbox.Root>,
  "className"
> {
  /** Accessible label used when not wrapped in a `FormControlLabel` or `Field` with visible text. */
  readonly label?: string;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
}

const checkDrawnMs = 160;

// Whether the boxes of a group have to hold one, and none does yet.
const GroupContext = createContext<{ readonly isMissing: boolean } | undefined>(
  undefined,
);

export function Checkbox({
  label,
  className,
  checked,
  defaultChecked,
  onCheckedChange,
  required,
  ref,
  ...rest
}: CheckboxProps) {
  const mark = useRef<SVGSVGElement>(null);
  const group = use(GroupContext);
  const [isChecked, change, hold] = useFormValue(
    {
      value: checked,
      defaultValue: defaultChecked ?? false,
      onValueChange: onCheckedChange,
    },
    ref,
  );
  return (
    <BaseCheckbox.Root
      ref={hold}
      aria-label={label}
      className={classes("ui-checkbox", pressClass, className)}
      checked={group === undefined ? isChecked : undefined}
      required={required ?? group?.isMissing}
      onCheckedChange={(next, details) => {
        change(next, details);
        const box = mark.current?.parentElement;
        if (next && box)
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
  /** Requires at least one checked box before form submission. */
  readonly required?: boolean;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
}

const none: string[] = [];

// Holds the chosen values. A `Checkbox` with `parent` in it stands for all of `allValues`.
export function CheckboxGroup({
  value,
  defaultValue = none,
  onValueChange,
  required = false,
  className,
  ref,
  ...rest
}: CheckboxGroupProps) {
  const [chosen, change, hold] = useFormValue(
    { value, defaultValue, onValueChange },
    ref,
  );
  const isMissing = required && chosen.length === 0;
  const group = useMemo(() => ({ isMissing }), [isMissing]);
  return (
    <GroupContext value={group}>
      <BaseCheckboxGroup
        ref={hold}
        className={classes("ui-checkbox-group", className)}
        value={chosen}
        onValueChange={change}
        {...rest}
      />
    </GroupContext>
  );
}
