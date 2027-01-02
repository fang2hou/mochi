"use client";

import { Input as BaseInput } from "@base-ui/react/input";
import {
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
  useRef,
} from "react";
import { FieldBox, type FieldSize } from "./field-box";
import { isComposing } from "./is-composing";
import { classes } from "./part";
import { useTextReset } from "./use-form-value";
import { useJoinedRef } from "./use-joined-ref";

export interface InputProps extends Omit<
  ComponentProps<typeof BaseInput>,
  "size" | "className" | "style"
> {
  /**
   * Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and
   * tables.
   */
  readonly size?: FieldSize;
  /** Content placed before the input text, such as an icon or currency symbol. */
  readonly leading?: ReactNode;
  /** Content placed after the input text, such as a unit or icon button. */
  readonly trailing?: ReactNode;
  /** Called with the current text on Enter, ignoring Enter presses that finish IME composition. */
  readonly onEnter?: (
    value: string,
    event: KeyboardEvent<HTMLInputElement>,
  ) => void;
  /** CSS classes added to the outer field wrapper; use `inputClassName` for the inner input. */
  readonly className?: string;
  /** Inline styles applied to the outer field wrapper. */
  readonly style?: React.CSSProperties;
  /** Adds CSS classes to the inner text input element. */
  readonly inputClassName?: string;
}

export function Input({
  size,
  leading,
  trailing,
  onEnter,
  className,
  style,
  inputClassName,
  onKeyDown,
  ref,
  ...rest
}: InputProps) {
  const field = useRef<HTMLInputElement>(null);
  useTextReset(field, String(rest.value ?? rest.defaultValue ?? ""));
  return (
    <FieldBox
      size={size}
      leading={leading}
      trailing={trailing}
      className={className}
      style={style}
    >
      <BaseInput
        ref={useJoinedRef(field, ref)}
        className={classes("ui-field-box__control", inputClassName)}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (
            onEnter === undefined ||
            event.key !== "Enter" ||
            event.defaultPrevented ||
            isComposing(event)
          )
            return;
          event.preventDefault();
          onEnter(event.currentTarget.value, event);
        }}
        {...rest}
      />
    </FieldBox>
  );
}
