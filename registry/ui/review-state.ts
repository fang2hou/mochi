export type ReviewItemState = "sure" | "open" | "checked";

export interface ReviewItem {
  readonly id: string;
  // Only what asks for a look is on the way.
  readonly asks: boolean;
  // Items of one group stand together.
  readonly group?: string;
}

export interface Check {
  // What the person put in the place of the agent's value.
  readonly correction?: string;
}

// By the id of the item. What nobody has looked at is missing.
export type Checks = Readonly<Record<string, Check>>;

export const stateOfItem = (
  { id, asks }: ReviewItem,
  checks: Checks,
): ReviewItemState => {
  if (checks[id] !== undefined) return "checked";
  return asks ? "open" : "sure";
};

export const openItems = (
  items: readonly ReviewItem[],
  checks: Checks,
): readonly ReviewItem[] =>
  items.filter((item) => stateOfItem(item, checks) === "open");

// The next one that is still open, from the current one on and then from the beginning.
export function nextOpen(
  items: readonly ReviewItem[],
  checks: Checks,
  current: string | undefined,
): string | undefined {
  const at = items.findIndex(({ id }) => id === current);
  const [before, after] = [items.slice(0, at + 1), items.slice(at + 1)];
  return openItems([...after, ...before], checks)[0]?.id;
}

// One step on or back along everything that asked, also what is checked by now, so one can look back.
export function stepFrom(
  items: readonly ReviewItem[],
  current: string | undefined,
  by: 1 | -1,
): string | undefined {
  const at = items.findIndex(({ id }) => id === current);
  const way =
    by === 1
      ? items.slice(at + 1)
      : items.slice(0, at === -1 ? items.length : at).toReversed();
  return way.find(({ asks }) => asks)?.id;
}
