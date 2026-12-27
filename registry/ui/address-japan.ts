import type { AddressCountry } from "./address";

const vowels = "aiueo";

const rows: Readonly<Record<string, string>> = {
  "": "あいうえお",
  k: "かきくけこ",
  s: "さしすせそ",
  t: "たちつてと",
  n: "なにぬねの",
  h: "はひふへほ",
  m: "まみむめも",
  r: "らりるれろ",
  g: "がぎぐげご",
  z: "ざじずぜぞ",
  d: "だ　　でど",
  b: "ばびぶべぼ",
  p: "ぱぴぷぺぽ",
};

const letters = new Map<string, string>([
  ...Object.entries(rows).flatMap(([consonant, kana]) =>
    [...kana].map(
      (each, index) => [each, `${consonant}${vowels[index]}`] as const,
    ),
  ),
  ["や", "ya"],
  ["ゆ", "yu"],
  ["よ", "yo"],
  ["わ", "wa"],
  ["を", "o"],
  ["ん", "n"],
  ["ぢ", "zi"],
  ["づ", "zu"],
  ["っ", ""],
  ["ー", ""],
]);

const small: Readonly<Record<string, string>> = {
  ゃ: "ya",
  ゅ: "yu",
  ょ: "yo",
};

const hiragana = (text: string) =>
  text.replace(/[ァ-ヶ]/g, (kana) =>
    String.fromCharCode(kana.charCodeAt(0) - 0x60),
  );

function lettersOf(kana: string): string {
  let written = "";
  for (const each of hiragana(kana)) {
    const glide = small[each];
    written =
      glide === undefined
        ? written + (letters.get(each) ?? each)
        : written.replace(/i$/, "") + glide;
  }
  return written;
}

// shi and si, tsu and tu, ou and o are one: what is typed is found in either way of writing.
const oneSpelling = (latin: string) =>
  latin
    .toLowerCase()
    .replace(/[āīūēō]/g, (long) => "aiueo"["āīūēō".indexOf(long)] ?? long)
    .replace(/[^a-z]/g, "")
    .replaceAll("tch", "ch")
    .replace(/m(?=[bp])/g, "n")
    .replace(/(sh|ch|j)(?=[auo])/g, "$1y")
    .replaceAll("sh", "s")
    .replace(/ch|ts/g, "t")
    .replaceAll("j", "z")
    .replaceAll("f", "h")
    .replace(/o[uo]/g, "o")
    .replaceAll("uu", "u")
    .replace(/([^aiueo])\1/g, "$1");

const spell = (text: string) => {
  const latin = lettersOf(text.normalize("NFKC"));
  return /^[\sa-zāīūēō'’-]*$/i.test(latin) ? oneSpelling(latin) : "";
};

const headings = ["あ", "か", "さ", "た", "な", "は", "ま", "や", "ら", "わ"];
const columns: Readonly<Record<string, string>> = {
  g: "か",
  z: "さ",
  d: "た",
  b: "は",
  p: "は",
};

export const japan: AddressCountry = {
  language: "ja",
  lineLabels: {
    ja: {
      street: "丁目・番地・号",
      rest: "町名・番地",
      building: "建物名・部屋番号",
    },
    zh: {
      street: "丁目、门牌号",
      rest: "街区、门牌号",
      building: "建筑名与房间号",
    },
    "zh-Hant": {
      street: "丁目、門牌號",
      rest: "街區、門牌號",
      building: "建築名稱與房號",
    },
    ko: {
      street: "블록, 번지",
      rest: "구역, 번지",
      building: "건물명 및 호수",
    },
    fr: {
      street: "Bloc, numéro",
      rest: "Quartier, numéro",
      building: "Bâtiment et appartement",
    },
    en: {
      street: "Block, number",
      rest: "District, number",
      building: "Building and room",
    },
  },
  postalDigits: 7,
  postalMark: "〒",
  asksPostalCode: true,
  writePostalCode: (digits) =>
    digits.length > 3 ? `${digits.slice(0, 3)}-${digits.slice(3)}` : digits,
  leastLevels: 2,
  spell,
  findsInside: true,
  spellingsOf: (reading) => [spell(reading)],
  headingOf: (reading) => {
    const [first = ""] = lettersOf(reading);
    return (
      columns[first] ??
      headings.find((kana) => lettersOf(kana).startsWith(first)) ??
      "あ"
    );
  },
  ending: /[都道府県市区町村]$/,
  whole: /^\S{2,3}[都道府県]/,
  prefix: /^大?字/,
  street:
    /^(?:[\d一二三四五六七八九十百]+\s*(?:丁目|番地の?|番|号|の|[‐-―−ー-])?\s*)+/,
};
