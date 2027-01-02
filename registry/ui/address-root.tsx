"use client";

import {
  type ComponentProps,
  createContext,
  type RefObject,
  use,
  useRef,
} from "react";
import type { AddressCountry, AddressSource } from "./address";
import { AddressAutofill } from "./address-filled";
import { type AddressTexts, addressTexts } from "./address-texts";
import { classes } from "./part";
import { useUiText } from "./ui-text";
import {
  type AddressOptions,
  type AddressState,
  useAddress,
} from "./use-address";
import { useFormReset } from "./use-form-value";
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
  readonly nameOf: (part: "postalCode" | "building") => string | undefined;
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
  /** The height of every field in it: `regular` in a form, `large` for an address that is the whole task. */
  readonly size?: "large" | "regular";
  /** Turns it off: it cannot be used and is drawn quieter. */
  readonly disabled?: boolean;
  /** Has to be filled in before the form can be sent. */
  readonly required?: boolean;
  /** What goes before the tokens for the browser, such as `shipping`, or `off` to keep it from filling in. */
  readonly autoComplete?: string;
  /** The name in a form, which is sent `name.postalCode`, `name.places`, `name.street` and `name.building`. */
  readonly name?: string;
  /** Your own words for any of the built-in texts, by their key. */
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
  name,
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
  useFormReset(root, state.begin);
  const { path, street } = state.address;
  const context = {
    state,
    country,
    source,
    text,
    size,
    disabled,
    required,
    autoComplete,
    nameOf: (part: string) =>
      name === undefined ? undefined : `${name}.${part}`,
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
        {name !== undefined &&
          !disabled &&
          Object.entries({
            places: path.map((place) => place.name).join(""),
            street,
          }).map(([part, written]) => (
            <input
              key={part}
              type="hidden"
              name={`${name}.${part}`}
              value={written}
            />
          ))}
        <AddressAutofill
          autoComplete={disabled ? "off" : autoComplete}
          withLine={!state.isFar && state.address.street === ""}
          onFill={(names, line) => void state.fill(names, line)}
        />
      </div>
    </AddressContext>
  );
}
