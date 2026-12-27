export interface CrumbRoom {
  // As wide as each piece would like to be, its arrow included.
  readonly widths: readonly number[];
  // The button that stands for the pieces folded away.
  readonly more: number;
  readonly gap: number;
  readonly room: number;
  // So much of the last name stays in view before more pieces fold.
  readonly leastLast: number;
}

export interface Fold {
  readonly from: number;
  readonly to: number;
}

export const noFold: Fold = { from: 0, to: 0 };

// Which pieces fold: from the second on, as few as it takes. The first one goes only when nothing else is left, and the
// last one never does; it is cut instead.
export function foldCrumbs({
  widths,
  more,
  gap,
  room,
  leastLast,
}: CrumbRoom): Fold {
  const last = widths.length - 1;
  const rowOf = (pieces: readonly number[]) =>
    pieces.reduce((sum, width) => sum + width, 0) +
    gap * Math.max(0, pieces.length - 1);
  if (last < 1 || rowOf(widths) <= room) return noFold;
  const cut = Math.min(widths[last] ?? 0, leastLast);
  const whole = widths.slice(0, last);
  for (let to = 2; to <= last; to += 1)
    if (rowOf([...whole.slice(0, 1), more, ...whole.slice(to), cut]) <= room)
      return { from: 1, to };
  // A path of two has nothing between its ends to fold.
  if (rowOf([...whole, cut]) <= room) return noFold;
  return { from: 0, to: last };
}
