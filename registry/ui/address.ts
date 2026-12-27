import type { ByLanguage } from "./locale";

// The levels of an address, how one country writes them, and what is typed or pasted read as a path through them.

// One of several codes of a place, and the part of it that it is for.
export type PostalChoice = readonly [code: string, part: string];

export interface AddressPlace {
  readonly name: string;
  // For the source; names alone tell the places of one level apart.
  readonly id?: string;
  // How it is said, so that it is found by it: kana, or pinyin with a space between the syllables.
  readonly reading?: string;
  // The heading it stands under, such as a region.
  readonly group?: string;
  // As digits alone.
  readonly postalCode?: string | readonly PostalChoice[];
  // Nothing is below it. Without this the source is asked.
  readonly isLast?: boolean;
}

export type AddressPath = readonly AddressPlace[];

export interface AddressValue {
  // As the country writes it, or an empty string.
  readonly postalCode: string;
  readonly path: AddressPath;
  readonly street: string;
  readonly building: string;
}

export const emptyAddress: AddressValue = {
  postalCode: "",
  path: [],
  street: "",
  building: "",
};

// What a postal code stands for: places, and for a large building or an office what comes behind them too.
export interface AddressHit extends Partial<
  Pick<AddressValue, "street" | "building">
> {
  readonly path: AddressPath;
}

// Where the places come from: a service, a file, a table.
export interface AddressSource {
  // What is right below a path, `[]` for the first level. An empty list ends the path there.
  readonly children: (path: AddressPath) => Promise<readonly AddressPlace[]>;
  // What a postal code stands for, given as digits alone. Several are offered for a choice, none is an unknown code.
  readonly lookUp?: (
    code: string,
    signal: AbortSignal,
  ) => Promise<readonly AddressHit[]>;
  // Places at any depth, best below the path that is open.
  readonly search?: (
    text: string,
    signal: AbortSignal,
    within: AddressPath,
  ) => Promise<readonly AddressPath[]>;
}

export interface AddressCountry {
  // The language its names are written in, so that they get its letters on every page.
  readonly language: string;
  readonly lineLabels: ByLanguage<{
    // What stands for the number behind the last place, short, for there is little room.
    readonly street: string;
    // The same when the lowest level is written by hand with it.
    readonly rest: string;
    readonly building: string;
  }>;
  // Whether a form asks for the postal code unless it says otherwise.
  readonly asksPostalCode: boolean;
  readonly postalDigits: number;
  // Also of a code that is still being typed.
  readonly writePostalCode: (digits: string) => string;
  // So many levels have to be chosen; what is below them may be written by hand.
  readonly leastLevels: number;
  // What stands before the code in a written address.
  readonly postalMark: string;
  // One spelling for all the ways a name can be typed by its sound; empty when the text is not of that kind.
  readonly spell: (text: string) => string;
  // Whether a sound is looked for in the middle of a name too, as in 奥多摩 for 西多摩郡奥多摩町.
  readonly findsInside: boolean;
  // The spellings of a reading, such as the whole of it and its initials.
  readonly spellingsOf: (reading: string) => readonly string[];
  // The heading of a reading in a long level without groups, such as its first letter.
  readonly headingOf: (reading: string) => string;
  // The endings one leaves out, as in 浙江 for 浙江省.
  readonly ending: RegExp;
  // What one may write before the name of a place, as in 大字芝.
  readonly prefix?: RegExp;
  // How an address begins that is written from the first level on.
  readonly whole: RegExp;
  // What belongs to the street and number at the head of the rest of an address.
  readonly street: RegExp;
  // Rows of official lists that are no part of an address.
  readonly fillers?: readonly string[];
}

export const codesOf = (place?: AddressPlace): readonly PostalChoice[] => {
  const code = place?.postalCode;
  if (code === undefined || code === "") return [];
  return typeof code === "string" ? [[code, ""]] : code;
};

export const plain = (text: string) => text.normalize("NFKC");

const numerals = "一二三四五六七八九";

const counted = (numeral: string) => {
  const [tens, ones] = numeral.includes("十")
    ? numeral.split("十")
    : ["", numeral];
  const digit = (each = "") => `${numerals.indexOf(each) + 1 || ""}`;
  return numeral.includes("十")
    ? `${digit(tens) || 1}${digit(ones) || 0}`
    : digit(ones);
};

// One form for the ways a name is written: 霞ヶ関 and 霞が関, 北1条西 and 北一条西.
const folded = (text: string) =>
  text
    .replace(/[ヶケ]/g, "が")
    .replaceAll("ノ", "の")
    .replace(/[一二三四五六七八九十]{1,3}(?=[条線丁番号])/g, counted)
    .toLowerCase();

const digitsWith = (count: number) => `((?:\\d[\\s‐-―−ー-]?){${count}})(?!\\d)`;

export interface FoundCode {
  readonly digits: string;
  readonly rest: string;
}

// A postal code at the head of a text or behind its mark, however it is written.
export function postalCodeIn(
  { postalDigits, postalMark }: AddressCountry,
  text: string,
): FoundCode | undefined {
  const flat = plain(text);
  const code = digitsWith(postalDigits);
  const found =
    new RegExp(`^\\s*${code}`).exec(flat) ??
    (postalMark === ""
      ? null
      : new RegExp(`${postalMark}\\s*${code}`).exec(flat));
  if (found === null) return undefined;
  return {
    digits: (found[1] ?? "").replace(/\D/g, ""),
    rest: (
      flat.slice(0, found.index) + flat.slice(found.index + found[0].length)
    ).trim(),
  };
}

// The first digits of a code filter nothing.
export const isCodeBegun = (text: string) =>
  /^[〒\s\d‐-―−ー-]+$/.test(plain(text));

const spellings = new WeakMap<AddressPlace, readonly string[]>();

function spellingsFor(country: AddressCountry, place: AddressPlace) {
  const known = spellings.get(place);
  if (known !== undefined) return known;
  const made =
    place.reading === undefined ? [] : country.spellingsOf(place.reading);
  spellings.set(place, made);
  return made;
}

// Below this length a sound in the middle of a name is found nearly everywhere.
const leastInside = 3;

// How well a place answers to what is typed: 0 best, undefined not at all.
export function matchOf(
  country: AddressCountry,
  place: AddressPlace,
  typed: string,
  said: string,
): number | undefined {
  const name = folded(place.name);
  if (name.startsWith(typed)) return 0;
  if (said !== "") {
    const spelled = spellingsFor(country, place);
    if (spelled.some((each) => each.startsWith(said))) return 1;
    if (
      country.findsInside &&
      said.length >= leastInside &&
      spelled[0]?.includes(said) &&
      !name.includes(typed)
    )
      return 3;
  }
  return name.includes(typed) ? 2 : undefined;
}

export const typedForm = (text: string) =>
  folded(plain(text).replace(/\s+/g, ""));

export function matching(
  country: AddressCountry,
  places: readonly AddressPlace[],
  text: string,
): readonly AddressPlace[] {
  const typed = typedForm(text);
  if (typed === "") return places;
  const said = country.spell(text);
  return places
    .flatMap((place) => {
      const rank = matchOf(country, place, typed, said);
      return rank === undefined ? [] : [{ place, rank }];
    })
    .toSorted((one, other) => one.rank - other.rank)
    .map(({ place }) => place);
}

const mostFound = 12;

export function bestMatches(
  country: AddressCountry,
  paths: readonly AddressPath[],
  text: string,
): readonly AddressPath[] {
  const typed = typedForm(text);
  if (typed === "") return [];
  const said = country.spell(text);
  return paths
    .flatMap((path) => {
      const place = path.at(-1);
      const rank = place && matchOf(country, place, typed, said);
      return rank === undefined ? [] : [{ path, rank }];
    })
    .toSorted(
      (one, other) =>
        one.rank - other.rank || one.path.length - other.path.length,
    )
    .slice(0, mostFound)
    .map(({ path }) => path);
}

export interface AddressGroup {
  readonly heading?: string;
  readonly places: readonly AddressPlace[];
}

// A level longer than this gets the headings of its readings.
const longLevel = 40;

export function arranged(
  country: AddressCountry,
  places: readonly AddressPlace[],
): readonly AddressGroup[] {
  const hasGroups = places.some(({ group }) => group !== undefined);
  if (!hasGroups && places.length <= longLevel) return [{ places }];
  const bySound = ({ reading = "" }: AddressPlace, other: AddressPlace) =>
    reading < (other.reading ?? "") ? -1 : 1;
  const groups = new Map<string, AddressPlace[]>();
  for (const place of hasGroups ? places : places.toSorted(bySound)) {
    const heading =
      place.group ??
      (hasGroups || place.reading === undefined
        ? ""
        : country.headingOf(place.reading));
    const group = groups.get(heading);
    if (group === undefined) groups.set(heading, [place]);
    else group.push(place);
  }
  return [...groups].map(([heading, members]) =>
    heading === "" ? { places: members } : { heading, places: members },
  );
}

export const samePlace = (one?: AddressPlace, other?: AddressPlace) =>
  one !== undefined && one.name === other?.name;

export const keyOf = (path: AddressPath) =>
  path.map(({ name }) => name).join(" ");

// How far all paths go together.
export function commonPath(paths: readonly AddressPath[]): AddressPath {
  const [first = [], ...others] = paths;
  const parting = first.findIndex((place, index) =>
    others.some((path) => !samePlace(place, path[index])),
  );
  const shared = parting === -1 ? first : first.slice(0, parting);
  // Two equal paths are one choice, and a choice keeps at least its last piece.
  return paths.length > 1 && shared.length === first.length
    ? shared.slice(0, -1)
    : shared;
}

const divider = /^[\s,，、]+/;

const isWritten = (name: string, text: string) => folded(text) === folded(name);

// How many letters at the head of the text write the place; its ending may be left out.
function writtenLength(
  { ending, prefix }: AddressCountry,
  { name }: AddressPlace,
  text: string,
): number {
  const before = prefix?.exec(text)?.[0].length ?? 0;
  // A numeral may be longer or shorter than its digits.
  for (const start of before === 0 ? [0] : [0, before])
    for (let end = start + name.length + 2; end > start; end -= 1)
      if (end <= text.length && isWritten(name, text.slice(start, end)))
        return end;
  const short = name.replace(ending, "");
  return short.length > 1 &&
    short !== name &&
    isWritten(short, text.slice(0, short.length)) &&
    !ending.test(text.slice(0, short.length + 1))
    ? short.length
    : 0;
}

export interface ReadAddress {
  readonly path: AddressPath;
  readonly rest: string;
}

// Follows a written address from level to level as far as it names places.
export async function readPath(
  country: AddressCountry,
  text: string,
  childrenOf: (path: AddressPath) => Promise<readonly AddressPlace[]>,
  from: AddressPath = [],
): Promise<ReadAddress> {
  let path = from;
  let rest = plain(text).trim();
  while (rest !== "" && path.at(-1)?.isLast !== true) {
    let best: AddressPlace | undefined;
    let length = 0;
    for (const place of await childrenOf(path)) {
      const written = writtenLength(country, place, rest);
      if (written > length) [best, length] = [place, written];
    }
    if (best === undefined) break;
    path = [...path, best];
    rest = rest.slice(length).replace(divider, "");
  }
  return { path, rest };
}

// What is left of a written address behind its places.
export function linesOf(
  { street }: AddressCountry,
  rest: string,
): Pick<AddressValue, "street" | "building"> {
  const [first = "", ...others] = rest.split(/\n+/).map((line) => line.trim());
  const length = others.length > 0 ? 0 : (street.exec(first)?.[0].length ?? 0);
  const cut = length === 0 ? first.length : length;
  return {
    street: first.slice(0, cut).trim(),
    building: [first.slice(cut), ...others]
      .map((line) => line.trim())
      .filter((line) => line !== "")
      .join(" "),
  };
}

// The places are named once: 神宮前1-2-3 behind 神宮前 is 1-2-3.
export function withoutPlaces(path: AddressPath, street: string): string {
  const text = plain(street).trimStart();
  const names = path.map(({ name }) => name);
  for (const start of names.keys()) {
    const head = names.slice(start).join("");
    if (
      folded(text).startsWith(folded(head)) &&
      /^[\s\d一二三四五六七八九十]/.test(text.slice(head.length))
    )
      return text.slice(head.length).trimStart();
  }
  return street;
}

// The text of a level that ends in a number: 3 or 神宮前3. A name may begin with a numeral itself, or go on with one.
export function withNumber(
  places: readonly AddressPlace[],
  text: string,
): { readonly place?: AddressPlace; readonly number: string } | undefined {
  const typed = plain(text).trimStart();
  const start = typed.search(/\d/);
  const whole = folded(typed);
  if (start === -1 || places.some(({ name }) => folded(name).startsWith(whole)))
    return undefined;
  const number = typed.slice(start);
  if (start === 0) return { number };
  const name = folded(typed.slice(0, start).trimEnd());
  const place = places.find((each) => folded(each.name) === name);
  return place && { place, number };
}

// Line by line, as it stands on an envelope.
export function addressLines(
  { postalMark }: AddressCountry,
  { postalCode, path, street, building }: AddressValue,
): readonly string[] {
  return [
    postalCode === "" ? "" : `${postalMark}${postalCode}`,
    `${path.map(({ name }) => name).join("")}${street}`,
    building,
  ].filter((line) => line !== "");
}

export const formatAddress = (country: AddressCountry, value: AddressValue) =>
  addressLines(country, value).join(" ");
