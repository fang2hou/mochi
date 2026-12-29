import {
  type LazyModule,
  lazyModule,
  useLazyModule,
} from "../../registry/ui/lazy-module";
import type { SiteLanguage } from "./languages";
import { useLanguage } from "./language";
import { nothingToLoad } from "./loading";

export interface Purpose {
  // What one uses it for, in a few plain words.
  readonly use: string;
  // Other words under which somebody may look for it.
  readonly words: readonly string[];
}

export type Purposes = Readonly<Record<string, Purpose>>;

const files = import.meta.glob<{ readonly default: Purposes }>(
  "../purposes/*.ts",
);

const codes: Readonly<Record<string, LazyModule<Purposes>>> =
  Object.fromEntries(
    Object.entries(files).map(([path, load]) => [
      path.replace(/^.*\/|\.ts$/g, ""),
      lazyModule(async () => (await load()).default),
    ]),
  );

const codeOf = (language: SiteLanguage) => codes[language] ?? nothingToLoad;

// Everybody may type an English word, whatever the language of the page.
export function usePurposes(): {
  readonly own: Purposes | undefined;
  readonly english: Purposes | undefined;
} {
  const language = useLanguage();
  const own = useLazyModule<Purposes | null>(codeOf(language)) ?? undefined;
  const english = useLazyModule<Purposes | null>(codeOf("en")) ?? undefined;
  return { own, english };
}
