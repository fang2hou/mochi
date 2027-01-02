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
  /** What the form sends. An empty text counts as no value. */
  readonly value: string;
  /** The name under which the form sends the value. */
  readonly name?: string | undefined;
  /** The id of the hidden field, by which a label of your own finds it. */
  readonly id?: string | undefined;
  /** Has to be filled in before the form can be sent. */
  readonly required?: boolean | undefined;
  /** Turns it off: it cannot be used and is drawn quieter. */
  readonly disabled?: boolean | undefined;
  /** For several controls behind one label: a press on the label then calls `focus`. */
  readonly isGroup?: boolean;
  /** Puts the focus where one chooses, when the label is pressed or the form has found the value wrong. */
  readonly focus: () => void;
  /** Draws the control and gets the props that tie it to the `Field` around it. */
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
