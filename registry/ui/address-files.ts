import {
  type AddressCountry,
  type AddressHit,
  type AddressPath,
  type AddressPlace,
  type AddressSource,
  bestMatches,
  codesOf,
  keyOf,
  type PostalChoice,
} from "./address";

// Places of a whole country in files: one index with the upper levels, and for each place of the first level one file
// with the lowest level and one with the codes of single buildings and offices.

export interface AddressIndexPlace {
  readonly name: string;
  readonly reading: string;
  readonly group?: string;
  // The first level alone: the name of its files, and how the codes in them begin.
  readonly id?: string;
  readonly codes?: string;
  readonly postalCode?: string | readonly PostalChoice[];
  readonly children?: readonly AddressIndexPlace[];
  readonly isLast?: boolean;
}

// Name, reading, and its code or codes.
export type AddressFileTown = readonly [
  name: string,
  reading: string,
  postalCode: string | readonly PostalChoice[],
];

// By the names between the first and the last level, with a space between them.
export type AddressFile = Readonly<Record<string, readonly AddressFileTown[]>>;

// Code, the names as in `AddressFile`, the town, the number and the building.
export type AddressSpecial = readonly [
  code: string,
  above: string,
  town: string,
  street?: string,
  building?: string,
];

const townOf = ([
  name,
  reading,
  postalCode,
]: AddressFileTown): AddressPlace => ({
  name,
  reading,
  postalCode,
  isLast: true,
});

const upperOf = ({
  children: _,
  codes: __,
  ...place
}: AddressIndexPlace): AddressPlace => place;

const hasCode = (path: AddressPath, code: string) =>
  codesOf(path.at(-1)).some(([each]) => each === code);

const pathsIn = (
  places: readonly AddressIndexPlace[],
  above: AddressPath = [],
): readonly AddressPath[] =>
  places.flatMap((place) => {
    const path = [...above, upperOf(place)];
    return [path, ...pathsIn(place.children ?? [], path)];
  });

// Each file is loaded when it is first needed and then kept.
export function addressFiles(
  country: AddressCountry,
  load: (name: string) => Promise<unknown>,
): AddressSource {
  const files = new Map<string, Promise<unknown>>();
  const file = <Content>(name: string) => {
    const known =
      files.get(name) ??
      load(name).catch((error: unknown) => {
        files.delete(name);
        throw error;
      });
    files.set(name, known);
    return known as Promise<Content>;
  };
  const index = () => file<readonly AddressIndexPlace[]>("index");

  const placeAt = async (path: AddressPath) => {
    let places = await index();
    let found: AddressIndexPlace | undefined;
    for (const { name } of path) {
      found = places.find((place) => place.name === name);
      places = found?.children ?? [];
    }
    return found;
  };

  const townsIn = async (first: AddressIndexPlace) => {
    const towns = await file<AddressFile>(first.id ?? "");
    const above = pathsIn(first.children ?? [], [upperOf(first)]);
    return above.flatMap((path) =>
      (towns[keyOf(path.slice(1))] ?? []).map((town) => [
        ...path,
        townOf(town),
      ]),
    );
  };

  const specialsIn = async (
    { id, name }: AddressIndexPlace,
    code: string,
  ): Promise<readonly AddressHit[]> => {
    const specials = await file<readonly AddressSpecial[]>(`${id}-special`);
    return specials
      .filter(([each]) => each === code)
      .map(([, above, town, street, building]) => ({
        path: [name, ...above.split(" "), ...(town === "" ? [] : [town])].map(
          (each, place, all) =>
            place === all.length - 1
              ? { name: each, isLast: true }
              : { name: each },
        ),
        street,
        building,
      }));
  };

  return {
    children: async (path) => {
      if (path.length === 0) return (await index()).map(upperOf);
      const [first, ...others] = path;
      const place = await placeAt(path);
      if (place?.children !== undefined) return place.children.map(upperOf);
      const id = (await index()).find(({ name }) => name === first?.name)?.id;
      if (id === undefined || place === undefined || place.isLast) return [];
      const towns = await file<AddressFile>(id);
      return (towns[keyOf(others)] ?? []).map(townOf);
    },
    lookUp: async (code) => {
      const near = (await index()).filter(({ codes = "" }) =>
        codes.split(" ").some((begin) => code.startsWith(begin)),
      );
      const found = await Promise.all(
        near.map(async (place) => {
          const upper = pathsIn([place]);
          const towns = await townsIn(place);
          return [...upper, ...towns].filter((path) => hasCode(path, code));
        }),
      );
      const paths = found.flat();
      if (paths.length > 0) return paths.map((path) => ({ path }));
      return (
        await Promise.all(near.map((place) => specialsIn(place, code)))
      ).flat();
    },
    // The lowest level is looked through where its file is there anyway: below a place of the first level.
    search: async (text, _, within = []) => {
      const places = await index();
      const [first] = within;
      const open = places.find(({ name }) => name === first?.name);
      if (open === undefined)
        return bestMatches(country, pathsIn(places), text);
      const below = [...pathsIn([open]), ...(await townsIn(open))];
      const inside = below.filter((path) =>
        within.every((place, level) => path[level]?.name === place.name),
      );
      return bestMatches(country, inside, text);
    },
  };
}
