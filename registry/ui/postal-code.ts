import { type AddressCountry, plain } from "./address";

export interface TypedCode {
  readonly written: string;
  readonly caret: number;
  readonly isWhole: boolean;
}

const digitsIn = (text: string) => plain(text).replace(/\D/g, "");

// What a field for the code makes of what is typed into it: digits however they are written, the hyphen in its place,
// and the caret behind the digit it was behind. One digit too many changes nothing.
export function typedCode(
  { postalDigits, writePostalCode }: AddressCountry,
  text: string,
  caret: number,
  before: string,
): TypedCode {
  const typed = digitsIn(text);
  const old = digitsIn(before);
  const isTooMuch =
    typed.length === postalDigits + 1 && old.length === postalDigits;
  const digits = isTooMuch ? old : typed.slice(0, postalDigits);
  const passed = Math.min(
    digitsIn(text.slice(0, caret)).length - (isTooMuch ? 1 : 0),
    digits.length,
  );
  const written = writePostalCode(digits);
  let place = 0;
  for (let left = passed; left > 0 && place < written.length; place += 1)
    if (/\d/.test(written.charAt(place))) left -= 1;
  return { written, caret: place, isWhole: digits.length === postalDigits };
}
