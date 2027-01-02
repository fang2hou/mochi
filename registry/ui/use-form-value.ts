"use client";

import {
  type Ref,
  type RefCallback,
  type RefObject,
  type SyntheticEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { useJoinedRef } from "./use-joined-ref";

const formOf = (element: Element) =>
  "form" in element ? element.form : element.closest("form");

// One listener for each page, however many parts it has.
const heard = new WeakMap<Node, Set<(event: Event) => void>>();

function listen(page: Node, hear: (event: Event) => void): () => void {
  const known = heard.get(page);
  const all = known ?? new Set();
  if (known === undefined) {
    heard.set(page, all);
    page.addEventListener("reset", (event) => {
      for (const each of all) each(event);
    });
  }
  all.add(hear);
  return () => void all.delete(hear);
}

// Hears the reset of the form an element stands in. The browser says so before it puts its own fields back, and a
// listener may still forbid it, so the answer waits for the end of that.
export function useFormReset(
  element: RefObject<Element | null>,
  onReset: (event: Event) => void,
): void {
  const told = useRef(onReset);
  useLayoutEffect(() => {
    told.current = onReset;
  });
  useEffect(() => {
    if (element.current === null) return undefined;
    const hear = (event: Event) => {
      if (element.current === null || formOf(element.current) !== event.target)
        return;
      setTimeout(() => {
        if (!event.defaultPrevented) flushSync(() => told.current(event));
      });
    };
    return listen(element.current.getRootNode(), hear);
  }, [element]);
}

// A reset has no press or key as its reason. It cannot be called off any more.
const resetDetails = (event: Event) => ({
  reason: "none",
  event,
  trigger: undefined,
  cancel: () => undefined,
  allowPropagation: () => undefined,
  isCanceled: false,
  isPropagationAllowed: false,
});

export interface FormValueOptions<Value, Details extends readonly unknown[]> {
  // `undefined` leaves the value to the part.
  readonly value: Value | undefined;
  readonly defaultValue: Value;
  readonly onValueChange:
    ((value: Value, ...details: Details) => void) | undefined;
}

const isCalledOff = ([details]: readonly unknown[]) =>
  typeof details === "object" &&
  details !== null &&
  "isCanceled" in details &&
  details.isCanceled === true;

// The value of a part, kept by the app or by the part itself. With the form it goes back to what it was at first, and
// the app is told.
export function useFormValue<
  Value,
  Details extends readonly unknown[],
  Holder extends Element,
>(
  { value, defaultValue, onValueChange }: FormValueOptions<Value, Details>,
  given?: Ref<Holder>,
): readonly [
  value: Value,
  change: (value: Value, ...details: Details) => void,
  hold: RefCallback<Holder>,
] {
  const holder = useRef<Holder>(null);
  const [own, setOwn] = useState<Value>(() => defaultValue);
  const isHeld = value !== undefined;
  const [wasHeld, setWasHeld] = useState(isHeld);
  if (isHeld !== wasHeld) {
    setWasHeld(isHeld);
    if (!isHeld) setOwn(() => defaultValue);
  }
  const current = value === undefined ? own : value;
  const [first] = useState<Value>(() => current);
  const change = (next: Value, ...details: Details) => {
    onValueChange?.(next, ...details);
    if (!isHeld && !isCalledOff(details)) setOwn(() => next);
  };
  useFormReset(holder, (event) => {
    if (!Object.is(current, first))
      change(first, ...([resetDetails(event)] as unknown as Details));
  });
  return [current, change, useJoinedRef(holder, given)];
}

// The same for one choice among several that may begin with none. Nobody can choose nothing, so an app hears of it only
// from a reset, and only where it began with `undefined` or `null` itself.
export function useFormChoice<Value, Holder extends Element = HTMLDivElement>(
  {
    value,
    defaultValue,
    onValueChange,
  }: {
    readonly value: Value | null | undefined;
    readonly defaultValue: Value | undefined;
    readonly onValueChange: ((value: Value) => void) | undefined;
  },
  given?: Ref<Holder>,
) {
  const [chosen, change, ref] = useFormValue<
    Value | null | undefined,
    [],
    Holder
  >(
    {
      value,
      defaultValue,
      onValueChange: onValueChange as
        ((value: Value | null | undefined) => void) | undefined,
    },
    given,
  );
  const group = {
    ref,
    value: chosen ?? null,
    onValueChange: (next: Value | null) => {
      if (next !== null) change(next);
    },
  };
  return { chosen, group };
}

// The same for a field of the browser, which keeps its own text: it is written into it as if somebody had typed it.
export function useTextReset(
  field: RefObject<HTMLInputElement | HTMLTextAreaElement | null>,
  text: string,
): void {
  const [first] = useState(text);
  useFormReset(field, () => {
    if (field.current !== null) writeInto(field.current, first);
  });
}

// Hears each text that comes into a field, by whatever hand. React names no change where a script of the page has used
// its setter, and puts its own text back over one that came without any event.
export function useWrittenText(
  shown: string,
  take: (field: HTMLInputElement, event: Event) => void,
) {
  const taken = useRef<Event>(undefined);
  const hear = ({
    currentTarget,
    nativeEvent,
  }: SyntheticEvent<HTMLInputElement>) => {
    if (taken.current === nativeEvent) return;
    taken.current = nativeEvent;
    take(currentTarget, nativeEvent);
  };
  return {
    onInput: hear,
    onChange: hear,
    onBlur: (event: SyntheticEvent<HTMLInputElement>) => {
      if (event.currentTarget.value !== shown) hear(event);
    },
  };
}

export function writeInto(
  field: HTMLInputElement | HTMLTextAreaElement,
  text: string,
): void {
  // Past the setter of React, which would take the text for its own and hear nothing.
  Object.getOwnPropertyDescriptor(
    Object.getPrototypeOf(field),
    "value",
  )?.set?.call(field, text);
  field.dispatchEvent(new Event("input", { bubbles: true }));
}
