"use client";

import { Radio as BaseRadio } from "@base-ui/react/radio";
import { ChevronDown, CreditCard, type LucideIcon } from "lucide-react";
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
import {
  BankTransferIcon,
  CashOnDeliveryIcon,
  ContactlessIcon,
  ConvenienceStoreIcon,
  GiftCardIcon,
  PayLaterIcon,
  PhoneBillIcon,
  WalletIcon,
} from "./payment-icons";
import type { PaymentMarkTone } from "./payment-mark";
import {
  groupOf,
  inGroups,
  type PaymentMethodGroup,
  type PaymentMethodKind,
  usualFirst,
} from "./payment-order";
import { pressClass, pressWholeClass } from "./press";
import { RadioGroup } from "./radio-group";
import { languageOf, type UiLanguage, useUiLocale, useUiText } from "./ui-text";
import { useFormChoice } from "./use-form-value";
import "./payment-method.css";

export type { PaymentMethodKind } from "./payment-order";

const methodTexts = {
  ja: {
    label: "支払い方法",
    more: "その他の支払い方法",
    card: "クレジットまたは\u200bデビットカード",
    alipay: "Alipay",
    wechatPay: "WeChat Pay",
    bank: "銀行振込",
    cash: "コンビニ決済",
    wallet: "ウォレット",
    contactless: "電子マネー",
    carrier: "キャリア決済",
    later: "後払い",
    other: "コンビニ、銀行振込など",
    lastUsed: "前回の支払い方法",
    eCny: "デジタル人民元",
    cashOnDelivery: "代金引換",
    giftCard: "ギフトカード",
  },
  zh: {
    label: "支付方式",
    more: "更多支付方式",
    card: "银行卡",
    alipay: "支付宝",
    wechatPay: "微信支付",
    bank: "银行转账",
    cash: "门店付款",
    wallet: "电子钱包",
    contactless: "感应支付",
    carrier: "计入手机账单",
    later: "先买后付",
    other: "门店、转账及其他",
    lastUsed: "上次使用",
    eCny: "数字人民币",
    cashOnDelivery: "货到付款",
    giftCard: "礼品卡",
  },
  "zh-Hant": {
    label: "付款方式",
    more: "其他付款方式",
    card: "信用卡或簽帳金融卡",
    alipay: "支付寶",
    wechatPay: "微信支付",
    bank: "銀行轉帳",
    cash: "超商代碼繳費",
    wallet: "電子錢包",
    contactless: "感應支付",
    carrier: "併入電信帳單",
    later: "先買後付",
    other: "超商、轉帳與其他",
    lastUsed: "上次使用",
    eCny: "數位人民幣",
    cashOnDelivery: "貨到付款",
    giftCard: "禮品卡",
  },
  ko: {
    label: "결제 수단",
    more: "다른 결제 수단",
    card: "신용카드 또는 체크카드",
    alipay: "Alipay",
    wechatPay: "WeChat Pay",
    bank: "계좌이체",
    cash: "편의점 결제",
    wallet: "간편결제",
    contactless: "터치 결제",
    carrier: "휴대폰 결제",
    later: "후불 결제",
    other: "편의점, 계좌이체 등",
    lastUsed: "최근 사용한 수단",
    eCny: "디지털 위안화",
    cashOnDelivery: "상품을 받을 때 결제",
    giftCard: "기프트카드",
  },
  fr: {
    label: "Moyen de paiement",
    more: "Autres moyens de paiement",
    card: "Carte bancaire",
    alipay: "Alipay",
    wechatPay: "WeChat Pay",
    bank: "Virement bancaire",
    cash: "Espèces en magasin",
    wallet: "Portefeuilles numériques",
    contactless: "Sans contact",
    carrier: "Sur la facture mobile",
    later: "Paiement différé",
    other: "Magasin, virement et autres",
    lastUsed: "Utilisé la dernière fois",
    eCny: "Yuan numérique",
    cashOnDelivery: "Paiement à la livraison",
    giftCard: "Carte cadeau",
  },
  en: {
    label: "Payment method",
    more: "More ways to pay",
    card: "Credit or debit card",
    alipay: "Alipay",
    wechatPay: "WeChat Pay",
    bank: "Bank transfer",
    cash: "Cash at a store",
    wallet: "Wallets",
    contactless: "Contactless",
    carrier: "Charge to phone bill",
    later: "Pay later",
    other: "Other methods",
    lastUsed: "Last used",
    eCny: "e-CNY",
    cashOnDelivery: "Cash on delivery",
    giftCard: "Gift card",
  },
};

const iconOfKind: Readonly<Partial<Record<PaymentMethodKind, LucideIcon>>> = {
  bank: BankTransferIcon,
  cash: ConvenienceStoreIcon,
  "cash-on-delivery": CashOnDeliveryIcon,
  "gift-card": GiftCardIcon,
};

const iconOfGroup: Readonly<Record<PaymentMethodGroup, LucideIcon>> = {
  card: CreditCard,
  wallet: WalletIcon,
  contactless: ContactlessIcon,
  carrier: PhoneBillIcon,
  later: PayLaterIcon,
  other: WalletIcon,
};

const brandNames: Readonly<Partial<Record<PaymentMethodKind, string>>> = {
  "apple-pay": "Apple Pay",
  "google-pay": "Google Pay",
  paypal: "PayPal",
  "amazon-pay": "Amazon Pay",
  paypay: "PayPay",
  "rakuten-pay": "Rakuten Pay",
  "d-barai": "d Barai",
  "au-pay": "au PAY",
  merpay: "Merpay",
  famipay: "FamiPay",
  "shop-pay": "Shop Pay",
  venmo: "Venmo",
  "cash-app-pay": "Cash App Pay",
  id: "iD",
  quicpay: "QUICPay",
  "rakuten-edy": "Rakuten Edy",
  nanaco: "nanaco",
  docomo: "docomo",
  au: "au",
  softbank: "SoftBank",
  klarna: "Klarna",
  affirm: "Affirm",
};

const namesAtHome: typeof brandNames = {
  "rakuten-pay": "楽天ペイ",
  "d-barai": "d払い",
  merpay: "メルペイ",
  "rakuten-edy": "楽天Edy",
  docomo: "ドコモ",
  softbank: "ソフトバンク",
};

type Words = (typeof methodTexts)["en"];

function nameOf(
  kind: PaymentMethodKind | undefined,
  words: Words,
  language: UiLanguage,
) {
  switch (kind) {
    case "alipay":
      return words.alipay;
    case "wechat-pay":
      return words.wechatPay;
    case "e-cny":
      return words.eCny;
    case "bank":
      return words.bank;
    case "cash":
      return words.cash;
    case "cash-on-delivery":
      return words.cashOnDelivery;
    case "phone-bill":
      return words.carrier;
    case "gift-card":
      return words.giftCard;
    case undefined:
    case "saved":
    case "card":
      return words.card;
    default:
      return (language === "ja" && namesAtHome[kind]) || brandNames[kind];
  }
}

const isCarrier = (kind: PaymentMethodKind | undefined) =>
  kind !== "phone-bill" && kind !== undefined && groupOf(kind) === "carrier";

function useMethodWords(kind: PaymentMethodKind | undefined, value: string) {
  const { locale, lastUsed } = use(Listed);
  const isGrouped = use(IsGrouped);
  const words = useUiText(methodTexts, undefined, locale);
  const language = languageOf(useUiLocale(locale));
  return {
    name: nameOf(kind, words, language),
    note:
      lastUsed === value
        ? words.lastUsed
        : isCarrier(kind) && !isGrouped
          ? words.carrier
          : undefined,
  };
}

interface Listed {
  readonly chosen: string | undefined;
  readonly locale: string | undefined;
  readonly isDisabled: boolean;
  readonly lastUsed: string | undefined;
  // One row has a second line, so every icon of the list has its ground.
  readonly hasSigns: boolean;
}

const Listed = createContext<Listed>({
  chosen: undefined,
  locale: undefined,
  isDisabled: false,
  lastUsed: undefined,
  hasSigns: false,
});

// The heading above it says the kind already.
const IsGrouped = createContext(false);

export interface PaymentMethodProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  /** The value the list reports once this way to pay is chosen. */
  readonly value: string;
  /**
   * A common way to pay, which gives the row its name, its icon and its place in the list. Without it `name` and `mark`
   * say what it is.
   */
  readonly kind?: PaymentMethodKind;
  /** The name of the way to pay, in place of the built-in one of its `kind`. */
  readonly name?: ReactNode;
  /** A quiet line below the name, such as the last digits of a card. */
  readonly note?: ReactNode;
  /**
   * The mark of the brand, a `PaymentCard` in `mini`, or an image of your own. Without it the icon of the group stands
   * there.
   */
  readonly mark?: ReactNode;
  /** At the end of the row, such as a badge. */
  readonly trailing?: ReactNode;
  /** Turns it off: it cannot be used and is drawn quieter. */
  readonly disabled?: boolean;
  /** What this way needs, such as the fields of a card. It opens in the row once the row is chosen. */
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
  const usual = useMethodWords(kind, value);
  const line = note ?? usual.note;
  const group = groupOf(kind ?? "card");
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
        <span
          className={classes(
            "ui-payment-method__mark",
            (list.hasSigns || line !== undefined) && "ui-holds-sign",
          )}
        >
          {mark ?? (
            <Icon
              icon={(kind && iconOfKind[kind]) ?? iconOfGroup[group]}
              size={20}
            />
          )}
        </span>
        <span className="ui-payment-method__words">
          <span className="ui-payment-method__text ui-ink-box" id={names}>
            <span className="ui-payment-method__name">
              {name ?? usual.name}
            </span>
            {line !== undefined && (
              <span className="ui-payment-method__note">{line}</span>
            )}
          </span>
          {trailing !== undefined && (
            <span className="ui-payment-method__trailing">{trailing}</span>
          )}
        </span>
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
  /** The way to pay that is chosen, where the app keeps it. */
  readonly value?: string | undefined;
  /** The value it begins with; from then on it keeps it itself. */
  readonly defaultValue?: string;
  /** Called with the new value whenever it changes. */
  readonly onValueChange?: (value: string) => void;
  /** The name under which the form sends the value. */
  readonly name?: string;
  /** Has to be filled in before the form can be sent. */
  readonly required?: boolean;
  /** How many stand in the list at once. The others wait under one more line. */
  readonly shown?: number;
  /** Puts first what is usual in the country of the reader. Turn it off for an order of your own. */
  readonly byLocale?: boolean;
  /** The `value` of the one used last time. It stands first and says so. */
  readonly lastUsed?: string;
  /** The language to write in, as a tag such as `en-GB`. Without it that of the page holds. */
  readonly locale?: string;
  /** Its name for a screen reader, in place of the built-in one. */
  readonly label?: string;
  /** Your own words for the line that shows the others. */
  readonly moreLabel?: string;
  /** `color` or `mono` for the marks. With `auto` they show their colours under the pointer and once chosen. */
  readonly markTone?: PaymentMarkTone;
  /** Turns it off: it cannot be used and is drawn quieter. */
  readonly disabled?: boolean;
  /** The `PaymentMethod` elements, each as a direct child. */
  readonly children: ReactNode;
}

// So many that one looks for a kind first.
const isMany = 5;

const isMethod = (child: ReactNode): child is MethodElement =>
  isValidElement<Partial<PaymentMethodProps>>(child) &&
  child.props.value !== undefined;

const kindOf = ({ props }: MethodElement) => props.kind;

// One list of the ways to pay, with those that are usual in the country first.
export function PaymentMethodList({
  value: givenValue,
  defaultValue,
  onValueChange,
  shown = 4,
  byLocale = true,
  lastUsed,
  locale: givenLocale,
  label,
  moreLabel,
  markTone = "auto",
  disabled = false,
  className,
  children,
  ref,
  ...rest
}: PaymentMethodListProps) {
  const { chosen, group } = useFormChoice(
    { value: givenValue, defaultValue, onValueChange },
    ref,
  );
  const value = chosen ?? undefined;
  const locale = useUiLocale(givenLocale);
  const words = useUiText(methodTexts, { label, more: moreLabel }, givenLocale);
  const methods = useMemo(() => {
    const given = Children.toArray(children).filter(isMethod);
    const ordered = byLocale ? usualFirst(given, kindOf, locale) : given;
    return ordered.toSorted(
      (a, b) =>
        Number(b.props.value === lastUsed) - Number(a.props.value === lastUsed),
    );
  }, [children, byLocale, locale, lastUsed]);
  // One more line for a single way to pay would save nothing.
  const cut = methods.length > shown + 1 ? shown : methods.length;
  const others = methods.slice(cut);
  const groups = others.length > isMany ? inGroups(others, kindOf) : [];
  const hidden = others.find(({ props }) => props.value === value);
  const [open, setOpen] = useState(hidden !== undefined);
  const hasSigns = methods.some(
    ({ props: { note, kind, value: own } }) =>
      note !== undefined || own === lastUsed || isCarrier(kind),
  );
  const listed = useMemo(
    () => ({
      chosen: value,
      locale: givenLocale,
      isDisabled: disabled,
      lastUsed,
      hasSigns,
    }),
    [value, givenLocale, disabled, lastUsed, hasSigns],
  );
  return (
    <Listed value={listed}>
      <RadioGroup<string | null>
        lang={givenLocale}
        {...rest}
        {...group}
        aria-label={words.label}
        disabled={disabled}
        data-mark-tone={markTone}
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
              {groups.length > 1
                ? groups.map(([group, own]) => (
                    <Group key={group} name={words[group]}>
                      {own}
                    </Group>
                  ))
                : others}
            </CollapsiblePanel>
          </Collapsible>
        )}
      </RadioGroup>
    </Listed>
  );
}

function Group({
  name,
  children,
}: {
  readonly name: string;
  readonly children: ReactNode;
}) {
  const id = useId();
  return (
    <div
      role="group"
      aria-labelledby={id}
      className="ui-payment-method-list__group"
    >
      <span
        id={id}
        className="ui-payment-method-list__heading ui-label ui-chrome"
      >
        {name}
      </span>
      <IsGrouped value>{children}</IsGrouped>
    </div>
  );
}

function MethodName({
  kind,
  name,
  value,
}: Pick<PaymentMethodProps, "kind" | "name" | "value">) {
  const usual = useMethodWords(kind, value);
  return name ?? usual.name;
}
