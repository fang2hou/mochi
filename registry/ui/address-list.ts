import {
  type AddressCountry,
  type AddressPath,
  type AddressPlace,
  type AddressSource,
  bestMatches,
  codesOf,
  samePlace,
} from "./address";

export interface AddressEntry extends Omit<AddressPlace, "isLast"> {
  readonly children?: readonly AddressEntry[];
}

interface Known {
  readonly entries: readonly AddressEntry[];
  readonly all: readonly AddressPath[];
  readonly codes: ReadonlyMap<string, readonly AddressPath[]>;
}

const placeOf = ({ children, ...place }: AddressEntry): AddressPlace =>
  children === undefined || children.length === 0
    ? { ...place, isLast: true }
    : place;

function known(entries: readonly AddressEntry[]): Known {
  const all: AddressPath[] = [];
  const codes = new Map<string, AddressPath[]>();
  const walk = (level: readonly AddressEntry[], above: AddressPath) => {
    for (const entry of level) {
      const place = placeOf(entry);
      const path = [...above, place];
      all.push(path);
      for (const [code] of codesOf(entry)) {
        const paths = codes.get(code);
        if (paths === undefined) codes.set(code, [path]);
        else paths.push(path);
      }
      walk(entry.children ?? [], path);
    }
  };
  walk(entries, []);
  return { entries, all, codes };
}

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
      lookUp: async (code: string) =>
        ((await list()).codes.get(code) ?? []).map((path) => ({ path })),
    }),
    children: async (path) => {
      let level = (await list()).entries;
      for (const place of path)
        level = level.find((entry) => samePlace(entry, place))?.children ?? [];
      return level.map(placeOf);
    },
    search: async (text) => bestMatches(country, (await list()).all, text),
  };
}
