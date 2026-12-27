const formats = new Map<string, Intl.NumberFormat>();

// Its cents are in no price and no purse, though the browser would write them.
const wholeCurrencies = new Set(["TWD"]);

function formatOf(locale: string, currency: string, whole: boolean) {
  const key = `${locale} ${currency} ${whole}`;
  const known = formats.get(key);
  if (known !== undefined) return known;
  const format = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    ...(whole && { minimumFractionDigits: 0 }),
    ...(wholeCurrencies.has(currency) && { maximumFractionDigits: 0 }),
  });
  formats.set(key, format);
  return format;
}

export interface MoneyFormat {
  readonly currency: string;
  readonly locale: string;
  // A round sum stands without its cents, such as the sums to choose from.
  readonly short?: boolean;
  // Says by a plus or a minus which way the money goes.
  readonly signed?: boolean;
}

export function formatMoney(
  amount: number,
  { currency, locale, short = false, signed = false }: MoneyFormat,
): string {
  const text = formatOf(locale, currency, short && Number.isInteger(amount))
    .format(Math.abs(amount))
    // In Japanese the sign would be as wide as an ideograph.
    .replace("￥", "¥");
  if (amount < 0) return `−${text}`;
  return signed && amount > 0 ? `+${text}` : text;
}
