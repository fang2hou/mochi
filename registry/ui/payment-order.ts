export type PaymentMethodKind =
  | "saved"
  | "card"
  | "apple-pay"
  | "google-pay"
  | "paypal"
  | "paypay"
  | "alipay"
  | "wechat-pay"
  | "bank"
  | "cash";

const cardsFirst = [
  "saved",
  "card",
  "apple-pay",
  "google-pay",
  "paypal",
] as const;

// What people reach for first, by region. What a list leaves out comes after it in the order it was given.
const usual: Readonly<Record<string, readonly PaymentMethodKind[]>> = {
  JP: ["saved", "card", "paypay", "apple-pay", "cash", "google-pay", "bank"],
  CN: ["wechat-pay", "alipay", "saved", "card", "bank"],
  TW: ["saved", "card", "apple-pay", "cash", "google-pay", "bank"],
  HK: ["saved", "card", "alipay", "apple-pay", "wechat-pay", "google-pay"],
  KR: ["saved", "card", "bank", "apple-pay", "google-pay", "cash"],
};

function regionOf(locale: string): string | undefined {
  try {
    return new Intl.Locale(locale).maximize().region;
  } catch {
    return undefined;
  }
}

export function usualFirst<Method>(
  methods: readonly Method[],
  kindOf: (method: Method) => PaymentMethodKind | undefined,
  locale: string,
): readonly Method[] {
  const order: readonly PaymentMethodKind[] =
    usual[regionOf(locale) ?? ""] ?? cardsFirst;
  const rankOf = (method: Method) => {
    const kind = kindOf(method);
    const rank = kind === undefined ? -1 : order.indexOf(kind);
    return rank < 0 ? order.length : rank;
  };
  return methods.toSorted((a, b) => rankOf(a) - rankOf(b));
}
