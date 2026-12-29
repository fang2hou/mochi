"use client";

import {
  Select,
  type SelectFromOptionsProps,
  type SelectOption,
} from "./select";

export type SimpleSelectOption<Value extends string> = SelectOption<Value>;
export type SimpleSelectProps<Value extends string> =
  SelectFromOptionsProps<Value>;

/** @deprecated Use `Select` of `select`, with `options`. */
export function SimpleSelect<Value extends string>(
  props: SimpleSelectProps<Value>,
) {
  return <Select {...props} />;
}
