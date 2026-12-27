"use client";

import { Radio as BaseRadio } from "@base-ui/react/radio";
import { Building2, ChevronDown, CreditCard, Store } from "lucide-react";
import {
  Children,
  createContext,
  type ComponentProps,
  isValidElement,
  type ReactElement,
  type ReactNode,
  use,
  useId,
  useMemo,
  useState,
} from "react";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./collapsible";
import { Icon } from "./icon";
import { classes } from "./part";
import type { PaymentMarkTone } from "./payment-mark";
import { ApplePayMark, GooglePayMark, PayPalMark } from "./payment-marks";
import { AlipayMark, WeChatPayMark } from "./payment-marks-china";
import { PayPayMark } from "./payment-marks-japan";
import { type PaymentMethodKind, usualFirst } from "./payment-order";
import { pressClass, pressWholeClass } from "./press";
import { RadioGroup } from "./radio-group";
import { useUiLocale, useUiText } from "./ui-text";
import "./payment-method.css";

export type { PaymentMethodKind } from "./payment-order";

const methodTexts = {
  ja: {
    label: "支払い方法",
    more: "その他の支払い方法",
    card: "クレジットまたはデビットカード",
    alipay: "Alipay",
    wechatPay: "WeChat Pay",
    bank: "銀行振込",
    cash: "コンビニ決済",
  },
  zh: {
    label: "支付方式",
    more: "更多支付方式",
    card: "银行卡",
    alipay: "支付宝",
    wechatPay: "微信支付",
    bank: "银行转账",
    cash: "门店付款",
  },
  "zh-Hant": {
    label: "付款方式",
    more: "其他付款方式",
    card: "信用卡或簽帳金融卡",
    alipay: "支付寶",
    wechatPay: "微信支付",
    bank: "銀行轉帳",
    cash: "超商代碼繳費",
  },
  ko: {
    label: "결제 수단",
    more: "다른 결제 수단",
    card: "신용카드 또는 체크카드",
    alipay: "Alipay",
    wechatPay: "WeChat Pay",
    bank: "계좌이체",
    cash: "편의점 결제",
  },
  fr: {
    label: "Moyen de paiement",
    more: "Autres moyens de paiement",
    card: "Carte bancaire",
    alipay: "Alipay",
    wechatPay: "WeChat Pay",
    bank: "Virement bancaire",
    cash: "Espèces en magasin",
  },
  en: {
    label: "Payment method",
    more: "More ways to pay",
    card: "Credit or debit card",
    alipay: "Alipay",
    wechatPay: "WeChat Pay",
    bank: "Bank transfer",
    cash: "Cash at a store",
  },
};

const usualMarks: Readonly<Record<PaymentMethodKind, ReactNode>> = {
  saved: <Icon icon={CreditCard} size={20} />,
  card: <Icon icon={CreditCard} size={20} />,
  "apple-pay": <ApplePayMark />,
  "google-pay": <GooglePayMark />,
  paypal: <PayPalMark />,
  paypay: <PayPayMark />,
  alipay: <AlipayMark />,
  "wechat-pay": <WeChatPayMark />,
  bank: <Icon icon={Building2} size={20} />,
  cash: <Icon icon={Store} size={20} />,
};

function useMethodName(kind: PaymentMethodKind | undefined) {
  const words = useUiText(methodTexts, undefined, use(Listed).locale);
  switch (kind) {
    case "apple-pay":
      return "Apple Pay";
    case "google-pay":
      return "Google Pay";
    case "paypal":
      return "PayPal";
    case "paypay":
      return "PayPay";
    case "alipay":
      return words.alipay;
    case "wechat-pay":
      return words.wechatPay;
    case "bank":
      return words.bank;
    case "cash":
      return words.cash;
    default:
      return words.card;
  }
}

interface Listed {
  readonly chosen: string | undefined;
  readonly locale: string | undefined;
  readonly isDisabled: boolean;
}

const Listed = createContext<Listed>({
  chosen: undefined,
  locale: undefined,
  isDisabled: false,
});

export interface PaymentMethodProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  readonly value: string;
  // Gives it its name, its icon and its place in the list. Without it `name` and `mark` say what it is.
  readonly kind?: PaymentMethodKind;
  readonly name?: ReactNode;
  readonly note?: ReactNode;
  // An icon or image of your own, or a `PaymentCard` in `mini`, in place of the usual one of the kind.
  readonly mark?: ReactNode;
  // At the end of the row, such as a badge.
  readonly trailing?: ReactNode;
  readonly disabled?: boolean;
  // What it needs. It opens in the row once the row is chosen.
  readonly children?: ReactNode;
}

export function PaymentMethod({
  value,
  kind,
  name,
  note,
  mark,
  trailing,
  disabled = false,
  className,
  children,
  ...rest
}: PaymentMethodProps) {
  const list = use(Listed);
  const isChosen = list.chosen === value;
  const usualName = useMethodName(kind);
  const names = useId();
  return (
    <Collapsible
      {...rest}
      open={isChosen}
      className={classes("ui-payment-method ui-lined", className)}
      data-chosen={isChosen || undefined}
      data-disabled={disabled || list.isDisabled || undefined}
    >
      <label
        className={`ui-payment-method__head ui-touch ui-hover-fade ${pressWholeClass}`}
      >
        <span className="ui-payment-method__mark">
          {mark ?? usualMarks[kind ?? "card"]}
        </span>
        <span className="ui-payment-method__text ui-ink-box" id={names}>
          <span className="ui-payment-method__name">{name ?? usualName}</span>
          {note !== undefined && (
            <span className="ui-payment-method__note">{note}</span>
          )}
        </span>
        {trailing !== undefined && (
          <span className="ui-payment-method__trailing">{trailing}</span>
        )}
        <BaseRadio.Root
          value={value}
          disabled={disabled}
          aria-labelledby={names}
          className={`ui-radio ${pressClass}`}
        />
      </label>
      {Children.count(children) > 0 && (
        <CollapsiblePanel framed className="ui-payment-method__panel">
          {/* The arrows belong to the fields in it, not to the choice around them. */}
          <div onKeyDown={(event) => event.stopPropagation()}>{children}</div>
        </CollapsiblePanel>
      )}
    </Collapsible>
  );
}

type MethodElement = ReactElement<PaymentMethodProps>;

export interface PaymentMethodListProps extends Omit<
  ComponentProps<"div">,
  "children" | "defaultValue"
> {
  readonly value: string | undefined;
  readonly onValueChange: (value: string) => void;
  // How many stand in the list; the others wait under one more line.
  readonly shown?: number;
  // Off for an order of your own.
  readonly byLocale?: boolean;
  readonly locale?: string;
  readonly label?: string;
  readonly moreLabel?: string;
  // By itself a mark has its colours under the pointer and once it is chosen, and is quiet otherwise.
  readonly markTone?: PaymentMarkTone;
  readonly disabled?: boolean;
  // `PaymentMethod` elements, each directly.
  readonly children: ReactNode;
}

const isMethod = (child: ReactNode): child is MethodElement =>
  isValidElement<Partial<PaymentMethodProps>>(child) &&
  child.props.value !== undefined;

// One list of the ways to pay, with those that are usual in the country first.
export function PaymentMethodList({
  value,
  onValueChange,
  shown = 4,
  byLocale = true,
  locale: givenLocale,
  label,
  moreLabel,
  markTone = "auto",
  disabled = false,
  className,
  children,
  ...rest
}: PaymentMethodListProps) {
  const locale = useUiLocale(givenLocale);
  const words = useUiText(methodTexts, { label, more: moreLabel }, givenLocale);
  const methods = useMemo(() => {
    const given = Children.toArray(children).filter(isMethod);
    return byLocale
      ? usualFirst(given, ({ props }) => props.kind, locale)
      : given;
  }, [children, byLocale, locale]);
  // One more line for a single way to pay would save nothing.
  const cut = methods.length > shown + 1 ? shown : methods.length;
  const others = methods.slice(cut);
  const hidden = others.find(({ props }) => props.value === value);
  const [open, setOpen] = useState(hidden !== undefined);
  const listed = useMemo(
    () => ({ chosen: value, locale: givenLocale, isDisabled: disabled }),
    [value, givenLocale, disabled],
  );
  return (
    <Listed value={listed}>
      <RadioGroup<string>
        lang={givenLocale}
        {...rest}
        aria-label={words.label}
        disabled={disabled}
        data-mark-tone={markTone}
        value={value ?? ""}
        onValueChange={(next) => onValueChange(next)}
        className={classes("ui-payment-method-list", className)}
      >
        {methods.slice(0, cut)}
        {others.length > 0 && (
          <Collapsible open={open} onOpenChange={setOpen}>
            <CollapsibleTrigger
              render={
                <button
                  type="button"
                  className={`ui-payment-method-list__more ${pressClass}`}
                />
              }
            >
              <span className="ui-payment-method__mark">
                <Icon icon={ChevronDown} size={20} />
              </span>
              <span className="ui-payment-method-list__more-label">
                {words.more}
              </span>
              <span className="ui-payment-method-list__more-count ui-tabular">
                {!open && hidden !== undefined ? (
                  <MethodName {...hidden.props} />
                ) : (
                  others.length
                )}
              </span>
            </CollapsibleTrigger>
            <CollapsiblePanel className="ui-payment-method-list__rest">
              {others}
            </CollapsiblePanel>
          </Collapsible>
        )}
      </RadioGroup>
    </Listed>
  );
}

function MethodName({ kind, name }: Pick<PaymentMethodProps, "kind" | "name">) {
  const usualName = useMethodName(kind);
  return name ?? usualName;
}
