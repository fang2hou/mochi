// The languages of the site, all in this one place. The first ones stand in the switch at first; the menu behind its globe
// has all of them, the further ones as soon as their texts are written.
export const languages = ["ja", "zh", "en"] as const;

export type Language = (typeof languages)[number];

const furtherLanguages = [
  { language: "ko", isWritten: true },
  { language: "zh-Hant", isWritten: true },
  { language: "fr", isWritten: true },
] as const;

export type FurtherLanguage = (typeof furtherLanguages)[number]["language"];

export type SiteLanguage = Language | FurtherLanguage;

export const furtherWritten: readonly FurtherLanguage[] = furtherLanguages
  .filter(({ isWritten }) => isWritten)
  .map(({ language }) => language);

export const completeLanguages: readonly SiteLanguage[] = [
  ...languages,
  ...furtherWritten,
];

// The languages that share each of the three places of the switch.
export const rowPlaces: readonly (readonly SiteLanguage[])[] = [
  ["ja", "ko", "fr"],
  ["zh", "zh-Hant"],
  ["en"],
];

// The three that stand in the switch once a language is chosen. Who reads Korean or French often reads English as well and
// goes back and forth; who goes on to Chinese or Japanese was only looking around. And who has chosen Traditional Chinese
// does not want Simplified Chinese until they choose it.
export function rowWith(
  row: readonly SiteLanguage[],
  chosen: SiteLanguage,
): readonly SiteLanguage[] {
  const [first = "ja", second = "zh"] = row;
  const isGuest = chosen === "ko" || chosen === "fr";
  const isChinese = chosen === "zh" || chosen === "zh-Hant";
  return [
    isGuest ? chosen : chosen === "en" ? first : "ja",
    isChinese ? chosen : second,
    "en",
  ];
}

// The row a browser has kept, or the usual one.
export function rowFrom(kept: string | null): readonly SiteLanguage[] {
  const names = (kept ?? "").split(" ");
  const row = rowPlaces.flatMap(
    (place, index) => place.find((language) => language === names[index]) ?? [],
  );
  return row.length === rowPlaces.length ? row : languages;
}

// Chinese and Japanese put nothing between two sentences.
export const spacesSentences = (language: SiteLanguage) =>
  !/^(?:ja|zh)/.test(language);

// Wherever all of them are listed: by kinship, two and two.
export const languagesByKinship: readonly SiteLanguage[] = [
  "zh",
  "zh-Hant",
  "ja",
  "ko",
  "en",
  "fr",
];

// `?languages=all` in the address shows those without texts too, to look at the switch.
export const languagesInMenu = (search: string): readonly SiteLanguage[] => {
  const all = new URLSearchParams(search).get("languages") === "all";
  return all
    ? languagesByKinship
    : languagesByKinship.filter((language) =>
        completeLanguages.includes(language),
      );
};

export const isWrittenLanguage = (
  value: string | null | undefined,
): value is Language => languages.some((language) => language === value);

export function languageOfBrowser(
  preferred: readonly string[],
  offered: readonly SiteLanguage[],
): SiteLanguage | undefined {
  for (const tag of preferred) {
    const { language, script } = localeIn(tag);
    const full = `${language}-${script}`;
    const found = [full, language].flatMap(
      (name) => offered.find((each) => each === name) ?? [],
    )[0];
    if (found !== undefined) return found;
  }
  return undefined;
}

function localeIn(tag: string): Partial<Intl.Locale> {
  try {
    return new Intl.Locale(tag).maximize();
  } catch {
    return {};
  }
}
