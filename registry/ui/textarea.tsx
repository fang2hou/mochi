"use client";

import { Field as BaseField } from "@base-ui/react/field";
import {
  type ComponentProps,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  useRef,
  useState,
} from "react";
import { FieldBox } from "./field-box";
import { isComposing } from "./is-composing";
import { classes } from "./part";
import { ScrollArea } from "./scroll-area";
import { useTextReset } from "./use-form-value";
import { useJoinedRef } from "./use-joined-ref";
import "./textarea.css";

export interface TextareaProps extends Omit<
  ComponentProps<"textarea">,
  "rows" | "className" | "style" | "defaultValue" | "value" | "onSubmit"
> {
  /** The controlled input value. Update it in `onValueChange`. */
  readonly value?: string;
  /** The initial input value, when uncontrolled. */
  readonly defaultValue?: string;
  /** Called with the next value whenever the selection changes. */
  readonly onValueChange?: (value: string) => void;
  /** Minimum height in text lines, auto-expanding with input up to `maxRows`. */
  readonly minRows?: number;
  /** Maximum height in text lines before the input scrolls internally. */
  readonly maxRows?: number;
  /** Content above the input area, such as attached files. */
  readonly header?: ReactNode;
  /** Read-only overlay rendered line-for-line in place of the text while editing is disabled. */
  readonly cover?: ReactNode;
  /** Bottom bar below the text for character counts, hints, or actions. */
  readonly footer?: ReactNode;
  /** Called with the current text on Ctrl+Enter or ⌘+Enter, ignoring presses during IME composition. */
  readonly onSubmit?: (value: string) => void;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** Inline styles applied to the root element. */
  readonly style?: CSSProperties;
  /** Adds CSS classes to the inner text input element. */
  readonly inputClassName?: string;
}

export function Textarea({
  minRows = 3,
  maxRows = 10,
  header,
  cover,
  footer,
  onSubmit,
  className,
  style,
  inputClassName,
  onKeyDown,
  onValueChange,
  value,
  defaultValue,
  placeholder,
  ref,
  ...rest
}: TextareaProps) {
  const field = useRef<HTMLTextAreaElement>(null);
  const hold = useJoinedRef(field, ref);
  useTextReset(field, value ?? defaultValue ?? "");
  const [written, setWritten] = useState(defaultValue ?? "");
  const submitOnEnter = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    onKeyDown?.(event);
    if (
      onSubmit === undefined ||
      event.key !== "Enter" ||
      !(event.metaKey || event.ctrlKey) ||
      event.defaultPrevented ||
      isComposing(event)
    )
      return;
    event.preventDefault();
    onSubmit(event.currentTarget.value);
  };
  return (
    <FieldBox
      className={classes("ui-textarea", className)}
      style={
        {
          "--textarea-min-rows": minRows,
          "--textarea-max-rows": maxRows,
          ...style,
        } as CSSProperties
      }
    >
      {header}
      <ScrollArea className="ui-textarea__scroll">
        <BaseField.Control
          value={value}
          defaultValue={defaultValue}
          onValueChange={(next) => {
            setWritten(next);
            onValueChange?.(next);
          }}
          render={
            <textarea
              ref={hold}
              rows={minRows}
              placeholder={placeholder}
              className={classes("ui-textarea__input", inputClassName)}
              onKeyDown={submitOnEnter}
              {...rest}
            />
          }
        />
        <div
          aria-hidden
          className="ui-textarea__measure ui-typed"
          data-of="placeholder"
        >
          {placeholder}
        </div>
        <div
          aria-hidden
          className="ui-textarea__measure ui-typed"
          data-of="text"
        >
          {/* A last line without a letter counts too. */}
          {`${value ?? written}\u200b`}
        </div>
        {cover !== undefined && cover !== false && (
          <div className="ui-textarea__cover ui-typed">{cover}</div>
        )}
      </ScrollArea>
      {footer !== undefined && (
        <span className="ui-textarea__foot">{footer}</span>
      )}
    </FieldBox>
  );
}
