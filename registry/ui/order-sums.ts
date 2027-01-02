export interface TakenOff {
  readonly off: number;
  // To pay after this one.
  readonly left: number;
}

const inCents = (amount: number) => Math.round(amount * 100);

// Each of them lowers what the ones before it have left, and never below nothing.
export function takeOff(
  total: number,
  most: readonly number[],
): readonly TakenOff[] {
  let left = inCents(total);
  return most.map((amount) => {
    const off = Math.min(left, Math.max(0, inCents(amount)));
    left -= off;
    return { off: off / 100, left: left / 100 };
  });
}

export interface PointsRule {
  /** Total available point balance. */
  readonly balance: number;
  /** Currency value of a single point, such as 1 for yen or 0.01 for cents. */
  readonly worth: number;
  /** Increment step in which points can be redeemed, such as 100. */
  readonly step?: number;
}

// How many points can be used for what is left to pay.
export function mostPoints(
  left: number,
  { balance, worth, step = 1 }: PointsRule,
): number {
  const needed = Math.floor(inCents(left) / inCents(worth));
  return Math.floor(Math.min(balance, needed) / step) * step;
}
