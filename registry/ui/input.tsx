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
  readonly size?: FieldSize;
  readonly leading?: ReactNode;
  readonly trailing?: ReactNode;
  // Enter that was meant for the field, not for the input method.
  readonly onEnter?: (
    value: string,
    event: KeyboardEvent<HTMLInputElement>,
  ) => void;
  // Both belong to the frame, `inputClassName` to the text in it.
  readonly className?: string;
  readonly style?: React.CSSProperties;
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
