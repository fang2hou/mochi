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
  /** The accessible name of the field and its popup when no `FieldLabel` is present. */
  readonly label: string;
  /** Text shown in the field when nothing is selected. */
  readonly placeholder?: string;
  /** The field name submitted with form data. */
  readonly name?: string;
  /** Requires a value before the form can be submitted. */
  readonly required?: boolean;
  /** Marks the control as invalid visually and for screen readers. */
  readonly invalid?: boolean;
}

export interface PickerFieldProps extends Omit<
  PickerFieldOwnProps,
  "placeholder"
> {
  /** Trailing icon inside the field, such as a calendar. */
  readonly icon: LucideIcon;
  /** Human-readable selection displayed inside the trigger field. */
  readonly written: string;
  /** Serialized value submitted in form data. */
  readonly sent: string;
  /** The accessible name of the popup. */
  readonly popupLabel: string;
  /** CSS classes added to the popup element. */
  readonly popupClassName?: string;
  /** Ref to the element that receives focus when the popup opens. */
  readonly initialFocus: RefObject<HTMLElement | null>;
  /** Render function for the popup content, receiving a `close` callback. */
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
