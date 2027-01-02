"use client";

import type { ReactNode } from "react";
import { AddressBuilding } from "./address-building";
import { AddressPlaces } from "./address-places";
import { AddressPostalCode } from "./address-postal-code";
import { Address, type AddressProps } from "./address-root";

export interface AddressFieldProps extends Omit<AddressProps, "children"> {
  /** Shows the postal code field. By default, visibility follows the `country` rules. */
  readonly postalCode?: boolean;
  /** The label above the administrative places and street number row. */
  readonly label?: ReactNode;
  /** Helper text shown below the places row before input. Replaced by any validation error. */
  readonly description?: ReactNode;
  /** Helper text shown below the postal code field before input. */
  readonly postalCodeDescription?: ReactNode;
  /** Validation error message shown below the postal code field. */
  readonly postalCodeError?: string;
  /** Validation error message for the places or street number, shown below that row. */
  readonly error?: string;
  /** Validation error message shown below the building field. */
  readonly buildingError?: string;
  /** Example text shown when the building field is empty. */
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
