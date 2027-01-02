"use client";

import { ChevronDown, RotateCw } from "lucide-react";
import { type ReactNode, useRef, useState } from "react";
import type { AddressPath } from "./address";
import { tokenOf } from "./address-filled";
import { useAddressContext } from "./address-root";
import { codeOf, codeToUse, placeOf } from "./address-texts";
import { Button } from "./button";
import { Icon } from "./icon";
import { textIn } from "./locale";
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuGroupLabel,
  MenuTrigger,
} from "./menu";
import { PostalCodeField } from "./postal-code-field";
import { useUiLocale } from "./ui-text";
import { DangerSign } from "./state-sign";
import type { AddressNote } from "./use-address";
import { wholeNumbers } from "./whole-numbers";
import "./address-postal-code.css";

const nameOf = (path: AddressPath) =>
  path
    .slice(-2)
    .map(({ name }) => name)
    .join("");

interface LineProps {
  readonly children: ReactNode;
  readonly action?: ReactNode;
  readonly tone?: "danger";
}

const Line = ({ children, action, tone }: LineProps) => (
  <span className="ui-address-note" data-tone={tone}>
    <span>
      {tone !== undefined && (
        <Icon icon={DangerSign} size={14} className="ui-field__sign" />
      )}
      {wholeNumbers(children)}
    </span>
    {action}
  </span>
);

export interface AddressPostalCodeProps {
  /** The label above the field. Defaults to the built-in postal code label. */
  readonly label?: ReactNode;
  /** Content shown after the label, such as a badge. */
  readonly note?: ReactNode;
  /** Helper text shown before input. Replaced by the resolved place name or a validation error. */
  readonly description?: ReactNode;
  /**
   * Validation error message shown below the field. By default, unrecognized postal codes report an error
   * automatically.
   */
  readonly error?: string;
}

// The postal code of the address. It finds the places and follows them, and says so when the two do not agree.
export function AddressPostalCode({
  label,
  note: labelNote,
  description,
  error,
}: AddressPostalCodeProps) {
  const {
    state,
    country,
    text,
    size,
    disabled,
    required,
    autoComplete,
    nameOf: nameIn,
    postalCode,
  } = useAddressContext();
  const locale = useUiLocale();
  const box = useRef<HTMLSpanElement>(null);
  const { address, note, trouble } = state;

  // Without the code the message is about the one that was just there.
  const quick = (
    words: string,
    onPress: () => void,
    icon?: typeof RotateCw,
  ) => (
    <Button
      tone="secondary"
      size="compact"
      leading={icon && <Icon icon={icon} size={14} />}
      onClick={onPress}
    >
      {words}
    </Button>
  );
  const answer = () => {
    if (trouble === "failed")
      return (
        <Line
          tone="danger"
          action={quick(text.retry, state.retryCode, RotateCw)}
        >
          {text.failedCode}
        </Line>
      );
    if (state.slow) return <Line>{text.slow}</Line>;
    if (note === undefined) return wholeNumbers(description);
    if (note.kind === "choose")
      return (
        <Line
          action={
            <CodeMenu key={address.path.length} note={note} anchor={box} />
          }
        >
          {text.severalCodes}
        </Line>
      );
    if (note.kind === "differs") {
      const code = country.writePostalCode(note.code);
      return (
        <Line
          action={quick(textIn(codeToUse, locale)(code), () =>
            state.chooseCode(note.code),
          )}
        >
          {textIn(codeOf, locale)(nameOf(address.path), code)}
        </Line>
      );
    }
    const [first] = note.hits;
    return (
      <Line action={quick(text.usePlace, () => state.takePlaces(note.hits))}>
        {textIn(placeOf, locale)(address.postalCode, nameOf(first?.path ?? []))}
      </Line>
    );
  };
  return (
    <PostalCodeField
      ref={postalCode}
      boxRef={box}
      country={country}
      value={address.postalCode}
      onValueChange={state.typeCode}
      onAddress={(written) => void state.read(written)}
      label={label}
      note={labelNote}
      description={answer()}
      error={error ?? (trouble === "unknown" ? text.unknown : undefined)}
      size={size}
      disabled={disabled}
      required={required}
      loading={state.looking}
      autoComplete={tokenOf(autoComplete, "postal-code")}
      name={nameIn("postalCode")}
    />
  );
}

interface CodeMenuProps {
  readonly note: Extract<AddressNote, { readonly kind: "choose" }>;
  readonly anchor: { readonly current: HTMLElement | null };
}

function CodeMenu({ note, anchor }: CodeMenuProps) {
  const { state, country, text } = useAddressContext();
  const [open, setOpen] = useState(note.opens);
  return (
    <Menu
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) state.goTo("lines");
      }}
    >
      <MenuTrigger
        render={
          <Button
            tone="secondary"
            size="compact"
            trailing={<Icon icon={ChevronDown} size={14} />}
          >
            {text.chooseCode}
          </Button>
        }
      />
      <MenuContent
        anchor={() => anchor.current}
        align="start"
        label={text.which}
        className="ui-address-codes"
        finalFocus={false}
      >
        <MenuGroup>
          <MenuGroupLabel>{text.which}</MenuGroupLabel>
          {note.choices.map(([code, part]) => (
            <MenuItem key={code} onClick={() => state.chooseCode(code)}>
              <span className="ui-tabular">
                {country.writePostalCode(code)}
              </span>
              <span className="ui-address-codes__part" lang={country.language}>
                {part}
              </span>
            </MenuItem>
          ))}
        </MenuGroup>
      </MenuContent>
    </Menu>
  );
}
