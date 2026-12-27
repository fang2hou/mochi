"use client";

import { type Ref, useEffect, useRef } from "react";
import type { AddressCountry, AddressValue } from "./address";
import { Collapsible, CollapsiblePanel } from "./collapsible";
import { Field, FieldLabel } from "./field";
import type { FieldSize } from "./field-box";
import { Input } from "./input";
import { textIn } from "./locale";
import { useUiLocale } from "./ui-text";
import "./address-lines.css";

// The token for the browser, behind what tells two addresses of one form apart.
export const tokenOf = (before: string, name: string) =>
  before === "off" ? "off" : `${before} ${name}`.trim();

export interface AddressLinesProps {
  readonly labels: AddressCountry["lineLabels"];
  readonly open: boolean;
  readonly value: Pick<AddressValue, "street" | "building">;
  readonly onChange: (
    value: Partial<Pick<AddressValue, "street" | "building">>,
  ) => void;
  readonly size: FieldSize;
  readonly disabled: boolean;
  readonly autoComplete: string;
  readonly streetRef: Ref<HTMLInputElement>;
  readonly streetLabel?: string;
  readonly streetPlaceholder?: string;
  readonly buildingLabel?: string;
  readonly buildingPlaceholder?: string;
}

// What no list knows: the street with its number, and the way inside the building.
export function AddressLines({
  labels,
  open,
  value,
  onChange,
  size,
  disabled,
  autoComplete,
  streetRef,
  streetLabel,
  streetPlaceholder,
  buildingLabel,
  buildingPlaceholder,
}: AddressLinesProps) {
  const text = textIn(labels, useUiLocale());
  return (
    <Collapsible open={open}>
      <CollapsiblePanel>
        <div className="ui-address-lines">
          <Field disabled={disabled}>
            <FieldLabel>{streetLabel ?? text.street}</FieldLabel>
            <Input
              ref={streetRef}
              size={size}
              value={value.street}
              onValueChange={(street) => onChange({ street })}
              placeholder={streetPlaceholder}
              autoComplete={tokenOf(autoComplete, "address-line1")}
            />
          </Field>
          <Field disabled={disabled}>
            <FieldLabel>{buildingLabel ?? text.building}</FieldLabel>
            <Input
              size={size}
              value={value.building}
              onValueChange={(building) => onChange({ building })}
              placeholder={buildingPlaceholder}
              autoComplete={tokenOf(autoComplete, "address-line2")}
            />
          </Field>
        </div>
      </CollapsiblePanel>
    </Collapsible>
  );
}

const places = [
  "postal-code",
  "address-level1",
  "address-level2",
  "address-level3",
];
const lines = ["address-line1", "address-line2"];

// The browser fills in one field after the other.
const filledAfterMs = 60;

interface FilledInProps {
  readonly autoComplete: string;
  // The lines are fields of their own once they are seen.
  readonly withLines: boolean;
  readonly onFill: (written: string) => void;
}

// A browser fills in an address field by field. These take it in for the one field that is seen.
export function FilledIn({ autoComplete, withLines, onFill }: FilledInProps) {
  const group = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const collect = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const fields = [...(group.current?.querySelectorAll("input") ?? [])];
      const known = new Map(
        fields.map((input) => [input.dataset.name, input.value.trim()]),
      );
      for (const input of fields) input.value = "";
      const of = (name: string) => known.get(name) ?? "";
      const [code = "", ...levels] = places.map(of);
      const written = [
        `${levels.join("")}${of("address-line1")}`,
        of("address-line2"),
      ]
        .filter((line) => line !== "")
        .join("\n");
      if (code !== "" || written !== "") onFill(`${code} ${written}`.trim());
    }, filledAfterMs);
  };
  if (autoComplete === "off") return null;
  return (
    <div ref={group} className="ui-address-filled" aria-hidden>
      {[...places, ...(withLines ? lines : [])].map((name) => (
        <input
          key={name}
          type="text"
          data-name={name}
          tabIndex={-1}
          aria-hidden
          autoComplete={tokenOf(autoComplete, name)}
          onChange={collect}
        />
      ))}
    </div>
  );
}
