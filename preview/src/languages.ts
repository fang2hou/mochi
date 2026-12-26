// The languages of the site, all in this one place. The first ones stand in the switch, the further ones in the menu
// beside it as soon as their texts are written.
export const languages = ["ja", "zh", "en"] as const;

export type Language = (typeof languages)[number];

const furtherLanguages = [
  { language: "ko", isWritten: false },
  { language: "zh-Hant", isWritten: false },
  { language: "fr", isWritten: false },
] as const;

export type FurtherLanguage = (typeof furtherLanguages)[number]["language"];

export type SiteLanguage = Language | FurtherLanguage;

// `?languages=all` in the address shows those without texts too, to look at the switch.
export const languagesInMenu = (search: string): readonly FurtherLanguage[] => {
  const all = new URLSearchParams(search).get("languages") === "all";
  return furtherLanguages
    .filter(({ isWritten }) => isWritten || all)
    .map(({ language }) => language);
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
