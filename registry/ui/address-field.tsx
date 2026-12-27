"use client";

import type { ReactNode } from "react";
import { AddressBuilding } from "./address-building";
import { AddressPlaces } from "./address-places";
import { AddressPostalCode } from "./address-postal-code";
import { Address, type AddressProps } from "./address-root";

export interface AddressFieldProps extends Omit<AddressProps, "children"> {
  // Whether the code is asked for; as the country has it unless it is said here.
  readonly postalCode?: boolean;
  readonly label?: ReactNode;
  readonly description?: ReactNode;
  readonly postalCodeDescription?: ReactNode;
  readonly postalCodeError?: string;
  readonly error?: string;
  readonly buildingError?: string;
  readonly buildingPlaceholder?: string;
}

// A postal address as it stands on an envelope: the code, the places with the number in one line, and the building.
export function AddressField({
  country,
  postalCode = country.asksPostalCode,
  label,
  description,
  postalCodeDescription,
  postalCodeError,
  error,
  buildingError,
  buildingPlaceholder,
  ...rest
}: AddressFieldProps) {
  return (
    <Address country={country} {...rest}>
      {postalCode && (
        <AddressPostalCode
          description={postalCodeDescription}
          error={postalCodeError}
        />
      )}
      <AddressPlaces label={label} description={description} error={error} />
      <AddressBuilding
        error={buildingError}
        placeholder={buildingPlaceholder}
      />
    </Address>
  );
}
