import type { RecordingSpan } from "../../registry/ui/recording-moments";

export type ItemId = "build" | "booking" | "photos" | "language" | "care";
export type DocumentId = "offer" | "prices" | "notes";
export type MomentId =
  | "book"
  | "season"
  | "start"
  | "connect"
  | "budget"
  | "language"
  | "care"
  | "photos";
export type PageId = "pages" | "deadline" | "valid" | "phone" | "noted";
export type QuoteId = MomentId | PageId;

export type WishId = "cheaper" | "march" | "shorter";

// What a change can reach: a sentence, the dates, a row of the price, a day of the schedule.
export type PlaceId =
  | "photos"
  | "photosPrice"
  | "photosDay"
  | "dates"
  | "launch"
  | "deadline"
  | "site"
  | "phone";

export type PointId = "photos" | "rounds" | "care";

export type StatementId =
  | "site"
  | "phone"
  | "launch"
  | "pages"
  | "connect"
  | "photos"
  | "rounds"
  | "language"
  | "care"
  | "deadline"
  | "budget"
  | "valid";

const second = 1000;
const minute = 60 * second;

export const recordingMs = 23 * minute + 10 * second;

export const moments: Readonly<Record<MomentId, number>> = {
  book: minute + 48 * second,
  season: 6 * minute + 20 * second,
  start: 7 * minute + 31 * second,
  connect: 8 * minute + 55 * second,
  budget: 11 * minute + 42 * second,
  language: 13 * minute + 10 * second,
  care: 17 * minute + 2 * second,
  photos: 19 * minute + 36 * second,
};

export const lostSpan: RecordingSpan = {
  start: moments.care,
  end: 17 * minute + 48 * second,
};

export const momentIds = (Object.keys(moments) as readonly MomentId[]).toSorted(
  (one, other) => moments[one] - moments[other],
);

// What was decided before the proposal: which budget holds, and whether the lost part was understood after all.
export interface Premises {
  readonly budget: "said" | "noted";
  readonly heard: boolean;
}

export interface Draft {
  // The changes that have been taken.
  readonly taken: readonly PlaceId[];
  readonly confirmed: readonly PointId[];
  // What the user has written by hand.
  readonly own: Readonly<Partial<Record<StatementId, string>>>;
}

export const firstDraft: Draft = { taken: [], confirmed: [], own: {} };

const reach: Readonly<Record<WishId, readonly PlaceId[]>> = {
  cheaper: ["photos", "photosDay", "photosPrice"],
  march: ["launch", "dates", "deadline"],
  shorter: ["site", "phone"],
};

export const has = (draft: Draft, place: PlaceId): boolean =>
  draft.taken.includes(place);

export const placesOf = (wish: WishId, draft: Draft): readonly PlaceId[] =>
  reach[wish].filter((place) => !has(draft, place));

const isStatement = (place: PlaceId): place is PlaceId & StatementId =>
  !["photosPrice", "photosDay", "dates"].includes(place);

export const isOwn = (draft: Draft, place: PlaceId): boolean =>
  isStatement(place) && draft.own[place] !== undefined;

// The agent's words take the place of those written by hand, which only a press on this very change may do.
export const withTaken = (draft: Draft, places: readonly PlaceId[]): Draft => ({
  ...draft,
  taken: [...new Set([...draft.taken, ...places])],
  own: Object.fromEntries(
    Object.entries(draft.own).filter(([id]) => !places.includes(id as PlaceId)),
  ),
});

// A change that was left in one place and taken in another: the two no longer say the same.
export function mismatchAt(draft: Draft, id: StatementId): readonly PlaceId[] {
  if (draft.own[id] !== undefined) return [];
  if (id === "photos") {
    const open = placesOf("cheaper", draft);
    return open.length < reach.cheaper.length ? open : [];
  }
  if (id === "launch" || id === "deadline")
    return has(draft, id) === has(draft, "dates")
      ? []
      : has(draft, id)
        ? ["dates"]
        : [id];
  return [];
}

// What the agent has assumed, or could not find out, and nobody has confirmed.
export const openPoints = (
  draft: Draft,
  { heard }: Premises,
): readonly PointId[] =>
  (["photos", "rounds", "care"] as const).filter(
    (id) =>
      !draft.confirmed.includes(id) &&
      draft.own[id] === undefined &&
      !(id === "photos" && has(draft, "photos")) &&
      !(id === "care" && heard),
  );

export const itemsOf = (
  draft: Draft,
  { budget, heard }: Premises,
): readonly ItemId[] =>
  (["build", "booking", "photos", "language", "care"] as const).filter(
    (item) =>
      (item !== "photos" || !has(draft, "photosPrice")) &&
      (item !== "language" || budget === "noted") &&
      (item !== "care" || heard),
  );

export const sumOf = (
  items: readonly ItemId[],
  prices: Readonly<Record<ItemId, number>>,
): number => items.reduce((sum, item) => sum + prices[item], 0);

export type PhaseId = "start" | "design" | "photos" | "build" | "launch";

const daysAfter: Readonly<Record<PhaseId | "deadline", number>> = {
  start: 0,
  design: 18,
  deadline: 21,
  photos: 36,
  build: 67,
  launch: 81,
};

export const phases: readonly PhaseId[] = [
  "start",
  "design",
  "photos",
  "build",
  "launch",
];

export const dateOf = (phase: PhaseId | "deadline", inMarch: boolean): number =>
  new Date(2027, inMarch ? 2 : 1, 1 + daysAfter[phase]).getTime();
