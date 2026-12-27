export interface OfferPart {
  // "Shipping", "Sales tax", "Points".
  readonly label: string;
  // Below zero for what comes off or comes back.
  readonly amount: number;
}

export interface PricedOffer {
  readonly price: number;
  readonly parts?: readonly OfferPart[];
}

export const endPrice = ({ price, parts = [] }: PricedOffer): number =>
  parts.reduce((sum, { amount }) => sum + amount, price);

// The cheapest in the end first. One that is gone comes last, whatever it would have cost.
export const byEndPrice = <
  Offer extends PricedOffer & { readonly gone?: string | undefined },
>(
  offers: readonly Offer[],
): readonly Offer[] =>
  offers.toSorted(
    (one, other) =>
      Number(one.gone !== undefined) - Number(other.gone !== undefined) ||
      endPrice(one) - endPrice(other),
  );
