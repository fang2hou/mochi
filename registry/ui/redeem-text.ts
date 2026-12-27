export interface RedeemCodeRule {
  // Every sign a code may have. Where it lacks one of two that look alike, the other is meant.
  readonly alphabet?: string;
  // How many stand together, such as `[4, 4, 4]`.
  readonly groups?: readonly number[];
}

const alike = ["0O", "1IL", "2Z", "5S", "8B", "UV"];

const between = /[\s\p{Dash}_.·•]/gu;

// A code as it was meant, however it was typed or pasted: no gaps, capitals, plain letters. What it cannot make sense of
// stays, so nothing one has typed is lost.
export function readRedeemCode(
  text: string,
  { alphabet }: RedeemCodeRule = {},
): string {
  const plain = text.normalize("NFKC").replace(between, "").toUpperCase();
  if (alphabet === undefined) return plain;
  return [...plain]
    .map((letter) => {
      if (alphabet.includes(letter)) return letter;
      const group = alike.find((letters) => letters.includes(letter)) ?? "";
      const meant = [...group].filter((other) => alphabet.includes(other));
      return meant.length === 1 ? meant[0] : letter;
    })
    .join("");
}

export function writeRedeemCode(
  code: string,
  { groups }: RedeemCodeRule = {},
): string {
  if (groups === undefined) return code;
  const parts: string[] = [];
  let at = 0;
  for (const size of groups) {
    if (at >= code.length) break;
    parts.push(code.slice(at, at + size));
    at += size;
  }
  if (at < code.length) parts.push(code.slice(at));
  return parts.join("-");
}
