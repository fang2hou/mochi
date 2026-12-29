"use client";

import type { LucideIcon } from "lucide-react";
import {
  type ComponentProps,
  type ReactNode,
  type RefObject,
  useRef,
  useState,
} from "react";
import { FormValue } from "./form-value";
import { Icon } from "./icon";
import { classes } from "./part";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { useJoinedRef } from "./use-joined-ref";
import "./picker-field.css";

export interface PickerFieldOwnProps extends Omit<
  ComponentProps<"button">,
  "children" | "defaultValue" | "onChange" | "value"
> {
  // Its name where no `FieldLabel` gives one, and part of the name of what opens.
  readonly label: string;
  readonly placeholder?: string;
  // The name in a form.
  readonly name?: string;
  readonly required?: boolean;
  readonly invalid?: boolean;
}

export interface PickerFieldProps extends Omit<
  PickerFieldOwnProps,
  "placeholder"
> {
  readonly icon: LucideIcon;
  // As it is written in the field, and as the form sends it.
  readonly written: string;
  readonly sent: string;
  readonly popupLabel: string;
  readonly popupClassName?: string;
  readonly initialFocus: RefObject<HTMLElement | null>;
  readonly children: (close: () => void) => ReactNode;
}

// A field that shows what was chosen and opens the place to choose it, for a day as for a time.
export function PickerField({
  label,
  name,
  required = false,
  invalid = false,
  disabled = false,
  icon,
  written,
  sent,
  popupLabel,
  popupClassName,
  initialFocus,
  children,
  id,
  className,
  onFocus,
  onBlur,
  onKeyDown,
  ref,
  ...rest
}: PickerFieldProps) {
  const [open, setOpen] = useState(false);
  const [direction, setDirection] = useState<string>();
  const trigger = useRef<HTMLButtonElement>(null);
  const hold = useJoinedRef(trigger, ref);
  return (
    <FormValue
      value={sent}
      name={name}
      id={id}
      required={required}
      disabled={disabled}
      focus={() => trigger.current?.focus()}
    >
      {(field) => (
        <Popover
          open={open}
          onOpenChange={(next, { trigger: from }) => {
            setOpen(next);
            // The popup is drawn elsewhere on the page and would lose the direction around the field.
            if (next && from !== undefined)
              setDirection(getComputedStyle(from).direction);
          }}
        >
          <PopoverTrigger
            {...field}
            role="combobox"
            aria-label={label}
            {...rest}
            {...(invalid && { "aria-invalid": true })}
            ref={hold}
            className={classes(
              "ui-date-trigger",
              "ui-lined ui-hover-fade ui-touch",
              className,
            )}
            onKeyDown={(event) => {
              onKeyDown?.(event);
              if (event.defaultPrevented || !/^Arrow(Up|Down)$/.test(event.key))
                return;
              event.preventDefault();
              event.currentTarget.click();
            }}
            onFocus={(event) => {
              onFocus?.(event);
              field.onFocus(event);
            }}
            onBlur={(event) => {
              onBlur?.(event);
              // Whoever goes into what has opened has not left the field.
              if (!open) field.onBlur(event);
            }}
          >
            <span
              className="ui-date-trigger__value ui-tabular"
              data-placeholder={sent === "" || undefined}
            >
              {written}
            </span>
            <Icon icon={icon} />
          </PopoverTrigger>
          <PopoverContent
            align="start"
            initialFocus={initialFocus}
            dir={direction}
            aria-label={popupLabel}
            className={popupClassName}
          >
            {children(() => setOpen(false))}
          </PopoverContent>
        </Popover>
      )}
    </FormValue>
  );
}
