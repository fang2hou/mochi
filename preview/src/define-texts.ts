import {
  type FurtherLanguage,
  isWrittenLanguage,
  type Language,
  type SiteLanguage,
} from "./languages";

export type Texts<Text> = Readonly<Record<Language, Text>> & {
  // The build gives it, and a further language has its texts under it.
  readonly key?: string;
};

// The shape comes from the Japanese text, so a key missing in another language does not compile.
export function defineTexts<Text>(
  texts: {
    readonly ja: Text;
    readonly zh: NoInfer<Text>;
    readonly en: NoInfer<Text>;
  },
  key?: string,
): Texts<Text> {
  return key === undefined ? texts : { ...texts, key };
}

// What is missing stays English. A list is given whole.
type PartOf<Text> = Text extends
  string | readonly unknown[] | ((...given: never[]) => unknown)
  ? Text
  : { readonly [Key in keyof Text]?: PartOf<Text[Key]> };

// What a file of a further language may hold: a part of every text its page exports.
export type FurtherTexts<Page> = {
  readonly [
    Name in keyof Page as Page[Name] extends Texts<unknown> ? Name : never
  ]?: Page[Name] extends Texts<infer Text> ? PartOf<Text> : never;
};

// The names of the components by those of their files.
export interface FrameTexts {
  readonly titles?: Readonly<Record<string, string>>;
}

export type FurtherPage = Readonly<Record<string, unknown>>;

type Entries = Readonly<Record<string, unknown>>;

// A key with a space in it is a text itself, so the entries belong together as a list does.
export const hasParts = (value: unknown): value is Entries =>
  typeof value === "object" &&
  value !== null &&
  !Array.isArray(value) &&
  !Object.keys(value).some((key) => /\s/.test(key));

export function laidOver(english: unknown, further: unknown): unknown {
  if (further === undefined) return english;
  if (!hasParts(english) || !hasParts(further)) return further;
  return Object.fromEntries(
    Object.keys(english).map((key) => [
      key,
      laidOver(english[key], further[key]),
    ]),
  );
}

// The texts of a page have one name on all of them, so the page goes before it.
export const keyOf = (page: string, name: string) =>
  name === "texts" || name === "code" ? `${page}.${name}` : name;

const kept = new Map<string, unknown>();
const laid = new Map<string, unknown>();

export function keepTexts(
  language: FurtherLanguage,
  page: string,
  texts: FurtherPage,
) {
  for (const [name, value] of Object.entries(texts))
    kept.set(`${language} ${keyOf(page, name)}`, value);
}

function keptUnder(name: string): unknown {
  if (kept.has(name)) return kept.get(name);
  const dot = name.lastIndexOf(".");
  const list = kept.get(name.slice(0, dot));
  return hasParts(list) ? list[name.slice(dot + 1)] : undefined;
}

export function textsIn<Text>(
  texts: Texts<Text>,
  language: SiteLanguage,
): Text {
  if (isWrittenLanguage(language)) return texts[language];
  if (texts.key === undefined) return texts.en;
  const name = `${language} ${texts.key}`;
  const known = laid.get(name);
  if (known !== undefined) return known as Text;
  const further = keptUnder(name);
  if (further === undefined) return texts.en;
  const whole = laidOver(texts.en, further);
  laid.set(name, whole);
  return whole as Text;
}
