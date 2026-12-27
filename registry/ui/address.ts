import type { ByLanguage } from "./locale";

// The levels of an address, how one country writes them, and what is typed or pasted read as a path through them.

export interface AddressPlace {
  readonly name: string;
  // For the source; names alone tell the places of one level apart.
  readonly id?: string;
  // How it is said, so that it is found by it: kana, or pinyin with a space between the syllables.
  readonly reading?: string;
  // The heading it stands under, such as a region.
  readonly group?: string;
  readonly postalCode?: string;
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

// Where the places come from: a service, a file, a table.
export interface AddressSource {
  // What is right below a path, `[]` for the first level. An empty list ends the path there.
  readonly children: (path: AddressPath) => Promise<readonly AddressPlace[]>;
  // The paths of a postal code, given as digits alone. Several are offered for a choice, none is an unknown code.
  readonly lookUp?: (
    code: string,
    signal: AbortSignal,
  ) => Promise<readonly AddressPath[]>;
  // Places at any depth.
  readonly search?: (
    text: string,
    signal: AbortSignal,
  ) => Promise<readonly AddressPath[]>;
}

export interface AddressCountry {
  // The language its names are written in, so that they get its letters on every page.
  readonly language: string;
  // What the street with its number and the way inside the building are called.
  readonly lineLabels: ByLanguage<{
    readonly street: string;
    readonly building: string;
  }>;
  readonly postalDigits: number;
  readonly writePostalCode: (digits: string) => string;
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
  // What belongs to the street and number at the head of the rest of an address.
  readonly street: RegExp;
  // Rows of official lists that are no part of an address.
  readonly fillers?: readonly string[];
}

export const plain = (text: string) => text.normalize("NFKC");

const folded = (text: string) => text.replaceAll("ヶ", "ケ").toLowerCase();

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

// How many letters at the head of the text write the place; its ending may be left out.
function writtenLength(
  { ending }: AddressCountry,
  { name }: AddressPlace,
  text: string,
): number {
  const head = folded(text);
  if (head.startsWith(folded(name))) return name.length;
  const short = name.replace(ending, "");
  return short.length > 1 &&
    short !== name &&
    head.startsWith(folded(short)) &&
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

// In one line, as one writes it on a parcel.
export function formatAddress(
  { postalMark }: AddressCountry,
  { postalCode, path, street, building }: AddressValue,
): string {
  const places = path.map(({ name }) => name).join("");
  return [
    postalCode === "" ? "" : `${postalMark}${postalCode}`,
    `${places}${street}`,
    building,
  ]
    .filter((part) => part !== "")
    .join(" ");
}
