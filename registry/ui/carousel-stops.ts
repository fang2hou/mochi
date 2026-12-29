export interface CarouselFrame {
  readonly room: number;
  readonly count: number;
  // The least width of an item. Without one, a single item fills the room.
  readonly itemWidth: number | undefined;
  readonly gap: number;
  // How much of the next item shows.
  readonly peek: number;
}

// How many items stand side by side, and how much is left for the one after them.
export function viewOf({ room, count, itemWidth, gap, peek }: CarouselFrame): {
  readonly perView: number;
  readonly peek: number;
} {
  const fitting = (space: number) =>
    itemWidth === undefined
      ? 1
      : Math.max(1, Math.floor((space + gap) / (itemWidth + gap)));
  if (count <= fitting(room)) return { perView: fitting(room), peek: 0 };
  return {
    perView: fitting(room - peek - gap),
    peek: peek > 0 ? peek + gap : 0,
  };
}

export interface CarouselWay {
  // From one item to the next.
  readonly step: number;
  // The furthest it scrolls.
  readonly most: number;
  readonly stops: number;
}

export const stopsOf = (count: number, perView: number) =>
  Math.max(count - perView, 0) + 1;

// Where the stop `index` lies; the last one ends with the last item, so the way to it is shorter.
// With a single stop, as before the items are counted, it stays at the start.
export function offsetOf(index: number, { step, most, stops }: CarouselWay) {
  if (stops <= 1) return 0;
  return index >= stops - 1 ? most : Math.min(index * step, most);
}

// The place between the stops, as 1.5 half way from the second to the third.
export function placeOf(scrolled: number, way: CarouselWay): number {
  const { stops, step, most } = way;
  if (stops <= 1 || step <= 0) return 0;
  const lastButOne = offsetOf(stops - 2, way);
  if (scrolled <= lastButOne) return Math.max(scrolled / step, 0);
  const rest = most - lastButOne;
  return rest <= 0
    ? stops - 1
    : stops - 2 + Math.min((scrolled - lastButOne) / rest, 1);
}

export interface CarouselRow {
  readonly step: number;
  readonly gap: number;
  readonly room: number;
  readonly count: number;
}

// How far each edge of the view is from where it would cut no item: the edge of one that rests there is whole, and one
// that goes out has gone when the next one arrives.
export function cutsOf(
  scrolled: number,
  { step, gap, room, count }: CarouselRow,
): readonly [before: number, after: number] {
  if (step <= 0) return [0, 0];
  const whole = count * step - gap;
  const from = Math.min(Math.max(scrolled, 0), Math.max(whole - room, 0));
  const cut = (hidden: number) => {
    const into = Math.max(hidden, 0) % step;
    return Math.min(into, step - into);
  };
  return [cut(from), cut(whole - room - from)];
}
