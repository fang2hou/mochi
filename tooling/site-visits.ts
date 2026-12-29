import type { SiteLanguage } from "../preview/src/languages";

export interface Visit {
  readonly language: SiteLanguage;
  readonly route: string;
}

// One script of ideographs in the sizes of a finger, one of capitals in those of a mouse, and the longest words.
const always: readonly SiteLanguage[] = ["ja", "en", "fr"];

// A part is opened in these three and in one of the others in turn, for what goes wrong in these alone lies in a font or
// a text and is seen on many pages. A whole screen, whose texts stand nowhere else, is opened in every language, and a list
// of props, which is English but for its frame, in one.
export function visitsOf(
  parts: readonly string[],
  screens: readonly string[],
  hasProps: (part: string) => boolean,
  languages: readonly SiteLanguage[],
): readonly Visit[] {
  const others = languages.filter((language) => !always.includes(language));
  const inEach = (
    route: string,
    chosen: readonly (SiteLanguage | undefined)[],
  ) =>
    languages
      .filter((language) => chosen.includes(language))
      .map((language) => ({ language, route }));
  const withProps = parts.filter(hasProps);
  return [
    ...screens.flatMap((route) => inEach(route, languages)),
    ...parts.flatMap((part, index) =>
      inEach(part, [...always, others[index % others.length]]),
    ),
    ...withProps.flatMap((part, index) =>
      inEach(`${part}/props`, index === 0 ? languages : ["en"]),
    ),
  ];
}
