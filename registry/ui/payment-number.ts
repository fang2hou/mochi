export type PaymentNetwork =
  "visa" | "mastercard" | "jcb" | "unionpay" | "amex" | "diners" | "discover";

export interface NetworkRule {
  readonly name: string;
  // First and last beginning of its numbers, with as many digits as the network gives out in one piece.
  readonly ranges: readonly (readonly [first: number, last: number])[];
  // The usual one first.
  readonly lengths: readonly number[];
  readonly groups: readonly number[];
  readonly codeLength: 3 | 4;
  // Not every UnionPay card ends in a check digit.
  readonly checked: boolean;
}

const fours = [4, 4, 4, 4, 3] as const;

export const networkRules: Readonly<Record<PaymentNetwork, NetworkRule>> = {
  visa: {
    name: "Visa",
    ranges: [[4, 4]],
    lengths: [16, 13, 18, 19],
    groups: fours,
    codeLength: 3,
    checked: true,
  },
  mastercard: {
    name: "Mastercard",
    ranges: [
      [51, 55],
      [2221, 2720],
    ],
    lengths: [16],
    groups: fours,
    codeLength: 3,
    checked: true,
  },
  jcb: {
    name: "JCB",
    ranges: [[3528, 3589]],
    lengths: [16, 17, 18, 19],
    groups: fours,
    codeLength: 3,
    checked: true,
  },
  unionpay: {
    name: "UnionPay",
    ranges: [
      [62, 62],
      [8100, 8171],
    ],
    lengths: [16, 17, 18, 19],
    groups: fours,
    codeLength: 3,
    checked: false,
  },
  amex: {
    name: "American Express",
    ranges: [
      [34, 34],
      [37, 37],
    ],
    lengths: [15],
    groups: [4, 6, 5],
    codeLength: 4,
    checked: true,
  },
  diners: {
    name: "Diners Club",
    ranges: [
      [300, 305],
      [3095, 3095],
      [36, 36],
      [38, 39],
    ],
    lengths: [14, 16, 17, 18, 19],
    groups: [4, 6, 4, 5],
    codeLength: 3,
    checked: true,
  },
  discover: {
    name: "Discover",
    ranges: [
      [6011, 6011],
      [644, 649],
      [65, 65],
    ],
    lengths: [16, 17, 18, 19],
    groups: fours,
    codeLength: 3,
    checked: true,
  },
};

const unknownRule: Omit<NetworkRule, "name" | "ranges"> = {
  lengths: [16, 12, 13, 14, 15, 17, 18, 19],
  groups: fours,
  codeLength: 3,
  checked: true,
};

export const ruleOf = (network: PaymentNetwork | undefined) =>
  network === undefined ? unknownRule : networkRules[network];

// Digits as they are typed anywhere, also the wide ones of an input method.
export const digitsOf = (text: string): string =>
  text.normalize("NFKC").replace(/\D/g, "");

// Whether every number that begins like this belongs to the range.
function isWithin(digits: string, [first, last]: readonly [number, number]) {
  const size = String(first).length;
  const begin = digits.slice(0, size);
  if (begin === "") return false;
  const open = 10 ** (size - begin.length);
  return (
    Number(begin) * open >= first && (Number(begin) + 1) * open - 1 <= last
  );
}

// Known as soon as no other network is possible any more.
export function networkOf(number: string): PaymentNetwork | undefined {
  const digits = digitsOf(number);
  return (Object.keys(networkRules) as PaymentNetwork[]).find((network) =>
    networkRules[network].ranges.some((range) => isWithin(digits, range)),
  );
}

export const longestNumber = (network: PaymentNetwork | undefined): number =>
  Math.max(...ruleOf(network).lengths);

export function groupsOf(
  digits: string,
  groups: readonly number[],
): readonly string[] {
  let at = 0;
  return groups
    .map((size) => digits.slice(at, (at += size)))
    .filter((group) => group !== "");
}

export function formatCardNumber(number: string): string {
  const network = networkOf(number);
  const digits = digitsOf(number).slice(0, longestNumber(network));
  return groupsOf(digits, ruleOf(network).groups).join(" ");
}

export function hasCheckDigit(digits: string): boolean {
  let sum = 0;
  for (const [index, digit] of [...digits].reverse().entries()) {
    const value = Number(digit) * (index % 2 === 0 ? 1 : 2);
    sum += value > 9 ? value - 9 : value;
  }
  return sum % 10 === 0;
}

export type CardProblem = "short" | "wrong" | "past";

// Only looks for slips of the hand. Whether a card is good for a payment is known to the payment provider alone.
export function numberProblem(number: string): CardProblem | undefined {
  const digits = digitsOf(number);
  const { lengths, checked } = ruleOf(networkOf(digits));
  if (!lengths.includes(digits.length)) return "short";
  return checked && !hasCheckDigit(digits) ? "wrong" : undefined;
}

// Month and year as four digits. A month that can only have one digit gets its zero.
export function expiryDigits(text: string): string {
  const written = text.normalize("NFKC").trim().split(/\D+/);
  const parts =
    written.length > 1 && /^20\d\d$/.test(written[0] ?? "")
      ? [...written.slice(1), written[0]]
      : written;
  const [month = "", ...year] = parts;
  const wanted =
    /^[2-9]/.test(month) || (year.length > 0 && month.length === 1)
      ? `0${month}`
      : month;
  const digits = `${wanted}${year.join("")}`;
  // A year may come with all its digits, also one by one.
  if (digits.length < 5 || digits.slice(2, 4) !== "20")
    return digits.slice(0, 4);
  return digits.length === 5 ? digits : digits.slice(0, 2) + digits.slice(4, 6);
}

export const formatExpiry = (digits: string): string =>
  digits.length < 2 ? digits : `${digits.slice(0, 2)}/${digits.slice(2)}`;

export function expiryProblem(
  digits: string,
  now: Date,
): CardProblem | undefined {
  if (digits.length !== 4) return "short";
  const month = Number(digits.slice(0, 2));
  if (month < 1 || month > 12) return "wrong";
  // A card holds until the end of its month.
  return new Date(2000 + Number(digits.slice(2)), month) <= now
    ? "past"
    : undefined;
}
