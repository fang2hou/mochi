import {
  type AddressHit,
  type AddressPath,
  codesOf,
  type PostalChoice,
  samePlace,
} from "./address";

// Whether a postal code and the places beside it belong together, and what is to be done when one of them has changed.
// What somebody wrote is never replaced; what the field itself filled in follows by itself.

const leadsTo = (upper: AddressPath, lower: AddressPath) =>
  upper.every((place, index) => samePlace(place, lower[index]));

export type CodeAnswer =
  | { readonly kind: "keep" }
  | { readonly kind: "fill"; readonly code: string }
  | { readonly kind: "choose"; readonly choices: readonly PostalChoice[] }
  // The places have another code.
  | { readonly kind: "differs"; readonly code: string }
  // The code has other places.
  | { readonly kind: "elsewhere"; readonly hits: readonly AddressHit[] };

const keep = { kind: "keep" } as const;

const isOneOf = (choices: readonly PostalChoice[], code: string) =>
  choices.some(([each]) => each === code);

// The places were chosen. `hits` are what the code stands for, as far as that is known.
export function codeAfter(
  path: AddressPath,
  code: string,
  isFilledIn: boolean,
  hits: readonly AddressHit[] = [],
): CodeAnswer {
  const own = codesOf(path.at(-1));
  if (code !== "") {
    if (isOneOf(own, code)) return keep;
    if (hits.some((hit) => leadsTo(path, hit.path))) return keep;
    if (own.length === 0 && hits.some((hit) => leadsTo(hit.path, path)))
      return keep;
  }
  const [first] = own;
  if (first === undefined) {
    if (isFilledIn) return { kind: "fill", code: "" };
    return hits.length === 0 ? keep : { kind: "elsewhere", hits };
  }
  if (own.length > 1) return { kind: "choose", choices: own };
  return { kind: isFilledIn ? "fill" : "differs", code: first[0] };
}

export type PlacesAnswer =
  | CodeAnswer
  | { readonly kind: "unknown" }
  | { readonly kind: "arrive"; readonly hit: AddressHit }
  | { readonly kind: "offer"; readonly hits: readonly AddressHit[] };

const oneOrMore = (hits: readonly AddressHit[]): PlacesAnswer => {
  const [first, ...others] = hits;
  if (first === undefined) return { kind: "unknown" };
  return others.length === 0
    ? { kind: "arrive", hit: first }
    : { kind: "offer", hits };
};

// The code was typed, and `hits` came back for it.
export function placesAfter(
  hits: readonly AddressHit[],
  path: AddressPath,
  code: string,
  isFilledIn: boolean,
): PlacesAnswer {
  if (isFilledIn || hits.length === 0) return oneOrMore(hits);
  const onward = hits.filter((hit) => leadsTo(path, hit.path));
  const same = onward.find((hit) => hit.path.length === path.length);
  if (onward.length > 0)
    return same === undefined
      ? oneOrMore(onward)
      : { kind: "arrive", hit: same };
  return hits.some((hit) => leadsTo(hit.path, path))
    ? codeAfter(path, code, false, hits)
    : isOneOf(codesOf(path.at(-1)), code)
      ? keep
      : { kind: "elsewhere", hits };
}
