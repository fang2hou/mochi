"use client";

import { Field as BaseField } from "@base-ui/react/field";
import {
  type FocusEvent,
  type FocusEventHandler,
  type ReactNode,
  useRef,
} from "react";

// What a control takes on to belong to the `Field` around it.
export interface FormControlProps {
  readonly id: string | undefined;
  readonly disabled: boolean;
  readonly "aria-labelledby": string | undefined;
  readonly "aria-describedby": string | undefined;
  readonly "aria-invalid": true | undefined;
  readonly "aria-required": true | undefined;
  readonly onFocus: FocusEventHandler;
  readonly onBlur: FocusEventHandler;
}

export interface FormValueProps {
  /** The serialized value submitted with the form; an empty string counts as empty. */
  readonly value: string;
  /** The field name submitted with form data. */
  readonly name?: string | undefined;
  /** The ID placed on the hidden input so a custom external label can reference it. */
  readonly id?: string | undefined;
  /** Requires a value before the form can be submitted. */
  readonly required?: boolean | undefined;
  /** Disables interaction and renders it in a muted state. */
  readonly disabled?: boolean | undefined;
  /** Marks the control as a multi-input group under one label so clicking the label calls `focus`. */
  readonly isGroup?: boolean;
  /** Moves focus to the appropriate inner element when the label is clicked or validation fails. */
  readonly focus: () => void;
  /** Render function that receives the `Field` binding props for the custom control. */
  readonly children: (props: FormControlProps) => ReactNode;
}

// Lets a control that is no field of the browser take part in a form: what it holds lies in a field nobody sees, which
// is sent, may be required and is known to the `Field` around it.
export function FormValue({
  value,
  name,
  id,
  required = false,
  disabled = false,
  isGroup = false,
  focus,
  children,
}: FormValueProps) {
  const field = useRef<HTMLInputElement>(null);
  return (
    <BaseField.Control
      ref={field}
      value={value}
      name={name}
      id={id}
      required={required}
      disabled={disabled}
      render={({ onFocus, onBlur, ...props }, state) => {
        const here = (
          tell: FocusEventHandler<HTMLInputElement> | undefined,
        ) => {
          if (field.current !== null)
            tell?.({
              currentTarget: field.current,
            } as FocusEvent<HTMLInputElement>);
        };
        return (
          <>
            {children({
              id: isGroup ? undefined : props.id,
              disabled: state.disabled,
              "aria-labelledby": props["aria-labelledby"],
              "aria-describedby": props["aria-describedby"],
              "aria-invalid": props["aria-invalid"] ? true : undefined,
              "aria-required": required || undefined,
              onFocus: () => here(onFocus),
              onBlur: () => here(onBlur),
            })}
            <input
              {...props}
              id={isGroup ? props.id : undefined}
              aria-labelledby={undefined}
              aria-describedby={undefined}
              aria-invalid={undefined}
              aria-hidden
              tabIndex={-1}
              autoComplete="off"
              className="ui-spoken"
              onFocus={focus}
            />
          </>
        );
      }}
    />
  );
}
