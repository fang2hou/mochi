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
  /** `regular` in a form, `large` for a field that leads a page, `small` and `compact` for bars and tables. */
  readonly size?: FieldSize;
  /** Before the text, such as an icon or a currency sign. */
  readonly leading?: ReactNode;
  /** After the text, such as a unit or an icon button. */
  readonly trailing?: ReactNode;
  /** Called with the text on Enter, but not when Enter only ends a conversion of the input method. */
  readonly onEnter?: (
    value: string,
    event: KeyboardEvent<HTMLInputElement>,
  ) => void;
  /** Adds classes to the frame; `inputClassName` is for the text in it. */
  readonly className?: string;
  /** Inline styles for the frame of the field. */
  readonly style?: React.CSSProperties;
  /** Adds classes to the text in the field. */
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
