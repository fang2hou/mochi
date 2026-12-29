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
  // As the form sends it; an empty text is no value.
  readonly value: string;
  readonly name?: string | undefined;
  readonly id?: string | undefined;
  readonly required?: boolean | undefined;
  readonly disabled?: boolean | undefined;
  // For several controls behind one label: a press on it calls `focus`, for it has none of them to press itself.
  readonly isGroup?: boolean;
  // Puts the focus where one chooses, when the label or a form that found the value wrong asks for it.
  readonly focus: () => void;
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
