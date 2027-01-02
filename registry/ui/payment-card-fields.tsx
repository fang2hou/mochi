"use client";

import {
  type ComponentProps,
  type FocusEvent,
  type ReactNode,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { DigitsInput } from "./digits-input";
import { Field, FieldLabel, FieldMessage } from "./field";
import type { FieldSize } from "./field-box";
import { Input } from "./input";
import { classes } from "./part";
import {
  PaymentCard,
  type PaymentCardPart,
  type PaymentCardProps,
} from "./payment-card";
import {
  digitsOf,
  expiryDigits,
  formatCardNumber,
  formatExpiry,
  longestNumber,
  networkOf,
  ruleOf,
} from "./payment-number";
import { useUiText } from "./ui-text";
import { useFormValue, useWrittenText } from "./use-form-value";
import { useJoinedRef } from "./use-joined-ref";
import "./payment-card-fields.css";

export interface PaymentCardDetails {
  // Digits alone, here and in the expiry, which is month and year.
  readonly number: string;
  readonly name: string;
  readonly expiry: string;
  readonly code: string;
}

export const emptyCard: PaymentCardDetails = {
  number: "",
  name: "",
  expiry: "",
  code: "",
};

const fieldTexts = {
  ja: {
    number: "カード番号",
    name: "カード名義",
    expiry: "有効期限",
    code: "セキュリティコード",
    expiryHint: "MM/YY",
  },
  zh: {
    number: "卡号",
    name: "持卡人姓名",
    expiry: "有效期",
    code: "安全码",
    expiryHint: "MM/YY",
  },
  "zh-Hant": {
    number: "卡號",
    name: "持卡人姓名",
    expiry: "有效期限",
    code: "安全碼",
    expiryHint: "MM/YY",
  },
  ko: {
    number: "카드 번호",
    name: "카드에 적힌 이름",
    expiry: "유효기간",
    code: "보안 코드",
    expiryHint: "MM/YY",
  },
  fr: {
    number: "Numéro de carte",
    name: "Nom sur la carte",
    expiry: "Date d’expiration",
    code: "Code de sécurité",
    expiryHint: "MM/AA",
  },
  en: {
    number: "Card number",
    name: "Name on card",
    expiry: "Expiration date",
    code: "Security code",
    expiryHint: "MM/YY",
  },
};

// Before the network is known the code may be one of four digits.
function longestCode(number: string) {
  const network = networkOf(number);
  return network === undefined ? 4 : ruleOf(network).codeLength;
}

export interface PaymentCardFieldsProps extends Omit<
  ComponentProps<"div">,
  "defaultValue" | "onChange"
> {
  /** The controlled payment card field values. */
  readonly value?: PaymentCardDetails | undefined;
  /** The initial payment card field values, when uncontrolled. */
  readonly defaultValue?: PaymentCardDetails;
  /** Called with the complete card details object whenever any field changes. */
  readonly onValueChange?: (value: PaymentCardDetails) => void;
  /**
   * Called with the currently focused field key to highlight it on a companion `PaymentCard`, or `undefined` on blur.
   */
  readonly onPartChange?: (part: PaymentCardPart | undefined) => void;
  /** Validation error messages keyed by card field name and displayed beneath each input. */
  readonly errors?: Readonly<Partial<Record<PaymentCardPart, string>>>;
  /**
   * Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and
   * tables.
   */
  readonly size?: FieldSize;
  /** Disables interaction and renders it in a muted state. */
  readonly disabled?: boolean;
  /** Overrides the default text for the card number field label. */
  readonly numberLabel?: string;
  /** Overrides the default text for the cardholder name field label. */
  readonly nameLabel?: string;
  /** Overrides the default text for the expiration date field label. */
  readonly expiryLabel?: string;
  /** Overrides the default text for the security code field label. */
  readonly codeLabel?: string;
  /** Placeholder format hint inside the empty expiration date field, such as `MM/YY`. */
  readonly expiryHint?: string;
}

// The fields of a card for a prototype, or for a page whose payment provider allows it. They check, keep and send
// nothing. In a shop card data belongs into the fields of the payment provider, which stand in the same place.
export function PaymentCardFields({
  value: givenValue,
  defaultValue = emptyCard,
  onValueChange,
  onPartChange,
  errors = {},
  size,
  disabled,
  numberLabel,
  nameLabel,
  expiryLabel,
  codeLabel,
  expiryHint,
  className,
  onFocus,
  onBlur,
  ref,
  ...rest
}: PaymentCardFieldsProps) {
  const fields = useRef<HTMLDivElement>(null);
  const [value, setValue, hold] = useFormValue(
    { value: givenValue, defaultValue, onValueChange },
    useJoinedRef(fields, ref),
  );
  // A password manager takes all fields outside a form for those of one card and shares its number out among them.
  const formId = useId();
  const [isLoose, setLoose] = useState(false);
  useLayoutEffect(() => {
    setLoose(fields.current?.closest("form") === null);
  }, []);
  const form = isLoose ? formId : undefined;
  const words = useUiText(fieldTexts, {
    number: numberLabel,
    name: nameLabel,
    expiry: expiryLabel,
    code: codeLabel,
    expiryHint,
  });
  const network = networkOf(value.number);
  const { codeLength } = ruleOf(network);
  // A filler goes on to the next field before the last one has been drawn.
  const latest = useRef(value);
  const [, setTurn] = useState(0);
  useLayoutEffect(() => {
    latest.current = value;
  });
  const change = (part: Partial<PaymentCardDetails>) => {
    latest.current = { ...latest.current, ...part };
    setTurn((turn) => turn + 1);
    setValue(latest.current);
  };
  const name = useWrittenText(value.name, (input) =>
    change({ name: input.value }),
  );
  const partOf = (event: FocusEvent<HTMLDivElement>) =>
    (event.target as Element).closest<HTMLElement>("[data-part]")?.dataset[
      "part"
    ] as PaymentCardPart | undefined;
  const field = (part: PaymentCardPart, control: ReactNode) => (
    <Field
      className={`ui-payment-card-fields__${part}`}
      data-part={part}
      invalid={errors[part] !== undefined}
      disabled={disabled}
    >
      <FieldLabel>{words[part]}</FieldLabel>
      {control}
      <FieldMessage error={errors[part]} />
    </Field>
  );
  return (
    <div
      {...rest}
      ref={hold}
      className={classes("ui-payment-card-fields", className)}
      onFocus={(event) => {
        onFocus?.(event);
        onPartChange?.(partOf(event));
      }}
      onBlur={(event) => {
        onBlur?.(event);
        if (!event.currentTarget.contains(event.relatedTarget))
          onPartChange?.(undefined);
      }}
    >
      {field(
        "number",
        <DigitsInput
          size={size}
          form={form}
          autoComplete="cc-number"
          placeholder="1234 1234 1234 1234"
          value={value.number}
          format={formatCardNumber}
          read={(text) =>
            digitsOf(text).slice(0, longestNumber(networkOf(text)))
          }
          onDigits={(number) =>
            change({
              number,
              code: latest.current.code.slice(0, longestCode(number)),
            })
          }
        />,
      )}
      {field(
        "expiry",
        <DigitsInput
          size={size}
          form={form}
          autoComplete="cc-exp"
          placeholder={words.expiryHint}
          value={value.expiry}
          format={formatExpiry}
          read={expiryDigits}
          onDigits={(expiry) => change({ expiry })}
        />,
      )}
      {field(
        "code",
        <DigitsInput
          size={size}
          form={form}
          autoComplete="cc-csc"
          placeholder={"1234".slice(0, codeLength)}
          value={value.code}
          format={(digits) => digits}
          read={(text) =>
            digitsOf(text).slice(0, longestCode(latest.current.number))
          }
          onDigits={(code) => change({ code })}
        />,
      )}
      {field(
        "name",
        <Input
          size={size}
          form={form}
          autoComplete="cc-name"
          spellCheck={false}
          value={value.name}
          {...name}
        />,
      )}
      {isLoose && <form id={formId} hidden />}
    </div>
  );
}

export interface PaymentCardFormProps extends PaymentCardFieldsProps {
  /** Visual options forwarded to the companion `PaymentCard` preview. */
  readonly card?: Pick<
    PaymentCardProps,
    "accepted" | "color" | "marks" | "markTone" | "tilt"
  >;
}

// The fields with the card that shows them, side by side where there is room.
export function PaymentCardForm({
  card,
  className,
  style,
  onPartChange,
  value: givenValue,
  defaultValue = emptyCard,
  onValueChange,
  ...rest
}: PaymentCardFormProps) {
  const [value, setValue, hold] = useFormValue<
    PaymentCardDetails,
    [],
    HTMLDivElement
  >({ value: givenValue, defaultValue, onValueChange });
  const [focus, setFocus] = useState<PaymentCardPart>();
  return (
    <div
      ref={hold}
      className={classes("ui-payment-card-form", className)}
      style={style}
    >
      <div className="ui-payment-card-form__row">
        <PaymentCard {...card} {...value} focus={focus} />
        <PaymentCardFields
          {...rest}
          value={value}
          onValueChange={setValue}
          onPartChange={(part) => {
            setFocus(part);
            onPartChange?.(part);
          }}
        />
      </div>
    </div>
  );
}
