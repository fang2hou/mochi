export type PaymentMethodGroup =
  "card" | "wallet" | "contactless" | "carrier" | "later" | "other";

const groups = {
  saved: "card",
  card: "card",
  "apple-pay": "wallet",
  "google-pay": "wallet",
  paypal: "wallet",
  "amazon-pay": "wallet",
  paypay: "wallet",
  "rakuten-pay": "wallet",
  "d-barai": "wallet",
  "au-pay": "wallet",
  merpay: "wallet",
  famipay: "wallet",
  "wechat-pay": "wallet",
  alipay: "wallet",
  "e-cny": "wallet",
  "shop-pay": "wallet",
  venmo: "wallet",
  "cash-app-pay": "wallet",
  id: "contactless",
  quicpay: "contactless",
  "rakuten-edy": "contactless",
  nanaco: "contactless",
  docomo: "carrier",
  au: "carrier",
  softbank: "carrier",
  "phone-bill": "carrier",
  klarna: "later",
  affirm: "later",
  cash: "other",
  bank: "other",
  "cash-on-delivery": "other",
  "gift-card": "other",
} as const satisfies Readonly<Record<string, PaymentMethodGroup>>;

export type PaymentMethodKind = keyof typeof groups;

export const groupOf = (
  kind: PaymentMethodKind | undefined,
): PaymentMethodGroup => (kind === undefined ? "other" : groups[kind]);

const groupsInOrder: readonly PaymentMethodGroup[] = [
  "card",
  "wallet",
  "contactless",
  "carrier",
  "later",
  "other",
];

const cardsFirst: readonly PaymentMethodKind[] = [
  "saved",
  "card",
  "apple-pay",
  "google-pay",
  "paypal",
  "amazon-pay",
  "klarna",
];

// What people reach for first, by region. What a list leaves out comes after it in the order it was given.
const usual: Readonly<Record<string, readonly PaymentMethodKind[]>> = {
  JP: [
    "saved",
    "card",
    "paypay",
    "amazon-pay",
    "rakuten-pay",
    "apple-pay",
    "d-barai",
    "au-pay",
    "cash",
    "merpay",
    "google-pay",
    "famipay",
    "id",
    "quicpay",
    "rakuten-edy",
    "nanaco",
    "docomo",
    "au",
    "softbank",
    "phone-bill",
    "bank",
    "cash-on-delivery",
  ],
  CN: ["wechat-pay", "alipay", "saved", "card", "e-cny", "bank"],
  TW: ["saved", "card", "apple-pay", "cash", "google-pay", "bank"],
  HK: ["saved", "card", "alipay", "apple-pay", "wechat-pay", "google-pay"],
  KR: ["saved", "card", "bank", "apple-pay", "google-pay", "cash"],
  US: [
    "saved",
    "card",
    "apple-pay",
    "paypal",
    "google-pay",
    "shop-pay",
    "venmo",
    "cash-app-pay",
    "amazon-pay",
    "klarna",
    "affirm",
    "gift-card",
    "bank",
  ],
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
  const order = usual[regionOf(locale) ?? ""] ?? cardsFirst;
  const rankOf = (method: Method) => {
    const kind = kindOf(method);
    const rank = kind === undefined ? -1 : order.indexOf(kind);
    return rank < 0 ? order.length : rank;
  };
  return methods.toSorted((a, b) => rankOf(a) - rankOf(b));
}

export function inGroups<Method>(
  methods: readonly Method[],
  kindOf: (method: Method) => PaymentMethodKind | undefined,
): readonly (readonly [PaymentMethodGroup, readonly Method[]])[] {
  const byGroup = Map.groupBy(methods, (method) => groupOf(kindOf(method)));
  return groupsInOrder.flatMap((group) => {
    const own = byGroup.get(group);
    return own === undefined ? [] : [[group, own] as const];
  });
}
