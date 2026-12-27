import {
  type AddressCountry,
  type AddressPath,
  type AddressPlace,
  type AddressSource,
  matchOf,
  samePlace,
  typedForm,
} from "./address";

export interface AddressEntry extends Omit<AddressPlace, "isLast"> {
  readonly children?: readonly AddressEntry[];
}

interface Leaf {
  readonly path: AddressPath;
  readonly place: AddressPlace;
}

interface Known {
  readonly entries: readonly AddressEntry[];
  readonly all: readonly Leaf[];
  readonly codes: ReadonlyMap<string, readonly AddressPath[]>;
}

const placeOf = ({ children, ...place }: AddressEntry): AddressPlace =>
  children === undefined || children.length === 0
    ? { ...place, isLast: true }
    : place;

function known(entries: readonly AddressEntry[]): Known {
  const all: Leaf[] = [];
  const codes = new Map<string, AddressPath[]>();
  const walk = (level: readonly AddressEntry[], above: AddressPath) => {
    for (const entry of level) {
      const place = placeOf(entry);
      const path = [...above, place];
      all.push({ path, place });
      if (entry.postalCode !== undefined) {
        const paths = codes.get(entry.postalCode);
        if (paths === undefined) codes.set(entry.postalCode, [path]);
        else paths.push(path);
      }
      walk(entry.children ?? [], path);
    }
  };
  walk(entries, []);
  return { entries, all, codes };
}

const mostFound = 12;

interface ListOptions {
  // Off for a list without postal codes: one that is typed is then kept as it is.
  readonly hasPostalCodes?: boolean;
}

// A source from one's own list, for as much as fits into a file. It is loaded when it is first asked for.
export function addressList(
  country: AddressCountry,
  load: () => Promise<readonly AddressEntry[]>,
  { hasPostalCodes = true }: ListOptions = {},
): AddressSource {
  let loading: Promise<Known> | undefined;
  const list = () => {
    loading ??= load()
      .then(known)
      .catch((error: unknown) => {
        loading = undefined;
        throw error;
      });
    return loading;
  };
  return {
    ...(hasPostalCodes && {
      lookUp: async (code: string) => (await list()).codes.get(code) ?? [],
    }),
    children: async (path) => {
      let level = (await list()).entries;
      for (const place of path)
        level = level.find((entry) => samePlace(entry, place))?.children ?? [];
      return level.map(placeOf);
    },
    search: async (text) => {
      const typed = typedForm(text);
      const said = country.spell(text);
      if (typed === "") return [];
      return (await list()).all
        .flatMap(({ path, place }) => {
          const rank = matchOf(country, place, typed, said);
          return rank === undefined ? [] : [{ path, rank }];
        })
        .toSorted(
          (one, other) =>
            one.rank - other.rank || one.path.length - other.path.length,
        )
        .slice(0, mostFound)
        .map(({ path }) => path);
    },
  };
}
