export interface MemberNumberRule {
  // How many digits it has, or each count that is possible.
  readonly digits: number | readonly number[];
  // How they stand together, such as `[4, 4, 4, 3]`.
  readonly groups?: readonly number[];
  // How the last digit is worked out, only where whoever gives out the number says so in public: `luhn` as on payment
  // cards, `ean` as under a bar code of goods.
  readonly check?: "luhn" | "ean";
}

export type MemberNumberState = "empty" | "short" | "wrong" | "right";

const countsOf = ({ digits }: MemberNumberRule) =>
  typeof digits === "number" ? [digits] : digits;

export const longestOf = (rule: MemberNumberRule): number =>
  Math.max(...countsOf(rule));

export function hasRightEnd(
  number: string,
  check: NonNullable<MemberNumberRule["check"]>,
): boolean {
  const sum = [...number].reverse().reduce((total, letter, place) => {
    const digit = Number(letter);
    if (place % 2 === 0) return total + digit;
    if (check === "ean") return total + digit * 3;
    return total + (digit > 4 ? digit * 2 - 9 : digit * 2);
  }, 0);
  return sum % 10 === 0;
}

export function memberNumberState(
  number: string,
  rule: MemberNumberRule,
): MemberNumberState {
  if (number === "") return "empty";
  if (!countsOf(rule).includes(number.length)) return "short";
  return rule.check === undefined || hasRightEnd(number, rule.check)
    ? "right"
    : "wrong";
}

export function groupMemberNumber(
  number: string,
  groups: readonly number[] = [4, 4, 4, 4],
): string {
  const parts: string[] = [];
  let at = 0;
  for (const size of groups) {
    if (at >= number.length) break;
    parts.push(number.slice(at, at + size));
    at += size;
  }
  if (at < number.length) parts.push(number.slice(at));
  return parts.join(" ");
}
