"use client";

import {
  type ComponentProps,
  createContext,
  type RefObject,
  use,
  useRef,
} from "react";
import type { AddressCountry, AddressSource } from "./address";
import { AddressFilled } from "./address-filled";
import { type AddressTexts, addressTexts } from "./address-texts";
import { classes } from "./part";
import { useUiText } from "./ui-text";
import {
  type AddressOptions,
  type AddressState,
  useAddress,
} from "./use-address";
import { useJoinedRef } from "./use-joined-ref";
import "./address-root.css";

export interface AddressContextValue {
  readonly state: AddressState;
  readonly country: AddressCountry;
  readonly source: AddressSource;
  readonly text: AddressTexts;
  readonly size: "large" | "regular";
  readonly disabled: boolean;
  readonly required: boolean;
  readonly autoComplete: string;
  readonly root: RefObject<HTMLDivElement | null>;
  // The field each part has put there, for the caret that goes from one to the next.
  readonly building: RefObject<HTMLInputElement | null>;
  readonly postalCode: RefObject<HTMLInputElement | null>;
}

const AddressContext = createContext<AddressContextValue | undefined>(
  undefined,
);

export function useAddressContext(): AddressContextValue {
  const context = use(AddressContext);
  if (context === undefined)
    throw new Error("The parts of an address belong inside `Address`.");
  return context;
}

export interface AddressProps
  extends
    AddressOptions,
    Omit<ComponentProps<"div">, "defaultValue" | "value" | "onChange"> {
  readonly size?: "large" | "regular";
  readonly disabled?: boolean;
  readonly required?: boolean;
  // What goes before the tokens for the browser, such as "shipping", or "off".
  readonly autoComplete?: string;
  readonly texts?: Partial<AddressTexts>;
}

// The state of one address, for the parts of it that stand inside, in whatever order.
export function Address({
  country,
  source,
  value,
  defaultValue,
  onValueChange,
  size = "regular",
  disabled = false,
  required = false,
  autoComplete = "",
  texts,
  className,
  children,
  ref,
  ...rest
}: AddressProps) {
  const text = useUiText(addressTexts, texts);
  const root = useRef<HTMLDivElement>(null);
  const building = useRef<HTMLInputElement>(null);
  const postalCode = useRef<HTMLInputElement>(null);
  const state = useAddress({
    country,
    source,
    value,
    defaultValue,
    onValueChange,
  });
  const context = {
    state,
    country,
    source,
    text,
    size,
    disabled,
    required,
    autoComplete,
    root,
    building,
    postalCode,
  };
  return (
    <AddressContext value={context}>
      <div
        role="group"
        {...rest}
        ref={useJoinedRef(root, ref)}
        className={classes("ui-address", className)}
      >
        {children}
        <AddressFilled
          autoComplete={disabled ? "off" : autoComplete}
          withLine={!state.isFar && state.address.street === ""}
          onFill={(names, line) => void state.fill(names, line)}
        />
      </div>
    </AddressContext>
  );
}
