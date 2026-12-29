"use client";

import type { ReactNode } from "react";
import { tokenOf } from "./address-filled";
import { useAddressContext } from "./address-root";
import { Field, FieldLabel, FieldMessage } from "./field";
import { Input } from "./input";
import { textIn } from "./locale";
import { useUiLocale } from "./ui-text";

export interface AddressBuildingProps {
  readonly label?: ReactNode;
  readonly note?: ReactNode;
  readonly placeholder?: string;
  readonly error?: string;
}

// The way inside the building, which most addresses do not need.
export function AddressBuilding({
  label,
  note,
  placeholder,
  error,
}: AddressBuildingProps) {
  const {
    state,
    country,
    text,
    size,
    disabled,
    autoComplete,
    nameOf,
    building,
  } = useAddressContext();
  const labels = textIn(country.lineLabels, useUiLocale());
  return (
    <Field invalid={error !== undefined} disabled={disabled}>
      <FieldLabel note={note ?? text.optional}>
        {label ?? labels.building}
      </FieldLabel>
      <Input
        ref={building}
        size={size}
        name={nameOf("building")}
        lang={country.language}
        value={state.address.building}
        onValueChange={(next) => state.change({ building: next })}
        placeholder={placeholder}
        autoComplete={tokenOf(autoComplete, "address-line2")}
      />
      <FieldMessage error={error} />
    </Field>
  );
}
