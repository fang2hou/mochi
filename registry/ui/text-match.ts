// The strokes a Korean syllable is typed in: a vowel or a final consonant of two keys counts as both, and a consonant
// is the same at the head and at the foot, for while one types it may still belong to either.
const medials: Readonly<Record<string, string>> = {
  "\u116a": "\u1169\u1161",
  "\u116b": "\u1169\u1162",
  "\u116c": "\u1169\u1175",
  "\u116f": "\u116e\u1165",
  "\u1170": "\u116e\u1166",
  "\u1171": "\u116e\u1175",
  "\u1174": "\u1173\u1175",
};
const finals =
  "ᄀ ᄁ ᄀᄉ ᄂ ᄂᄌ ᄂᄒ ᄃ ᄅ ᄅᄀ ᄅᄆ ᄅᄇ ᄅᄉ ᄅᄐ ᄅᄑ ᄅᄒ ᄆ ᄇ ᄇᄉ ᄉ ᄊ ᄋ ᄌ ᄎ ᄏ ᄐ ᄑ ᄒ".split(
    " ",
  );
const firstFinal = 0x11a8;
const kanaDistance = 0x60;

// One spelling for what a reader takes for the same: without case, accents, width, kind of kana, spaces and hyphens.
export const plainSpelling = (text: string) =>
  text
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f\s'’\-_.]/g, "")
    .replace(/[ァ-ヶ]/g, (kana) =>
      String.fromCharCode(kana.charCodeAt(0) - kanaDistance),
    )
    .replace(/[\u116a-\u1174]/g, (vowel) => medials[vowel] ?? vowel)
    .replace(
      /[\u11a8-\u11c2]/g,
      (final) => finals[final.charCodeAt(0) - firstFinal] ?? final,
    );

// Every word of the query is somewhere in one of the texts, in any order.
export function matchesText(query: string, texts: readonly string[]): boolean {
  const words = query.split(/\s+/).map(plainSpelling).filter(Boolean);
  if (words.length === 0) return true;
  const spelled = texts.map(plainSpelling);
  return words.every((word) => spelled.some((text) => text.includes(word)));
}
