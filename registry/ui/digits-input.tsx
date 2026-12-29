"use client";

import {
  type ChangeEvent,
  type ComponentProps,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Input } from "./input";
import { digitsOf } from "./payment-number";
import { useJoinedRef } from "./use-joined-ref";

export interface DigitsInputProps extends Omit<
  ComponentProps<typeof Input>,
  "value" | "onChange"
> {
  readonly value: string;
  readonly format: (digits: string) => string;
  readonly read: (text: string) => string;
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
  ref,
  ...rest
}: DigitsInputProps) {
  const field = useRef<HTMLInputElement>(null);
  const caret = useRef<number>(undefined);
  // What an input method is still writing.
  const [draft, setDraft] = useState<string>();
  const text = draft ?? format(value);
  useLayoutEffect(() => {
    if (caret.current === undefined || field.current === null) return;
    const at = placeAfter(field.current.value, caret.current);
    field.current.setSelectionRange(at, at);
    caret.current = undefined;
  });
  const take = (element: HTMLInputElement, erases: boolean) => {
    const at = element.selectionStart ?? element.value.length;
    let written = element.value;
    let count = digitsBefore(written, at);
    // Only the gap has gone: the digit before it is meant.
    if (erases && digitsOf(written) === digitsOf(text) && count > 0) {
      const place = placeAfter(written, count);
      written = written.slice(0, place - 1) + written.slice(place);
      count--;
    }
    // At the end it stays there, behind a zero or a slash that has come by itself.
    caret.current = at === element.value.length ? Infinity : count;
    setDraft(undefined);
    onDigits(read(written));
  };
  return (
    <Input
      {...rest}
      ref={useJoinedRef(field, ref)}
      inputMode="numeric"
      inputClassName="ui-tabular"
      value={text}
      onChange={(event: ChangeEvent<HTMLInputElement>) => {
        const { isComposing, inputType } = event.nativeEvent as InputEvent;
        if (isComposing) setDraft(event.currentTarget.value);
        else take(event.currentTarget, inputType === "deleteContentBackward");
      }}
      onCompositionEnd={(event) => take(event.currentTarget, false)}
    />
  );
}
