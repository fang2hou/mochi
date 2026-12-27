import type { AddressCountry } from "./address";

const syllablesOf = (reading: string) =>
  reading
    .toLowerCase()
    .replaceAll("ü", "v")
    .normalize("NFD")
    .replace(/[^a-z\s]/g, "")
    .trim()
    .split(/\s+/);

export const china: AddressCountry = {
  language: "zh-CN",
  lineLabels: {
    ja: {
      street: "通り名・番地",
      rest: "通り名・番地",
      building: "号棟・部屋番号",
    },
    zh: {
      street: "道路、门牌号",
      rest: "道路、门牌号",
      building: "楼栋、单元、室号",
    },
    "zh-Hant": {
      street: "街路、門牌號",
      rest: "街路、門牌號",
      building: "樓棟、單元、室號",
    },
    ko: {
      street: "도로명, 번호",
      rest: "도로명, 번호",
      building: "동, 단원, 호수",
    },
    fr: {
      street: "Rue et numéro",
      rest: "Rue et numéro",
      building: "Bâtiment, entrée et appartement",
    },
    en: {
      street: "Street, number",
      rest: "Street, number",
      building: "Building, unit, and room",
    },
  },
  postalDigits: 6,
  postalMark: "",
  asksPostalCode: false,
  writePostalCode: (digits) => digits,
  leastLevels: 2,
  // An input method puts spaces or apostrophes between the syllables while it converts.
  spell: (text) => {
    const said = syllablesOf(text).join("");
    return /\p{Script=Han}/u.test(text) ? "" : said;
  },
  findsInside: false,
  spellingsOf: (reading) => {
    const syllables = syllablesOf(reading);
    return [
      syllables.join(""),
      syllables.map((syllable) => syllable[0] ?? "").join(""),
    ];
  },
  headingOf: (reading) => reading.slice(0, 1).toUpperCase(),
  ending:
    /(?:(?:维吾尔|壮族|回族)?自治区|特别行政区|自治[州县]|地区|[省市区县州盟旗])$/,
  whole: /^\S{2,8}(?:省|自治区|特别行政区|市)/,
  street: /^\D*?\d[\d\s-]*(?:弄\s*\d+\s*)?号?(?:院|大院)?/,
  fillers: ["市辖区", "县", "省直辖县级行政区划", "自治区直辖县级行政区划"],
};
