// What a line may begin with. A particle or an ending stays with its word, and so does a single letter, which is
// often a word the dictionary of a browser has cut in two.
const beginning = /^[\p{Script=Han}\p{Script=Katakana}ー]{2}/u;

// The clauses of a text, each with the mark that ends it, what stands in brackets as one of its own, and in Korean with the space after that.
export function clausesOf(text: string): readonly string[] {
  return text.split(
    /(?<=[、。，；：！？—])(?![、。，；：！？—」』）])|(?<=.)(?=（)|(?<=\p{Script=Hangul}[.?!] )/u,
  );
}

// The pieces of a clause between which a line may break beyond its spaces and hyphens.
export function piecesOf(clause: string, language: string): readonly string[] {
  const pieces: string[] = [];
  const segmenter = new Intl.Segmenter(language, { granularity: "word" });
  for (const { segment } of segmenter.segment(clause)) {
    const last = pieces.at(-1);
    if (last === undefined || beginning.test(segment)) pieces.push(segment);
    else pieces[pieces.length - 1] = last + segment;
  }
  return pieces;
}

const afterParticle = /(?<=[をがはにのも])(?=\p{Script=Han})|(?<=を)(?=\p{L})/u;
const afterMark = /(?<=[、。，；：！？])(?![、。，；：！？—」』）”])/u;

// The pieces of running text, which is seldom so short that a longer one fits: a line may break after a particle
// and after a mark too, for Safari keeps what follows a mark with it. Two ideographs in Japanese are one word, also
// where the dictionary of a browser cuts them.
export function phrasesOf(text: string, language: string): readonly string[] {
  const phrases: string[] = [];
  for (const piece of piecesOf(text, language)) {
    const last = phrases.at(-1);
    if (
      language === "ja" &&
      last !== undefined &&
      /\p{Script=Han}$/u.test(last) &&
      /^\p{Script=Han}/u.test(piece)
    )
      phrases[phrases.length - 1] = last + piece;
    else phrases.push(piece);
  }
  return phrases
    .flatMap((phrase) => phrase.split(afterMark))
    .flatMap((phrase) => phrase.split(afterParticle));
}
