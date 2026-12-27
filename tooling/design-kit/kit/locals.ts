import type { Variant } from "../description";

interface Entry<Value> {
  readonly variant: Variant;
  readonly signature: string;
  readonly value: Value;
}

const subsets = (names: readonly string[]): readonly (readonly string[])[] =>
  names
    .reduce<readonly (readonly string[])[]>(
      (all, name) => [...all, ...all.map((each) => [...each, name])],
      [[]],
    )
    .toSorted((a, b) => a.length - b.length);

/**
 * Names for values that are written in the sheet of a part and have no token. A value is named by the layer, by what it
 * is there, and by the fewest properties that decide on it.
 */
export class Locals<Value> {
  readonly #entries = new Map<string, Entry<Value>[]>();
  readonly #names = new Map<string, string>();

  note(place: string, variant: Variant, signature: string, value: Value) {
    const entries = this.#entries.get(place) ?? [];
    entries.push({ variant, signature, value });
    this.#entries.set(place, entries);
  }

  settle(): ReadonlyMap<string, Value> {
    const values = new Map<string, Value>();
    for (const [place, entries] of this.#entries) {
      const names = Object.keys(entries[0]?.variant ?? {});
      const deciding =
        subsets(names).find((subset) => {
          const found = new Map<string, string>();
          return entries.every(({ variant, signature }) => {
            const key = subset.map((name) => variant[name]).join("/");
            const known = found.get(key);
            found.set(key, signature);
            return known === undefined || known === signature;
          });
        }) ?? names;
      for (const { variant, value } of entries) {
        const name = [place, ...deciding.map((each) => variant[each])].join(
          "/",
        );
        this.#names.set(`${place}\n${JSON.stringify(variant)}`, name);
        values.set(name, value);
      }
    }
    return values;
  }

  nameOf(place: string, variant: Variant): string {
    const name = this.#names.get(`${place}\n${JSON.stringify(variant)}`);
    if (name === undefined) throw new Error(`${place} has no name`);
    return name;
  }
}
