import { endPrice, type OfferPart } from "../../registry/ui/end-prices";
import type { Criterion, Scores } from "../../registry/ui/ranking";

export type GoodsId = "compact" | "hand" | "basic";
export type ShopId = "s1" | "s2" | "s3";
export type ColourId = "cream" | "black" | "sage";
export type PlaceId = "home" | "gift" | "pickup" | "other";
export type CriterionId = "quiet" | "price" | "easy" | "soon";

export const goodsIds = ["compact", "hand", "basic"] as const;
export const shopIds = ["s1", "s2", "s3"] as const;
export const colourIds = ["cream", "black", "sage"] as const;
export const criterionIds = ["quiet", "price", "easy", "soon"] as const;

export const scores: Readonly<Record<GoodsId, Scores>> = {
  compact: { quiet: 0.6, price: 0.35, easy: 1, soon: 0.7 },
  hand: { quiet: 1, price: 0.7, easy: 0.2, soon: 0.4 },
  basic: { quiet: 0.25, price: 1, easy: 0.6, soon: 1 },
};

// Tuesday: ordered today, and it has to be there on Friday.
export const orderedOn = new Date(2027, 0, 19, 10, 20).getTime();
export const changesUntil = new Date(2027, 0, 19, 18).getTime();
export const packedOn = new Date(2027, 0, 20, 9).getTime();
export const arrivesOn: Readonly<Record<GoodsId, number>> = {
  basic: new Date(2027, 0, 20).getTime(),
  compact: new Date(2027, 0, 21).getTime(),
  hand: new Date(2027, 0, 22).getTime(),
};

// What the two answers say about what counts. Without them each counts as in the request.
export interface Needs {
  readonly early?: string;
  readonly cups?: string;
}

export const weightsFor = ({
  early,
  cups,
}: Needs): Readonly<Record<CriterionId, number>> => ({
  quiet: early === "no" ? 1 : 2,
  price: 1,
  easy: cups === "many" ? 3 : 2,
  soon: 1,
});

export const criteriaFor = (
  needs: Needs,
  names: Readonly<Record<CriterionId, string>>,
): readonly Criterion[] => {
  const weights = weightsFor(needs);
  return criterionIds.map((id) => ({
    id,
    label: names[id],
    weight: weights[id],
  }));
};

// All of them in every language, as 0 where a country does not know them: what is left out would be taken from English.
export interface ShopPrice {
  readonly price: number;
  readonly shipping: number;
  // Added at the till, where prices are written without it.
  readonly tax: number;
  // It comes off when one pays.
  readonly coupon: number;
  // They come back later: they count in the comparison, and not in what is paid.
  readonly points: number;
}

export type PriceParts = Readonly<
  Record<"shipping" | "tax" | "coupon" | "points", string>
>;

const paidParts = (
  { shipping, tax, coupon }: ShopPrice,
  names: PriceParts,
): readonly OfferPart[] => [
  { label: names.shipping, amount: shipping },
  ...(tax === 0 ? [] : [{ label: names.tax, amount: tax }]),
  ...(coupon === 0 ? [] : [{ label: names.coupon, amount: -coupon }]),
];

export const partsOf = (
  offer: ShopPrice,
  names: PriceParts,
): readonly OfferPart[] => [
  ...paidParts(offer, names),
  ...(offer.points === 0
    ? []
    : [{ label: names.points, amount: -offer.points }]),
];

export const paidPartsOf = (
  offer: ShopPrice,
  names: PriceParts,
  quantity: number,
): readonly OfferPart[] =>
  paidParts(offer, names).map(({ label, amount }) => ({
    label,
    amount: label === names.shipping ? amount : amount * quantity,
  }));

const noNames: PriceParts = {
  shipping: "s",
  tax: "t",
  coupon: "c",
  points: "p",
};

export const paidFor = (offer: ShopPrice, quantity: number): number =>
  endPrice({
    price: offer.price * quantity,
    parts: paidPartsOf(offer, noNames, quantity),
  });

export const inTheEnd = (offer: ShopPrice): number =>
  endPrice({ price: offer.price, parts: partsOf(offer, noNames) });

type Offers = Readonly<Record<ShopId, ShopPrice>>;

// Where it costs least in the end, and where it does after that one.
export const shopsByPrice = (offers: Offers): readonly ShopId[] =>
  shopIds.toSorted(
    (one, other) => inTheEnd(offers[one]) - inTheEnd(offers[other]),
  );

const course = [1.02, 1.02, 1, 1.06, 1.06, 0.98, 1.01, 1.01, 1];

// Half a year of prices up to that of today, in amounts a shop would write.
export const historyOf = (price: number, step: number): readonly number[] =>
  course.map((share) =>
    share === 1 ? price : Math.round((price * share) / step) * step,
  );

// In a sentence the month is written out: a short one may end in a point of its own.
export const writtenDay = (time: number, locale: string): string =>
  new Intl.DateTimeFormat(locale, {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(time);
