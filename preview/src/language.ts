import {
  createContext,
  createElement,
  type PropsWithChildren,
  startTransition,
  use,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { type Texts, textsIn } from "./define-texts";
import { hasTexts, textsFor, keepOnly } from "./further-texts";
import {
  isWrittenLanguage,
  languageOfBrowser,
  languages,
  languagesInMenu,
  type SiteLanguage,
} from "./languages";
import { afterPaint } from "./loading";

export { defineTexts, type Texts, textsIn } from "./define-texts";
export { type Language, languages, type SiteLanguage } from "./languages";

const storageKey = "preview-language";
const addressKey = "lang";

export const menuLanguages = languagesInMenu(location.search);

const offered: readonly SiteLanguage[] = [...languages, ...menuLanguages];

const isOffered = (value: string | null): value is SiteLanguage =>
  offered.some((language) => language === value);

// English stands in for a language without texts.
const writtenFor = (language: SiteLanguage): SiteLanguage =>
  hasTexts(language) ? language : "en";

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

// Nothing to wait for in a language whose texts come with the code.
export const startingTexts = isWrittenLanguage(starting)
  ? undefined
  : textsFor(starting);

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
  const last = useRef(starting);
  useLayoutEffect(() => {
    show(language);
    if (last.current === language) keepOnly(language);
  }, [language]);
  const choice = useMemo(
    () => ({
      chosen,
      choose: (next: SiteLanguage) => {
        last.current = next;
        setChosen(next);
        remember(next);
        const follow = () => {
          if (last.current === next) startTransition(() => setLanguage(next));
        };
        afterPaint(() => {
          if (isWrittenLanguage(next)) follow();
          else void textsFor(next).then(follow);
        });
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

export const useLanguage = (): SiteLanguage => use(LanguageContext);

export const useTexts = <Text>(texts: Texts<Text>): Text =>
  textsIn(texts, useLanguage());
