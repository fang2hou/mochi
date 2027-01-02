"use client";

import { Input as BaseInput } from "@base-ui/react/input";
import {
  type ReactNode,
  type Ref,
  type RefObject,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { type AddressCountry, postalCodeIn } from "./address";
import { japan } from "./address-japan";
import { Field, FieldLabel, FieldMessage } from "./field";
import { FieldBox, fieldIconSize } from "./field-box";
import { still } from "./glide";
import { Icon } from "./icon";
import { classes } from "./part";
import { PostalIcon } from "./postal-icon";
import { typedCode } from "./postal-code";
import { tokenMs } from "./presence";
import { useUiText } from "./ui-text";
import { useTextReset, useWrittenText } from "./use-form-value";
import { useJoinedRef } from "./use-joined-ref";
import "./postal-code-field.css";

const texts = {
  ja: {
    label: "郵便番号",
    incomplete: "郵便番号は{n}桁で入力してください",
  },
  zh: {
    label: "邮政编码",
    incomplete: "请输入 {n} 位邮政编码",
  },
  "zh-Hant": {
    label: "郵遞區號",
    incomplete: "請輸入 {n} 碼郵遞區號",
  },
  ko: {
    label: "우편번호",
    incomplete: "우편번호 {n}자리를 입력해 주세요",
  },
  fr: {
    label: "Code postal",
    incomplete: "Saisissez un code postal à {n} chiffres",
  },
  en: {
    label: "Postal code",
    incomplete: "Enter a {n}-digit postal code",
  },
};

export interface PostalCodeFieldProps {
  /** The code as the country writes it, such as `150-0001`. */
  readonly value?: string;
  /** The value it begins with; from then on it keeps it itself. */
  readonly defaultValue?: string;
  /** Called with the code at every change, also while it is not whole yet. */
  readonly onValueChange?: (value: string) => void;
  /** Called with the text when a whole address was pasted. Without it only its code is taken. */
  readonly onAddress?: (text: string) => void;
  /** The country whose codes are typed, which says how many digits there are and how they are written. */
  readonly country?: AddressCountry;
  /** The label over the field; without it the built-in one for the postal code. */
  readonly label?: ReactNode;
  /** Stands after the label, such as “optional” or a badge. */
  readonly note?: ReactNode;
  /** What to know before typing. An error takes its place. */
  readonly description?: ReactNode;
  /** What is wrong with the code, shown below the field. Without it a code that is too short is reported by itself. */
  readonly error?: string;
  /** `regular` in a form, `large` for an address that is the whole task. */
  readonly size?: "large" | "regular";
  /** Turns it off: it cannot be used and is drawn quieter. */
  readonly disabled?: boolean;
  /** Has to be filled in before the form can be sent. */
  readonly required?: boolean;
  /** Shows that the code is being looked up. */
  readonly loading?: boolean;
  /** The name under which the form sends the value. */
  readonly name?: string;
  /** The token for the browser, such as `shipping postal-code`, or `off`. */
  readonly autoComplete?: string;
  /** Adds classes to its outermost element. */
  readonly className?: string;
  /** Leads to the field itself. */
  readonly ref?: Ref<HTMLInputElement>;
  /** Leads to the frame of the field, such as to hang a popup on it. */
  readonly boxRef?: Ref<HTMLSpanElement>;
}

// A code that was not typed here comes up from below, so that one sees it arrive.
function useArrival(
  field: RefObject<HTMLInputElement | null>,
  value: string,
  typed: RefObject<string>,
) {
  useLayoutEffect(() => {
    if (value === typed.current) return;
    typed.current = value;
    const input = field.current;
    if (input === null || value === "" || still()) return;
    input.animate(
      [
        { opacity: 0, translate: "0 8px" },
        { opacity: 1, translate: "0 0" },
      ],
      {
        duration: tokenMs("--duration-release", input.ownerDocument),
        easing:
          getComputedStyle(input).getPropertyValue("--spring-snappy").trim() ||
          "ease-out",
      },
    );
  }, [field, value, typed]);
}

// 〒 and seven digits: the hyphen comes by itself, full-width digits and a pasted code are taken as they are.
export function PostalCodeField({
  value,
  defaultValue = "",
  onValueChange,
  onAddress,
  country = japan,
  label,
  note,
  description,
  error,
  size = "regular",
  disabled = false,
  required,
  loading = false,
  name,
  autoComplete = "postal-code",
  className,
  ref,
  boxRef,
}: PostalCodeFieldProps) {
  const text = useUiText(texts);
  const [own, setOwn] = useState(defaultValue);
  const code = value ?? own;
  // An input method writes into the field itself until it is done.
  const [composed, setComposed] = useState<string>();
  const [left, setLeft] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const typed = useRef(code);
  useTextReset(field, code);
  const caret = useRef<number>(undefined);
  const [, setTurn] = useState(0);
  useArrival(field, code, typed);
  useLayoutEffect(() => {
    const at = caret.current;
    caret.current = undefined;
    if (
      at !== undefined &&
      field.current?.ownerDocument.activeElement === field.current
    )
      field.current?.setSelectionRange(at, at);
  });

  const take = (raw: string, at: number) => {
    const found = postalCodeIn(country, raw);
    if (found !== undefined && found.rest !== "" && onAddress !== undefined) {
      onAddress(raw);
      return;
    }
    const next = typedCode(
      country,
      found === undefined ? raw : country.writePostalCode(found.digits),
      found === undefined ? at : raw.length,
      code,
    );
    caret.current = next.caret;
    setTurn((turn) => turn + 1);
    if (next.isWhole) setLeft(false);
    if (next.written === code) return;
    typed.current = next.written;
    setOwn(next.written);
    onValueChange?.(next.written);
  };

  const heard = useWrittenText(code, (input, event) => {
    const raw = input.value;
    if ("isComposing" in event && event.isComposing) setComposed(raw);
    take(raw, input.selectionStart ?? raw.length);
  });
  const digits = code.replace(/\D/g, "").length;
  const isShort = left && digits > 0 && digits < country.postalDigits;
  const complaint =
    error ??
    (isShort
      ? text.incomplete.replace("{n}", `${country.postalDigits}`)
      : undefined);
  return (
    <Field
      className={classes("ui-postal-code", className)}
      invalid={complaint !== undefined}
      disabled={disabled}
    >
      <FieldLabel note={note}>{label ?? text.label}</FieldLabel>
      <FieldBox
        ref={boxRef}
        size={size}
        className="ui-postal-code__box"
        leading={
          country.postalMark === "〒" ? (
            <Icon icon={PostalIcon} size={fieldIconSize[size]} />
          ) : undefined
        }
      >
        <BaseInput
          ref={useJoinedRef(field, ref)}
          className="ui-field-box__control ui-postal-code__input"
          type="text"
          inputMode="numeric"
          name={name}
          autoComplete={autoComplete}
          autoCorrect="off"
          spellCheck={false}
          required={required}
          aria-busy={loading || undefined}
          value={composed ?? code}
          onChange={heard.onChange}
          onInput={heard.onInput}
          onCompositionEnd={() => setComposed(undefined)}
          onFocus={() => setLeft(false)}
          onBlur={(event) => {
            heard.onBlur(event);
            setComposed(undefined);
            setLeft(true);
          }}
        />
      </FieldBox>
      <FieldMessage error={complaint}>{description}</FieldMessage>
    </Field>
  );
}
