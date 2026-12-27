// The languages of the site, all in this one place. The first ones stand in the switch, the further ones come into the
// menu beside it as soon as their texts are written.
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

// A language that is chosen drives out the one in its own place and leaves the other places as they are.
export const rowWith = (
  row: readonly SiteLanguage[],
  chosen: SiteLanguage,
): readonly SiteLanguage[] =>
  row.map((shown, place) =>
    rowPlaces[place]?.includes(chosen) ? chosen : shown,
  );

// Chinese and Japanese put nothing between two sentences.
export const spacesSentences = (language: SiteLanguage) =>
  !/^(?:ja|zh)/.test(language);

// `?languages=all` in the address shows those without texts too, to look at the switch.
export const languagesInMenu = (search: string): readonly FurtherLanguage[] => {
  const all = new URLSearchParams(search).get("languages") === "all";
  return all
    ? furtherLanguages.map(({ language }) => language)
    : furtherWritten;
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
