import {
  createContext,
  createElement,
  type PropsWithChildren,
  startTransition,
  use,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import {
  isWrittenLanguage,
  type Language,
  languageOfBrowser,
  languages,
  languagesInMenu,
  type SiteLanguage,
} from "./languages";
import { afterPaint } from "./loading";

export { type Language, languages } from "./languages";

export type Texts<Text> = Readonly<Record<Language, Text>>;

const storageKey = "preview-language";
const addressKey = "lang";

export const menuLanguages = languagesInMenu(location.search);

const offered: readonly SiteLanguage[] = [...languages, ...menuLanguages];

const isOffered = (value: string | null): value is SiteLanguage =>
  offered.some((language) => language === value);

// English stands in for a language without texts.
const writtenFor = (language: SiteLanguage): Language =>
  isWrittenLanguage(language) ? language : "en";

function remembered(): string | null {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function startingLanguage(): SiteLanguage {
  const inAddress = new URLSearchParams(location.search).get(addressKey);
  if (isOffered(inAddress)) return inAddress;
  const stored = remembered();
  if (isOffered(stored)) return stored;
  return languageOfBrowser(navigator.languages, offered) ?? "ja";
}

const starting = startingLanguage();

function show(language: SiteLanguage) {
  document.documentElement.lang = writtenFor(language);
  const address = new URL(location.href);
  address.searchParams.set(addressKey, language);
  history.replaceState(history.state, "", address);
}

show(starting);

function remember(language: SiteLanguage) {
  try {
    localStorage.setItem(storageKey, language);
  } catch {
    // Without storage the address still carries the choice.
  }
}

const LanguageContext = createContext(writtenFor(starting));

interface LanguageChoice {
  // The one that was chosen last; the page may still be on its way to it.
  readonly chosen: SiteLanguage;
  readonly choose: (language: SiteLanguage) => void;
}

const ChoiceContext = createContext<LanguageChoice>({
  chosen: starting,
  choose: () => undefined,
});

// The page is mounted anew in another language, which takes long. So the control answers first and the page follows.
export function LanguageProvider({ children }: PropsWithChildren) {
  const [chosen, setChosen] = useState(starting);
  const [language, setLanguage] = useState(starting);
  useLayoutEffect(() => {
    show(language);
  }, [language]);
  const choice = useMemo(
    () => ({
      chosen,
      choose: (next: SiteLanguage) => {
        setChosen(next);
        remember(next);
        afterPaint(() => startTransition(() => setLanguage(next)));
      },
    }),
    [chosen],
  );
  return createElement(
    ChoiceContext,
    { value: choice },
    createElement(LanguageContext, { value: writtenFor(language) }, children),
  );
}

export const useLanguageChoice = (): LanguageChoice => use(ChoiceContext);

export const useLanguage = (): Language => use(LanguageContext);

// The shape comes from the Japanese text, so a key missing in another language does not compile.
export function defineTexts<Text>(texts: {
  readonly ja: Text;
  readonly zh: NoInfer<Text>;
  readonly en: NoInfer<Text>;
}): Texts<Text> {
  return texts;
}

export function useTexts<Text>(texts: Texts<Text>): Text {
  return texts[useLanguage()];
}
