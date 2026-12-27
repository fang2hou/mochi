import { type FurtherPage, keepTexts } from "./define-texts";
import {
  type FurtherLanguage,
  isWrittenLanguage,
  type SiteLanguage,
} from "./languages";

type Files = Readonly<
  Record<string, () => Promise<{ readonly default: FurtherPage }>>
>;

const lists = import.meta.glob<{ readonly default: Files }>("../texts/*.ts");
const listOf = (language: SiteLanguage) => lists[`../texts/${language}.ts`];

export const hasTexts = (language: SiteLanguage) =>
  isWrittenLanguage(language) || listOf(language) !== undefined;

// Those of the first bundle, and every one that was asked for since.
const pages = new Set(["frame", "opening", "tokens"]);
// While the page is on its way to another language, both.
let inUse: readonly SiteLanguage[] = [];
const loading = new Map<string, Promise<void>>();

async function loadPage(language: FurtherLanguage, page: string) {
  const files = (await listOf(language)?.())?.default;
  const texts = await files?.[`./${language}/${page}.ts`]?.();
  if (texts !== undefined) keepTexts(language, page, texts.default);
}

function pageIn(language: SiteLanguage, page: string): Promise<void> {
  if (isWrittenLanguage(language)) return Promise.resolve();
  const name = `${language} ${page}`;
  const known = loading.get(name);
  if (known !== undefined) return known;
  const loads = loadPage(language, page).catch((error: unknown) => {
    loading.delete(name);
    throw error;
  });
  loading.set(name, loads);
  return loads;
}

// For the code of a page, which waits for them.
export async function textsOfPage(page: string): Promise<void> {
  pages.add(page);
  await Promise.all(inUse.map((language) => pageIn(language, page)));
}

// All that the page may show at once in that language. A text that does not come stays English.
export async function textsFor(language: SiteLanguage): Promise<void> {
  inUse = [...inUse, language];
  await Promise.allSettled([...pages].map((page) => pageIn(language, page)));
}

export function keepOnly(language: SiteLanguage) {
  inUse = [language];
}
