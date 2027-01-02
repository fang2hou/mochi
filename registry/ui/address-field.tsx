"use client";

import type { ReactNode } from "react";
import { AddressBuilding } from "./address-building";
import { AddressPlaces } from "./address-places";
import { AddressPostalCode } from "./address-postal-code";
import { Address, type AddressProps } from "./address-root";

export interface AddressFieldProps extends Omit<AddressProps, "children"> {
  /** Asks for the postal code. Without it the `country` decides. */
  readonly postalCode?: boolean;
  /** The label over the line with the places and the number. */
  readonly label?: ReactNode;
  /** What to know before typing, below the line with the places. An error takes its place. */
  readonly description?: ReactNode;
  /** What to know before typing the postal code, below its field. */
  readonly postalCodeDescription?: ReactNode;
  /** What is wrong with the postal code, shown below its field. */
  readonly postalCodeError?: string;
  /** What is wrong with the places or the number, shown below their line. */
  readonly error?: string;
  /** What is wrong with the building, shown below its field. */
  readonly buildingError?: string;
  /** An example in the empty field for the building. */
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
