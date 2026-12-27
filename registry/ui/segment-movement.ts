"use client";

import { cubicBezier } from "motion/react";
import { between } from "./crossfade";
import { still } from "./glide";
import { drawLetters, lettersIn } from "./letter-transition";
import { tokenMs } from "./presence";
import {
  fitForms,
  fittingOpen,
  heldUnder,
  isHeldAt,
  type SegmentAsk,
  type SegmentForms,
  type SegmentShortening,
  wishedLength,
  wishedOpen,
} from "./segment-forms";
import {
  type FittedSegment,
  leastWidth,
  type NameRoom,
  roomOf,
  widthsOf,
} from "./segment-layout";
import type { SegmentPointer } from "./segment-pointer";
import { type Letter, passageTo, type Passage, seenAt } from "./text-diff";
import type { Step } from "./together";

const lengthOf = (value: string) => Number.parseFloat(value) || 0;

const sum = (values: readonly number[]) =>
  values.reduce((all, value) => all + value, 0);

const shorteningOf = (row: HTMLElement) =>
  (row.dataset["shorten"] ?? "never") as SegmentShortening;

export const isShortening = (row: HTMLElement): boolean =>
  shorteningOf(row) !== "never";

// All that changes with the form of an item, each value along one straight line.
interface Shape {
  readonly width: number;
  readonly closer: number;
  readonly letters: number;
  readonly name: number;
  // What a name that is gone takes back of the gap at the icon.
  readonly tuck: number;
  readonly open: number;
}

const shapeAt = (from: Shape, to: Shape, share: number): Shape => ({
  width: between(from.width, to.width, share),
  closer: between(from.closer, to.closer, share),
  letters: between(from.letters, to.letters, share),
  name: between(from.name, to.name, share),
  tuck: between(from.tuck, to.tuck, share),
  open: between(from.open, to.open, share),
});

const itemValues = ({ width, closer }: Shape) => ({
  "--segment-width": `${width}px`,
  "--segment-closer": `${closer}px`,
});

const labelValues = ({ name, tuck, open }: Shape) => ({
  "--name-width": `${name}px`,
  "--name-tuck": `${tuck}px`,
  "--name-open": `${open}`,
});

function write(element: HTMLElement, values: Readonly<Record<string, string>>) {
  for (const [name, value] of Object.entries(values))
    if (element.style.getPropertyValue(name) !== value)
      element.style.setProperty(name, value);
}

interface Item {
  readonly element: HTMLElement;
  readonly label: HTMLElement | undefined;
  readonly forms: SegmentForms;
  readonly room: NameRoom;
  readonly fullName: number;
  readonly shortName: number;
  readonly to: Shape;
  readonly from: Shape;
  readonly isOpen: boolean;
  readonly passage?: Passage | undefined;
}

const noShape: Shape = {
  width: 0,
  closer: 0,
  letters: 0,
  name: 0,
  tuck: 0,
  open: 1,
};

const labelIn = (item: HTMLElement) =>
  item.querySelector<HTMLElement>(":scope > .ui-segmented__names") ?? undefined;

const partIn = (label: HTMLElement | undefined, part: string) =>
  label?.querySelector<HTMLElement>(`:scope > .ui-segmented__${part}`);

const widthOf = (element: HTMLElement | null | undefined) =>
  element ? lengthOf(getComputedStyle(element).width) : 0;

// While the items are as wide as their content asks.
function measured(element: HTMLElement): Item {
  const room = roomOf(element, 0);
  const width = widthOf(element);
  const label = labelIn(element);
  const base = { element, room, from: noShape, to: noShape, isOpen: true };
  if (label === undefined)
    return {
      ...base,
      label,
      forms: {
        full: { width, ...room },
        isButton: element.hasAttribute("aria-haspopup"),
      },
      fullName: 0,
      shortName: 0,
    };
  const short = partIn(label, "short");
  const fullName = widthOf(partIn(label, "name"));
  const shortName = widthOf(short);
  const around = width - Math.max(fullName, shortName);
  const gap = room.gaps / Math.max(room.gapCount, 1);
  const closed = short
    ? { ...room, width: around + shortName }
    : {
        width: around - gap,
        padding: room.padding,
        gaps: room.gaps - gap,
        gapCount: room.gapCount - 1,
      };
  const full = { ...room, width: around + fullName };
  const saves = closed.width < full.width;
  const forms = { full, short: saves ? closed : undefined };
  return { ...base, label, forms, fullName, shortName };
}

function shapeOf(
  { forms, room, label, fullName, shortName }: Item,
  isOpen: boolean,
  width: number,
  closer: number,
): Shape {
  const form = isOpen ? forms.full : (forms.short ?? forms.full);
  const each = closer / Math.max(form.gapCount, 1);
  const isIcon = label !== undefined && !partIn(label, "short");
  const gap = room.gaps / Math.max(room.gapCount, 1) - each;
  return {
    width,
    closer: each,
    letters: form.width - 2 * form.padding - closer,
    name: isOpen ? fullName : shortName,
    tuck: isIcon && !isOpen ? gap : 0,
    open: isOpen ? 1 : 0,
  };
}

const textIn = (element: HTMLElement | null | undefined) =>
  element?.firstChild instanceof Text ? element.firstChild : undefined;

function lettersOf(
  label: HTMLElement | undefined,
  isOpen: boolean,
): readonly Letter[] {
  const name = partIn(label, isOpen ? "name" : "short");
  const stage = partIn(label, "passage");
  const text = textIn(name);
  if (!name || !stage || !text) return [];
  const box = name.getBoundingClientRect();
  const style = getComputedStyle(name);
  const scale = box.width / lengthOf(style.width) || 1;
  return lettersIn(text, box, scale, style, stage);
}

// The curve of the token, so that the share is known at any moment without asking the page.
function curveOf(easing: string): (share: number) => number {
  const numbers = /^cubic-bezier\(([^)]+)\)$/.exec(easing)?.[1]?.split(",");
  const [x1 = 0, y1 = 0, x2 = 1, y2 = 1] = (numbers ?? []).map(Number);
  return cubicBezier(x1, y1, x2, y2);
}

// Where everything is from now on, until the row is still.
export interface RowWay {
  readonly ms: number;
  readonly at: (ms: number) => readonly FittedSegment[];
}

export interface RowPlaces {
  readonly items: readonly HTMLElement[];
  readonly height: number;
  readonly places: readonly FittedSegment[];
  readonly way: RowWay | undefined;
}

export type RowReason =
  // Names, fonts or items are others.
  | "renamed"
  // The room for the row is another one.
  | "resized"
  // Another item is chosen, pointed at or has the focus.
  | "asked";

export interface RowRequest {
  readonly items: readonly HTMLElement[];
  readonly chosen: HTMLElement | null;
  readonly reason: RowReason;
  readonly glides: boolean;
}

interface Clock {
  readonly ms: number;
  readonly easing: string;
  readonly curve: (share: number) => number;
}

// A row whose names go short. It works out once for each change where everything goes and leaves the way to the browser:
// widths, letters and the ground take one curve in the same time, and the next change goes on from what is seen.
export class SegmentMovement {
  readonly #row: HTMLElement;
  readonly #pointer: SegmentPointer;
  readonly #settled: () => void;
  // The page came from a server: the first places are taken from what is seen, and not at once.
  #isHydrated: boolean;
  #items: readonly Item[] = [];
  #chosen: HTMLElement | null = null;
  #clock: Clock | undefined;
  #letters: readonly Animation[] = [];
  #widths: readonly Animation[] = [];
  #isReversed = false;
  // The row has a room of its own and not that of its names.
  #isStretched = false;
  #gap = 0;
  #height = 0;
  #room = 0;

  constructor(
    row: HTMLElement,
    pointer: SegmentPointer,
    isHydrated: boolean,
    settled: () => void,
  ) {
    this.#row = row;
    this.#pointer = pointer;
    this.#isHydrated = isHydrated;
    this.#settled = settled;
  }

  fit(request: RowRequest, next: (places: RowPlaces) => void): Step {
    return () => {
      const track = this.#row.parentElement;
      if (track === null || this.#row.clientWidth === 0) return undefined;
      if (request.items.length === 0) return undefined;
      if (request.reason === "renamed" || !this.#knows(request.items))
        return this.#measure(track, request, next);
      const isPressed =
        request.reason === "asked" &&
        request.chosen !== this.#chosen &&
        request.chosen === this.#pointer.hovered;
      // What is pressed stays where it is: the one chosen before goes short when the pointer goes on.
      if (isPressed) {
        this.#chosen = request.chosen;
        return () => {
          next(this.#places());
          return undefined;
        };
      }
      if (request.reason === "resized") {
        if (this.#clock && !this.#isStretched) return undefined;
        if (Math.abs(widthOf(this.#row) - this.#room) < 0.01) return undefined;
      }
      return this.#share(track, request, next)();
    };
  }

  stop() {
    this.#end();
  }

  #knows(items: readonly HTMLElement[]): boolean {
    if (this.#row.clientHeight !== this.#height) return false;
    return (
      items.length === this.#items.length &&
      items.every((element, index) => {
        const item = this.#items[index];
        if (item?.element !== element) return false;
        const { room } = item;
        const style = getComputedStyle(element);
        const closer = style.getPropertyValue("--segment-closer");
        const now = roomOf(element, lengthOf(closer));
        return (
          now.gapCount === room.gapCount &&
          Math.abs(now.padding - room.padding) < 0.01 &&
          Math.abs(now.gaps - room.gaps) < 0.1
        );
      })
    );
  }

  #measure(
    track: HTMLElement,
    request: RowRequest,
    next: (places: RowPlaces) => void,
  ): Step {
    const seen = this.#isHydrated ? request.items.map(widthOf) : [];
    return () => {
      this.#end();
      track.toggleAttribute("data-fitted", true);
      this.#row.setAttribute("data-measuring", "");
      for (const item of request.items) item.dataset["form"] ??= "full";
      return () => {
        this.#height = this.#row.clientHeight;
        this.#gap = lengthOf(getComputedStyle(this.#row).columnGap);
        const before = new Map(
          this.#items.map(({ element, isOpen }) => [element, isOpen]),
        );
        this.#items = request.items.map((element) => {
          const item = measured(element);
          return { ...item, isOpen: before.get(element) ?? true };
        });
        return () => {
          this.#row.removeAttribute("data-measuring");
          write(track, { "--segments-least": `${this.#leastLength()}px` });
          if (this.#isHydrated) this.#beginAt(request, seen);
          return this.#share(track, request, next);
        };
      };
    };
  }

  // What the sheet alone has shown until now.
  #beginAt({ items, chosen }: RowRequest, seen: readonly number[]) {
    const names = this.#items.map(({ forms }) => forms);
    const open = wishedOpen(names, {
      ...this.#ask(items, chosen),
      pointed: -1,
    });
    this.#items = this.#items.map((item, index) => {
      const isOpen = open[index] ?? true;
      const shape = shapeOf(item, isOpen, seen[index] ?? 0, 0);
      return { ...item, isOpen, from: shape, to: shape };
    });
  }

  #leastLength(): number {
    const widths = this.#items.map(({ forms }) =>
      leastWidth(forms.short ?? forms.full),
    );
    return sum(widths) + this.#gaps;
  }

  get #gaps(): number {
    return this.#gap * (this.#items.length - 1);
  }

  #ask(items: readonly HTMLElement[], chosen: HTMLElement | null): SegmentAsk {
    const { item, isFinger } = this.#pointer;
    return {
      shorten: shorteningOf(this.#row),
      chosen: chosen === null ? -1 : items.indexOf(chosen),
      pointed: item === undefined ? -1 : items.indexOf(item),
      touch: isFinger || matchMedia("(hover: none)").matches,
    };
  }

  #share(
    track: HTMLElement,
    request: RowRequest,
    next: (places: RowPlaces) => void,
  ): Step {
    return () => {
      const { items, chosen, reason } = request;
      const row = this.#row;
      const names = this.#items.map(({ forms }) => forms);
      const kind = widthsOf(row);
      const ask = this.#ask(items, chosen);
      const seen = this.#seen();
      const now = seen.map(({ width }) => width);
      const isHeld =
        reason === "asked" &&
        isHeldAt(names, ask.pointed) &&
        this.#pointer.hovered !== undefined;
      const desired = wishedLength(
        names,
        wishedOpen(names, ask),
        this.#gap,
        kind,
      );
      const wish = isHeld ? Math.max(desired, sum(now) + this.#gaps) : desired;
      const isNew = chosen !== this.#chosen && this.#chosen !== null;
      this.#chosen = chosen;
      return () => {
        this.#widths.at(-1)?.cancel();
        write(track, { "--segments-wish": `${wish}px` });
        // Its letters open in the weight they have until the ground lies under them.
        if (isNew) chosen?.setAttribute("data-arriving", "");
        return () => {
          const style = getComputedStyle(row);
          const room = lengthOf(style.width);
          const isReversed = style.direction === "rtl";
          const isStretched = ask.shorten === "auto" || room > wish + 1;
          const given = isStretched ? room : Math.min(room, desired);
          const before = this.#items.map(({ isOpen }) => isOpen);
          const wanted = fittingOpen(names, ask, this.#gap, given, before);
          const { places, scrolls } = fitForms(
            names,
            wanted,
            this.#gap,
            given,
            kind,
          );
          const fitted = {
            open: wanted,
            widths: places.map(({ width }) => width),
          };
          const { open, widths } =
            isHeld && !scrolls
              ? heldUnder(ask.pointed, now, names, fitted)
              : fitted;
          const clock = this.#clockFor(request, seen, open, widths);
          const goesOn = clock !== undefined && clock === this.#clock;
          const found = this.#items.map((item, index): Item => {
            const isOpen = open[index] ?? true;
            const to = shapeOf(
              item,
              isOpen,
              widths[index] ?? 0,
              places[index]?.closer ?? 0,
            );
            if (clock === undefined)
              return { ...item, isOpen, to, from: to, passage: undefined };
            // What a new room adds or takes, all items take at once.
            const more = to.width - item.to.width;
            if (goesOn) {
              const width = item.from.width + more;
              return { ...item, isOpen, to, from: { ...item.from, width } };
            }
            const evened =
              reason === "resized" ? (sum(widths) - sum(now)) / now.length : 0;
            const from = seen[index] ?? to;
            return {
              ...item,
              isOpen,
              to,
              from: { ...from, width: from.width + evened },
              passage: this.#passageOf(item, isOpen),
            };
          });
          const weights = items.map(
            (item) => getComputedStyle(item).fontWeight,
          );
          return () => {
            chosen?.removeAttribute("data-arriving");
            if (!goesOn) this.#end();
            this.#items = found;
            this.#room = room;
            this.#isReversed = isReversed;
            this.#isStretched = isStretched;
            row.toggleAttribute("data-overflowing", scrolls);
            row.toggleAttribute("data-reversed", isReversed);
            for (const { element, label, to, isOpen } of found) {
              element.dataset["form"] = isOpen ? "full" : "short";
              write(element, itemValues(to));
              if (label) write(label, labelValues(to));
            }
            if (clock !== undefined) {
              this.#clock = clock;
              if (!goesOn) this.#drawLetters(clock, weights);
              this.#drawWidths(track, clock);
            }
            next(this.#places());
            return undefined;
          };
        };
      };
    };
  }

  #progress(): number {
    if (this.#clock === undefined) return 1;
    const { ms, curve } = this.#clock;
    return curve(Math.min(this.#passed() / ms, 1));
  }

  #passed(): number {
    return Number(this.#widths[0]?.currentTime ?? 0);
  }

  #seen(): readonly Shape[] {
    const share = this.#progress();
    return this.#items.map(({ from, to }) => shapeAt(from, to, share));
  }

  #passageOf(
    { label, passage, isOpen: wasOpen }: Item,
    isOpen: boolean,
  ): Passage | undefined {
    if (passage === undefined && isOpen === wasOpen) return undefined;
    const from =
      passage === undefined
        ? { letters: lettersOf(label, wasOpen), leaving: [] }
        : seenAt(this.#progress(), passage);
    const to = lettersOf(label, isOpen);
    return from.letters.length + to.length > 0
      ? passageTo(from, to, { isName: true })
      : undefined;
  }

  // None where all is there at once. A new room while names are on their way takes everything along and does not begin
  // the way anew, for it changes in every frame.
  #clockFor(
    { reason, glides }: RowRequest,
    seen: readonly Shape[],
    open: readonly boolean[],
    widths: readonly number[],
  ): Clock | undefined {
    const turns = this.#items.some(
      ({ isOpen }, index) => isOpen !== open[index],
    );
    const change = Math.max(
      ...widths.map((width, index) =>
        Math.abs(width - (seen[index]?.width ?? 0)),
      ),
    );
    const isArriving = this.#isHydrated;
    this.#isHydrated = false;
    if (still() || !("animate" in this.#row)) return undefined;
    if (isArriving) return change > 0.5 || turns ? this.#begin(1) : undefined;
    if (!glides || reason === "renamed") return undefined;
    const isSameWay =
      !turns &&
      widths.every(
        (width, index) =>
          Math.abs(width - (this.#items[index]?.to.width ?? 0)) < 0.05,
      );
    if (isSameWay || (reason === "resized" && !turns)) return this.#clock;
    const most = Math.max(
      ...this.#items.map(
        ({ forms: { full, short } }) => full.width - (short ?? full).width,
      ),
      1,
    );
    return this.#begin(Math.min(Math.max(change / most, 0.5), 1));
  }

  #begin(part: number): Clock {
    const page = this.#row.ownerDocument;
    const easing =
      getComputedStyle(page.documentElement)
        .getPropertyValue("--ease-in-out")
        .trim() || "linear";
    return {
      ms: tokenMs("--duration-screen", page) * part,
      easing,
      curve: curveOf(easing),
    };
  }

  // Everything of one way has one beginning, also what is drawn anew on it.
  #start(animations: readonly Animation[], passed = 0) {
    const now = this.#row.ownerDocument.timeline.currentTime;
    if (now !== null)
      for (const animation of animations)
        animation.startTime = Number(now) - passed;
    return animations;
  }

  #drawWidths(track: HTMLElement, clock: Clock) {
    const passed = this.#passed();
    for (const animation of this.#widths) animation.cancel();
    const timing = { duration: clock.ms, easing: clock.easing };
    const lengthIn = (side: "from" | "to") =>
      `${sum(this.#items.map((item) => item[side].width)) + this.#gaps}px`;
    // With `auto` the track always takes the room there is. Held at the length of its names it would not hear that the
    // room grows, and leap at the end.
    const wish = track.style.getPropertyValue("--segments-wish");
    const lengths =
      shorteningOf(this.#row) === "auto"
        ? [wish, wish]
        : [lengthIn("from"), lengthIn("to")];
    const whole = track.animate({ "--segments-wish": lengths }, timing);
    // The first of them tells how far the way is, and the last one holds the room of the row.
    const animations = [
      ...this.#items.flatMap(({ element, label, from, to }) => [
        element.animate([itemValues(from), itemValues(to)], timing),
        ...(label
          ? [label.animate([labelValues(from), labelValues(to)], timing)]
          : []),
      ]),
      whole,
    ];
    this.#widths = this.#start(animations, passed);
    whole.onfinish = () => {
      this.#end();
      this.#settled();
    };
  }

  #drawLetters(clock: Clock, weights: readonly string[]) {
    const timing: KeyframeAnimationOptions = {
      duration: clock.ms,
      easing: clock.easing,
      fill: "both",
    };
    this.#letters = this.#start(
      this.#items.flatMap(({ label, passage }, index) => {
        const stage = partIn(label, "passage");
        if (passage === undefined || !stage) return [];
        label?.setAttribute("data-passing", "");
        const look = { fontWeight: weights[index] ?? "" };
        return [passage.leaving, passage.letters].flatMap((letters) =>
          drawLetters(stage, letters, look, timing, { isDrawn: () => true }),
        );
      }),
    );
  }

  #end() {
    this.#clock = undefined;
    for (const animation of [...this.#widths, ...this.#letters])
      animation.cancel();
    this.#widths = [];
    this.#letters = [];
    this.#items = this.#items.map((item) => {
      if (item.passage === undefined) return item;
      partIn(item.label, "passage")?.replaceChildren();
      item.label?.removeAttribute("data-passing");
      return { ...item, passage: undefined };
    });
  }

  #segments(shapes: readonly Shape[]): readonly FittedSegment[] {
    const total = sum(shapes.map(({ width }) => width)) + this.#gaps;
    let start = 0;
    return shapes.map(({ width, letters }) => {
      const left = this.#isReversed ? total - start - width : start;
      start += width + this.#gap;
      return { start: left, end: left + width, letters };
    });
  }

  #places(): RowPlaces {
    const items = this.#items;
    const clock = this.#clock;
    const passed = this.#passed();
    return {
      items: items.map(({ element }) => element),
      height: this.#height,
      places: this.#segments(items.map(({ to }) => to)),
      way: clock && {
        ms: Math.max(0, clock.ms - passed),
        at: (ms) => {
          const share = clock.curve(Math.min((passed + ms) / clock.ms, 1));
          return this.#segments(
            items.map(({ from, to }) => shapeAt(from, to, share)),
          );
        },
      },
    };
  }
}
