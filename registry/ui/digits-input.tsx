"use client";

import { type ComponentProps, useLayoutEffect, useRef, useState } from "react";
import { Input } from "./input";
import { digitsOf } from "./payment-number";
import { useWrittenText } from "./use-form-value";
import { useJoinedRef } from "./use-joined-ref";

export interface DigitsInputProps extends Omit<
  ComponentProps<typeof Input>,
  "value" | "onChange"
> {
  /** The digits alone, as the app keeps them. */
  readonly value: string;
  /** Writes the digits as they are seen, such as in groups of four. */
  readonly format: (digits: string) => string;
  /** Reads the digits out of what was typed or pasted. */
  readonly read: (text: string) => string;
  /** Called with the digits alone whenever they change. */
  readonly onDigits: (digits: string) => void;
}

const digitsBefore = (text: string, at: number) =>
  digitsOf(text.slice(0, at)).length;

function placeAfter(text: string, count: number) {
  let at = 0;
  for (let seen = 0; at < text.length && seen < count; at++)
    if (/\d/.test(text[at] ?? "")) seen++;
  return at;
}

// Groups the digits while they are typed and leaves the caret behind the digit it was at.
export function DigitsInput({
  value,
  format,
  read,
  onDigits,
  onInput,
  onBlur,
  onCompositionEnd,
  ref,
  ...rest
}: DigitsInputProps) {
  const field = useRef<HTMLInputElement>(null);
  const caret = useRef<number>(undefined);
  // What an input method is still writing.
  const [draft, setDraft] = useState<string>();
  const [, setTurn] = useState(0);
  const text = draft ?? format(value);
  useLayoutEffect(() => {
    const count = caret.current;
    const input = field.current;
    caret.current = undefined;
    if (count === undefined || input === null) return;
    if (input.ownerDocument.activeElement !== input) return;
    const at = placeAfter(input.value, count);
    input.setSelectionRange(at, at);
  });
  const take = (element: HTMLInputElement, inputType?: string) => {
    const at = element.selectionStart ?? element.value.length;
    let written = element.value;
    let count = digitsBefore(written, at);
    // Only the gap has gone: the digit beside it is meant.
    const isBack = inputType === "deleteContentBackward" && count > 0;
    if (
      (isBack || inputType === "deleteContentForward") &&
      digitsOf(written) === digitsOf(text)
    ) {
      const place = placeAfter(written, isBack ? count : count + 1);
      written = written.slice(0, place - 1) + written.slice(place);
      if (isBack) count--;
    }
    // At the end it stays there, behind a zero or a slash that has come by itself.
    caret.current = at === element.value.length ? Infinity : count;
    setDraft(undefined);
    setTurn((turn) => turn + 1);
    onDigits(read(written));
  };
  const heard = useWrittenText(format(value), (element, event) => {
    const { isComposing, inputType } = event as InputEvent;
    if (isComposing) setDraft(element.value);
    else take(element, inputType);
  });
  return (
    <Input
      {...rest}
      ref={useJoinedRef(field, ref)}
      inputMode="numeric"
      inputClassName="ui-tabular"
      value={text}
      onChange={heard.onChange}
      onInput={(event) => {
        onInput?.(event);
        heard.onInput(event);
      }}
      onBlur={(event) => {
        onBlur?.(event);
        heard.onBlur(event);
      }}
      onCompositionEnd={(event) => {
        onCompositionEnd?.(event);
        take(event.currentTarget);
      }}
    />
  );
}
