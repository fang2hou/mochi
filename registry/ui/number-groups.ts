const isCode = /^(?=(?:.*\d){8})[A-Z\d]{12,}$/;
const inFours = /.{1,4}/g;

// A long number in groups, as one reads it out: a tax number, an account, a card. Groups it already has stay as they
// are, and one letter before the digits belongs to the first of them. Anything else is one piece.
export function groupsOf(text: string): readonly string[] {
  const written = text.split(" ");
  const code = written.join("");
  if (!isCode.test(code)) return [text];
  if (written.length > 1) return written;
  const lead = /^[A-Z]\d+$/.test(code) ? code.length % 4 : 0;
  return [
    ...(lead > 0 ? [code.slice(0, lead)] : []),
    ...(code.slice(lead).match(inFours) ?? []),
  ];
}

// The places at which texts of one form part, where they are few enough to be the point: one digit of a number, not
// two words. Counted without the spaces.
export function differencesOf(texts: readonly string[]): ReadonlySet<number> {
  const [first = "", ...others] = texts.map((text) => text.replaceAll(" ", ""));
  const places = [...first].flatMap((letter, at) =>
    others.every((other) => other[at] === letter) ? [] : [at],
  );
  const isPoint =
    others.every(({ length }) => length === first.length) &&
    places.length * 4 < first.length &&
    places.every((at) =>
      [first, ...others].every((text) => /[A-Z\d]/.test(text[at] ?? "")),
    );
  return new Set(isPoint ? places : []);
}

// About how wide a text is, in em, and rather more than less.
export function widthOf(text: string): number {
  return [...text].reduce(
    (sum, letter) => sum + (/[\u1100-\uffdc]/.test(letter) ? 1 : 0.62),
    0,
  );
}
