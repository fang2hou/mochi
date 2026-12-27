export interface Criterion {
  readonly id: string;
  readonly label: string;
  // How much it counts beside the others before anybody has said a word; 1 unless it is given.
  readonly weight?: number;
}

// From 0 to 1 for each criterion. One that is missing is not known, and counts as nothing.
export type Scores = Readonly<Record<string, number | undefined>>;

export interface Ranked<Item> {
  readonly item: Item;
  // What each criterion adds, in the order of the criteria. All of them together are 1 at most.
  readonly shares: readonly number[];
  readonly total: number;
}

// What counts more has so many times the usual weight on top of its own.
const emphasis = 3;

export function sharesOf(
  scores: Scores,
  criteria: readonly Criterion[],
  counting: readonly string[],
): readonly number[] {
  const own = criteria.map(({ weight = 1 }) => weight);
  const usual = own.reduce((sum, each) => sum + each, 0) / (own.length || 1);
  const weights = criteria.map(
    ({ id, weight = 1 }) =>
      weight + (counting.includes(id) ? emphasis * usual : 0),
  );
  const all = weights.reduce((sum, each) => sum + each, 0) || 1;
  return criteria.map(
    ({ id }, index) => ((weights[index] ?? 0) * (scores[id] ?? 0)) / all,
  );
}

// The best first; of two that are alike the one given first.
export function ranked<Item extends { readonly scores: Scores }>(
  items: readonly Item[],
  criteria: readonly Criterion[],
  counting: readonly string[] = [],
): readonly Ranked<Item>[] {
  return items
    .map((item) => {
      const shares = sharesOf(item.scores, criteria, counting);
      return {
        item,
        shares,
        total: shares.reduce((sum, each) => sum + each, 0),
      };
    })
    .toSorted((one, other) => other.total - one.total);
}
