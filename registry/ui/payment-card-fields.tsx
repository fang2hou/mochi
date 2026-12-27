"use client";

import {
  type ChangeEvent,
  type ComponentProps,
  type FocusEvent,
  type ReactNode,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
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
    name: "카드 소유자 이름",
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
    expiry: "Expiry date",
    code: "Security code",
    expiryHint: "MM/YY",
  },
};

interface DigitsInputProps extends Omit<
  ComponentProps<typeof Input>,
  "value" | "onChange"
> {
  readonly value: string;
  readonly format: (digits: string) => string;
  readonly read: (text: string) => string;
  readonly onDigits: (digits: string) => void;
}

const digitsBefore = (text: string, at: number) =>
  digitsOf(text.slice(0, at)).length;

function placeAfter(text: string, count: number) {
  let at = 0;
  for (let seen = 0; at < text.length && seen < count; at++)
    if (/\d/.test(text[at] ?? "")) seen++;
  return at;
}

// Groups the digits while they are typed and leaves the caret behind the digit it was at.
function DigitsInput({
  value,
  format,
  read,
  onDigits,
  ...rest
}: DigitsInputProps) {
  const field = useRef<HTMLInputElement>(null);
  const caret = useRef<number>(undefined);
  // What an input method is still writing.
  const [draft, setDraft] = useState<string>();
  const text = draft ?? format(value);
  useLayoutEffect(() => {
    if (caret.current === undefined || field.current === null) return;
    const at = placeAfter(field.current.value, caret.current);
    field.current.setSelectionRange(at, at);
    caret.current = undefined;
  });
  const take = (element: HTMLInputElement, erases: boolean) => {
    const at = element.selectionStart ?? element.value.length;
    let written = element.value;
    let count = digitsBefore(written, at);
    // Only the gap has gone: the digit before it is meant.
    if (erases && digitsOf(written) === digitsOf(text) && count > 0) {
      const place = placeAfter(written, count);
      written = written.slice(0, place - 1) + written.slice(place);
      count--;
    }
    // At the end it stays there, behind a zero or a slash that has come by itself.
    caret.current = at === element.value.length ? Infinity : count;
    setDraft(undefined);
    onDigits(read(written));
  };
  return (
    <Input
      {...rest}
      ref={field}
      inputMode="numeric"
      inputClassName="ui-tabular"
      value={text}
      onChange={(event: ChangeEvent<HTMLInputElement>) => {
        const { isComposing, inputType } = event.nativeEvent as InputEvent;
        if (isComposing) setDraft(event.currentTarget.value);
        else take(event.currentTarget, inputType === "deleteContentBackward");
      }}
      onCompositionEnd={(event) => take(event.currentTarget, false)}
    />
  );
}

export interface PaymentCardFieldsProps extends Omit<
  ComponentProps<"div">,
  "onChange"
> {
  readonly value: PaymentCardDetails;
  readonly onValueChange: (value: PaymentCardDetails) => void;
  // For the card beside the fields.
  readonly onPartChange?: (part: PaymentCardPart | undefined) => void;
  readonly errors?: Readonly<Partial<Record<PaymentCardPart, string>>>;
  readonly size?: FieldSize;
  readonly disabled?: boolean;
  readonly numberLabel?: string;
  readonly nameLabel?: string;
  readonly expiryLabel?: string;
  readonly codeLabel?: string;
  readonly expiryHint?: string;
}

// The fields of a card for a prototype, or for a page whose payment provider allows it. They check, keep and send
// nothing. In a shop card data belongs into the fields of the payment provider, which stand in the same place.
export function PaymentCardFields({
  value,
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
  ...rest
}: PaymentCardFieldsProps) {
  const words = useUiText(fieldTexts, {
    number: numberLabel,
    name: nameLabel,
    expiry: expiryLabel,
    code: codeLabel,
    expiryHint,
  });
  const network = networkOf(value.number);
  const { codeLength } = ruleOf(network);
  const change = (part: Partial<PaymentCardDetails>) =>
    onValueChange({ ...value, ...part });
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
              code: value.code.slice(0, ruleOf(networkOf(number)).codeLength),
            })
          }
        />,
      )}
      {field(
        "expiry",
        <DigitsInput
          size={size}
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
          autoComplete="cc-csc"
          placeholder={"1234".slice(0, codeLength)}
          value={value.code}
          format={(digits) => digits}
          read={(text) => digitsOf(text).slice(0, codeLength)}
          onDigits={(code) => change({ code })}
        />,
      )}
      {field(
        "name",
        <Input
          size={size}
          autoComplete="cc-name"
          spellCheck={false}
          value={value.name}
          onChange={(event) => change({ name: event.currentTarget.value })}
        />,
      )}
    </div>
  );
}

export interface PaymentCardFormProps extends PaymentCardFieldsProps {
  // What else the card is to look like.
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
  value,
  ...rest
}: PaymentCardFormProps) {
  const [focus, setFocus] = useState<PaymentCardPart>();
  return (
    <div className={classes("ui-payment-card-form", className)} style={style}>
      <div className="ui-payment-card-form__row">
        <PaymentCard {...card} {...value} focus={focus} />
        <PaymentCardFields
          {...rest}
          value={value}
          onPartChange={(part) => {
            setFocus(part);
            onPartChange?.(part);
          }}
        />
      </div>
    </div>
  );
}
