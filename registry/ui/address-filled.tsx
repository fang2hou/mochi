"use client";

import { useEffect, useRef } from "react";
import "./address-filled.css";

// The token for the browser, behind what tells two addresses of one form apart.
export const tokenOf = (before: string, name: string) =>
  before === "off" ? "off" : `${before} ${name}`.trim();

const levels = ["address-level1", "address-level2", "address-level3"];
const line = "address-line1";

// The browser fills in one field after the other.
const filledAfterMs = 60;

export interface AddressAutofillProps {
  /** The browser autocomplete prefix, such as `shipping`, or `off` to omit the hidden autofill fields. */
  readonly autoComplete: string;
  /** Includes the street number line in browser autofill when it does not have a dedicated field. */
  readonly withLine: boolean;
  /** Called with the autofilled administrative place names and street number line from the browser. */
  readonly onFill: (names: string, line: string) => void;
}

// A browser fills in an address field by field. These take in the levels, which have no field of their own.
export function AddressAutofill({
  autoComplete,
  withLine,
  onFill,
}: AddressAutofillProps) {
  // Kept as they come: a field may be gone before the last of them is filled in.
  const filled = useRef(new Map<string, string>());
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const collect = ({ dataset, value }: HTMLInputElement) => {
    filled.current.set(dataset["name"] ?? "", value.trim());
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const of = (name: string) => filled.current.get(name) ?? "";
      const names = levels.map(of).join("");
      const number = of(line);
      filled.current.clear();
      if (names !== "" || number !== "") onFill(names, number);
    }, filledAfterMs);
  };
  if (autoComplete === "off") return null;
  return (
    <div className="ui-address-filled" aria-hidden>
      {[...levels, ...(withLine ? [line] : [])].map((name) => (
        <input
          key={name}
          type="text"
          data-name={name}
          tabIndex={-1}
          aria-hidden
          autoComplete={tokenOf(autoComplete, name)}
          onChange={({ currentTarget }) => collect(currentTarget)}
        />
      ))}
    </div>
  );
}
