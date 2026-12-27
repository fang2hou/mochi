import {
  fitNames,
  leastWidth,
  type SegmentFit,
  type SegmentName,
  type SegmentWidths,
  wishedRoom,
} from "./segment-layout";

// Which names of a row stand there in full and how wide each item is then. Nothing here knows the page.

export type SegmentShortening = "never" | "auto" | "others" | "all";

export interface SegmentForms {
  readonly full: SegmentName;
  // Only where it is narrower than the full name.
  readonly short?: SegmentName | undefined;
  // No choice but the button of a menu, say: there is no name to open.
  readonly isButton?: boolean;
}

export interface SegmentAsk {
  readonly shorten: SegmentShortening;
  readonly chosen: number;
  // Under the pointer, or with the focus of the keyboard.
  readonly pointed: number;
  // A finger cannot hover, so the chosen name stands there in full.
  readonly touch: boolean;
}

// A name that has gone short comes back once there is this much more room than it needs.
const settlePx = 8;
const roundingPx = 1;

const sum = (values: readonly number[]) =>
  values.reduce((all, value) => all + value, 0);

const saving = ({ full, short }: SegmentForms) =>
  short === undefined ? 0 : full.width - short.width;

const shownAs = ({ full, short }: SegmentForms, isOpen: boolean) =>
  isOpen ? full : (short ?? full);

const pick = (names: readonly SegmentForms[], open: readonly boolean[]) =>
  names.map((name, index) => shownAs(name, open[index] ?? true));

// What stands there in full where there is room for it.
export function wishedOpen(
  names: readonly SegmentForms[],
  { shorten, chosen, pointed, touch }: SegmentAsk,
): readonly boolean[] {
  return names.map(({ short }, index) => {
    if (short === undefined || index === pointed) return true;
    if (shorten === "never" || shorten === "auto") return true;
    return index === chosen && (shorten === "others" || touch);
  });
}

// The name that gives most room goes first, so that as few as possible go; of two alike the later one, for a row is
// read from its start. The chosen name is the last, but for the one that is asked for.
function goingOrder(
  names: readonly SegmentForms[],
  open: readonly boolean[],
  { chosen, pointed }: SegmentAsk,
): readonly number[] {
  const rank = (index: number) =>
    index === pointed ? 2 : index === chosen ? 1 : 0;
  const savings = names.map(saving);
  return names
    .flatMap(({ short }, index) =>
      short !== undefined && open[index] ? [index] : [],
    )
    .sort(
      (one, other) =>
        rank(one) - rank(other) ||
        (savings[other] ?? 0) - (savings[one] ?? 0) ||
        other - one,
    );
}

// `before` says which names stood there in full until now.
export function fittingOpen(
  names: readonly SegmentForms[],
  ask: SegmentAsk,
  gap: number,
  room: number,
  before?: readonly boolean[],
): readonly boolean[] {
  const wished = wishedOpen(names, ask);
  const free = room - gap * (names.length - 1) + roundingPx;
  const without = (order: readonly number[], count: number) => {
    const gone = new Set(order.slice(0, count));
    return wished.map((isOpen, index) => isOpen && !gone.has(index));
  };
  const needed = (open: readonly boolean[]) =>
    sum(pick(names, open).map(leastWidth));
  const countIn = (order: readonly number[], space: number) => {
    let count = 0;
    while (count < order.length && needed(without(order, count)) > space)
      count++;
    return count;
  };
  const order = goingOrder(names, wished, ask);
  const least = countIn(order, free);
  // Even alone the name that is asked for has no room, so the row stays as it is at rest.
  if (order[least - 1] === ask.pointed && ask.shorten !== "never")
    return fittingOpen(
      names.map((name, index) =>
        index === ask.pointed ? { full: name.short ?? name.full } : name,
      ),
      { ...ask, pointed: -1 },
      gap,
      room,
      before,
    ).map((isOpen, index) => isOpen && index !== ask.pointed);
  const shortBefore = order.filter((index) => before?.[index] === false).length;
  const careful = countIn(order, free - settlePx);
  return without(order, Math.max(least, Math.min(shortBefore, careful)));
}

// Short names are as wide as the widest of them, and those in full as the widest in full. One that has no short form
// does not make the others wider.
function evenNames(
  names: readonly SegmentForms[],
  open: readonly boolean[],
): readonly SegmentName[] {
  const widest = (all: readonly (SegmentName | undefined)[]) =>
    Math.max(0, ...all.map((name) => name?.width ?? 0));
  const short = widest(names.map((name) => name.short));
  const full = widest(names.map((name) => name.short && name.full));
  return names.map((name, index) => {
    const shown = shownAs(name, open[index] ?? true);
    const least = name.short !== undefined && open[index] ? full : short;
    return { ...shown, width: Math.max(shown.width, least) };
  });
}

function wishedNames(
  names: readonly SegmentForms[],
  open: readonly boolean[],
  kind: SegmentWidths,
): readonly SegmentName[] {
  return kind === "own" ? pick(names, open) : evenNames(names, open);
}

const isWhole = (names: readonly SegmentForms[], open: readonly boolean[]) =>
  names.every(({ short }, index) => short === undefined || open[index]);

// How wide the row would like to be with these names in full.
export function wishedLength(
  names: readonly SegmentForms[],
  open: readonly boolean[],
  gap: number,
  kind: SegmentWidths,
): number {
  if (isWhole(names, open))
    return wishedRoom(
      names.map(({ full }) => full.width),
      gap,
      kind,
    );
  return wishedRoom(
    wishedNames(names, open, kind).map(({ width }) => width),
    gap,
    "own",
  );
}

export function fitForms(
  names: readonly SegmentForms[],
  open: readonly boolean[],
  gap: number,
  room: number,
  kind: SegmentWidths,
): SegmentFit {
  if (isWhole(names, open))
    return fitNames(
      names.map(({ full }) => full),
      gap,
      room,
      kind,
    );
  const own = pick(names, open);
  const wished = wishedNames(names, open, kind);
  const free = room - gap * (names.length - 1);
  const ownRoom = sum(own.map(({ width }) => width));
  const more = sum(wished.map(({ width }) => width)) - ownRoom;
  const share =
    more > 0 ? Math.min(Math.max((free - ownRoom) / more, 0), 1) : 0;
  return fitNames(
    own.map((name, index) => ({
      ...name,
      width:
        name.width +
        share * ((wished[index]?.width ?? name.width) - name.width),
    })),
    gap,
    room,
    "own",
  );
}

// Under a pointer on such a button the names close and the row becomes as short as it is at rest. Held as wide as it
// was, it would leave the button all the room of the names.
export const isHeldAt = (
  names: readonly SegmentForms[],
  pointed: number,
): boolean => names[pointed] !== undefined && !names[pointed].isButton;

export interface HeldRow {
  readonly open: readonly boolean[];
  readonly widths: readonly number[];
}

// The item under a resting pointer may only grow at both its ends: the items on either side of it take no more room
// than they have now, the row does not become shorter, and it gets what the others leave. A width goes straight from
// what is seen to what is wanted, so this holds at every moment on the way.
export function heldUnder(
  pointed: number,
  now: readonly number[],
  names: readonly SegmentForms[],
  { open, widths }: HeldRow,
): HeldRow {
  const held = [...widths];
  const stays = [...open];
  const sides = [
    [0, pointed],
    [pointed + 1, widths.length],
  ] as const;
  for (const [from, to] of sides) {
    if (sum(widths.slice(from, to)) <= sum(now.slice(from, to)) + 0.01)
      continue;
    for (let index = from; index < to; index++) {
      const name = names[index];
      const seen = now[index] ?? 0;
      if (name === undefined) continue;
      if (name.short !== undefined && seen < leastWidth(name.full))
        stays[index] = false;
      held[index] = Math.min(seen, widths[index] ?? seen);
    }
  }
  const others = sum(held) - (held[pointed] ?? 0);
  held[pointed] = Math.max(sum(now), sum(widths)) - others;
  return { open: stays, widths: held };
}
