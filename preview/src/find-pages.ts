export interface Findable {
  readonly name: string;
  // Its name in the code and in the languages of the site.
  readonly names: readonly string[];
  readonly words: readonly string[];
  readonly uses: readonly string[];
}

// Hiragana for Katakana, accents, wide letters, spaces and hyphens make no difference.
const plain = (text: string) =>
  text
    .normalize("NFKD")
    .replaceAll(/[\u0300-\u036f\s'’-]/g, "")
    .toLowerCase()
    .replaceAll(/[ぁ-ゖ]/g, (letter) =>
      String.fromCharCode(letter.charCodeAt(0) + 0x60),
    );

const begins = (needle: string) => (text: string) => text.startsWith(needle);
const holds = (needle: string) => (text: string) => text.includes(needle);

// The best place first: the name itself, the name that begins with it, another word for it, a part of either, its use.
function rankOf({ names, words, uses }: Findable, needle: string): number {
  const tests = [
    names.includes(needle),
    names.some(begins(needle)),
    words.includes(needle),
    words.some(begins(needle)),
    names.some(holds(needle)),
    words.some(holds(needle)),
    uses.some(holds(needle)),
  ];
  const rank = tests.indexOf(true);
  return rank === -1 ? Number.POSITIVE_INFINITY : rank;
}

// Several words are looked for as one term first, and else each has to be there.
export function findPages(
  pages: readonly Findable[],
  typed: string,
): readonly string[] {
  const whole = plain(typed);
  const each = typed.trim().split(/\s+/).map(plain);
  if (whole === "") return pages.map(({ name }) => name);
  return pages
    .map((page) => {
      const plainPage = {
        name: page.name,
        names: page.names.map(plain),
        words: page.words.map(plain),
        uses: page.uses.map(plain),
      };
      const rank = rankOf(plainPage, whole);
      return {
        name: page.name,
        rank: Number.isFinite(rank)
          ? rank
          : 10 + Math.max(...each.map((word) => rankOf(plainPage, word))),
      };
    })
    .filter(({ rank }) => Number.isFinite(rank))
    .sort((a, b) => a.rank - b.rank)
    .map(({ name }) => name);
}
