"use client";

import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import {
  arrivalMs,
  type Course,
  courseFrames,
  coverOf,
  plainUntilArrival,
  type Stretch,
} from "./ground-arrival";
import { thumbFeel } from "./plate-motion";
import { pressScale } from "./press";
import {
  type FittedSegment,
  isSegment,
  segmentRow,
  segmentRowClass,
  showSegment,
} from "./segment-layout";
import {
  isShortening,
  type RowPlaces,
  type RowReason,
  type RowWay,
  SegmentMovement,
} from "./segment-movement";
import { SegmentPointer } from "./segment-pointer";
import { GroundRide, SlidingGround } from "./sliding-ground";
import { type Step, together, watchSize } from "./together";
import "./selection-indicator.css";

// Tracks that stand for each other on different screens share one, so the background glides from screen to screen.
const shared = new Map<string, GroundRide>();

function sharedRide(name: string): GroundRide {
  const ride = shared.get(name) ?? new GroundRide(thumbFeel);
  shared.set(name, ride);
  return ride;
}

// How a tab, a radio and an item of our own say that they are the selected one.
const selectedBy = ["data-selected", "data-active", "data-checked"];
const selectedItem = `:scope > :is(${selectedBy.map((name) => `[${name}]`).join()})`;

interface Place {
  readonly stretch: Stretch;
  readonly letters: Stretch;
  readonly top: number;
  readonly height: number;
}

const near = (a: Stretch, b: Stretch) =>
  Math.abs(a.start - b.start) < 0.01 && Math.abs(a.end - b.end) < 0.01;

const lengthOf = (value: string) => Number.parseFloat(value) || 0;

// In fractions of a pixel, which `offsetLeft` has not. A pressed item is smaller, but its middle stays.
function measure(track: HTMLElement, items: readonly HTMLElement[]) {
  const box = (element: HTMLElement) =>
    Element.prototype.getBoundingClientRect.call(element);
  const style = getComputedStyle(track);
  const around = box(track);
  const scale = around.width / lengthOf(style.width) || 1;
  const left =
    around.left + (lengthOf(style.borderLeftWidth) - track.scrollLeft) * scale;
  const top = around.top + lengthOf(style.borderTopWidth) * scale;
  const places = new Map<HTMLElement, Place>();
  for (const item of items) {
    const size = getComputedStyle(item);
    const width = lengthOf(size.width);
    const height = lengthOf(size.height);
    const seen = box(item);
    if (seen.width === 0) continue;
    const content = item.ownerDocument.createRange();
    content.selectNodeContents(item);
    const letters = content.getBoundingClientRect();
    const start = (seen.left + seen.width / 2 - left) / scale - width / 2;
    places.set(item, {
      stretch: { start, end: start + width },
      letters: {
        start: (letters.left - left) / scale,
        end: (letters.right - left) / scale,
      },
      top: (seen.top + seen.height / 2 - top) / scale - height / 2,
      height,
    });
  }
  return places;
}

const lettersIn = ({ start, end, letters }: FittedSegment): Stretch => {
  const middle = (start + end) / 2;
  return { start: middle - letters / 2, end: middle + letters / 2 };
};

function fittedPlace({ top, height }: Place, fitted: FittedSegment): Place {
  const { start, end } = fitted;
  return { stretch: { start, end }, letters: lettersIn(fitted), top, height };
}

const placesIn = ({ items, places, height }: RowPlaces) =>
  new Map(
    items.flatMap((item, index): readonly [HTMLElement, Place][] => {
      const place = places[index];
      if (place === undefined) return [];
      const { start, end } = place;
      const letters = lettersIn(place);
      return [[item, { stretch: { start, end }, letters, top: 0, height }]];
    }),
  );

const labelPart = ":is(.ui-segmented__name, .ui-segmented__short)";

// The letters that stand in for a name on its way are not its text.
const isOfPassage = ({ target }: MutationRecord) =>
  target instanceof Element && target.matches(".ui-segmented__passage");

function slideThumb(
  track: HTMLElement,
  thumb: HTMLElement,
  ride: GroundRide,
  isHydrated: boolean,
) {
  const ground = new SlidingGround(thumb, ride);
  const row = segmentRow(track);
  let places: ReadonlyMap<HTMLElement, Place> = new Map();
  let chosen: HTMLElement | null = null;
  let target: Stretch | undefined;
  let viewWidth = window.innerWidth;
  // The way of the items themselves, where names go short and open.
  let way: RowWay | undefined;
  // When the ground lies under the chosen item, which is bold from then on.
  let arrival = 0;

  // Each item takes the ink of the ground as far as the ground lies under its letters.
  const inkAlong = (course: Course) => {
    const frames = courseFrames(course);
    const step = course.ms / (frames.length - 1);
    const rows = way && frames.map((_, frame) => way?.at(frame * step));
    return [...places].flatMap(([item, { letters }], index) => {
      const covers = frames.map((at, frame) => {
        const place = rows?.[frame]?.[index];
        return coverOf(at, place ? lettersIn(place) : letters);
      });
      const [first] = covers;
      if (covers.every((cover) => cover === first)) return [];
      return item.animate(
        covers.map((cover) => ({
          "--ground-cover": `${(cover * 100).toFixed(1)}%`,
        })),
        { duration: course.ms },
      );
    });
  };

  // Written together with the slide and not by the sheet: Safari paints a frame in the ink of the new rest when the
  // selected state alone changes it.
  const inkAtRest = () => {
    for (const item of places.keys())
      item.style.setProperty("--ground-cover", item === chosen ? "100%" : "0%");
  };

  const place = (glides: boolean, isNew = false) => {
    const at = chosen === null ? undefined : places.get(chosen);
    thumb.hidden = at === undefined;
    if (chosen === null || at === undefined) {
      ride.stop();
      inkAtRest();
      return;
    }
    const item = chosen;
    const { stretch, top, height } = at;
    const { style } = thumb;
    style.top = `${top}px`;
    style.height = `${height}px`;
    const scale = pressScale(stretch.end - stretch.start, height);
    style.setProperty("--press-scale", scale.toFixed(4));
    target = stretch;
    const now = performance.now();
    const isArriving = isNew || now < arrival;
    const index = [...places.keys()].indexOf(item);
    arrival = 0;
    const { ms = 0, at: rowAt } = way ?? {};
    const along = rowAt && {
      ms,
      at: (passed: number) => rowAt(passed)[index] ?? stretch,
    };
    ground.place(
      stretch,
      glides,
      (course, own) => {
        if (!isArriving) return inkAlong(course);
        const left = arrivalMs(own, stretch);
        arrival = now + left;
        return [
          ...inkAlong(course),
          ...plainUntilArrival(
            item,
            [...places.keys()].find((other) => other !== item),
            left,
          ),
        ];
      },
      along,
    );
    inkAtRest();
  };

  const itemsNow = () =>
    [...track.children].filter(
      (child): child is HTMLElement =>
        child instanceof HTMLElement && child !== thumb && isSegment(child),
    );

  const shortens = isShortening(track);
  const pointer = shortens
    ? new SegmentPointer(track, () => answer("asked"))
    : undefined;
  const movement =
    pointer &&
    new SegmentMovement(track, pointer, isHydrated, () => answer("resized"));

  const movedStep = (reason: RowReason, isNew = false): Step | undefined => {
    const glides = viewWidth === window.innerWidth;
    viewWidth = window.innerWidth;
    const request = { items: itemsNow(), chosen, reason, glides };
    return movement?.fit(request, (row) => {
      places = placesIn(row);
      way = row.way;
      place(glides && (isNew || ride.moving || way !== undefined), isNew);
      keepInView(isNew);
    });
  };

  const answer = (reason: RowReason) => {
    const step = movedStep(reason);
    if (step) together([step]);
  };

  // Gives the items their room, finds where they are, and writes what `done` has to write.
  const measureItems = (isRenamed: boolean, done: () => void): Step => {
    const items = itemsNow();
    return row.fit(items, isRenamed, (fitted) => {
      const known = items.flatMap((item, index) => {
        const [before, now] = [places.get(item), fitted?.[index]];
        return before && now ? [[item, fittedPlace(before, now)] as const] : [];
      });
      if (known.length === items.length && known.length > 0) {
        places = new Map(known);
        done();
        return undefined;
      }
      const measured = measure(track, items);
      // Nothing to measure while the screen lies under another page.
      if (measured.size > 0) places = measured;
      return () => {
        done();
        return undefined;
      };
    });
  };

  const keepInView = (glides: boolean) => {
    const at = chosen === null ? undefined : places.get(chosen);
    if (at) showSegment(track, at.stretch, glides);
  };

  // In a window of another width the thumb stands in its new place at once.
  const layOutStep = (isRenamed: boolean): Step => {
    const moved = movedStep(isRenamed ? "renamed" : "resized");
    if (moved) return moved;
    const turned = viewWidth !== window.innerWidth;
    viewWidth = window.innerWidth;
    return measureItems(isRenamed, () => {
      const at = chosen === null ? undefined : places.get(chosen);
      if (!at || !target || !near(target, at.stretch))
        place(ride.moving && !turned);
      keepInView(false);
    });
  };
  const layOut = () => together([layOutStep(true)]);

  const choose = () => {
    const next = track.querySelector<HTMLElement>(selectedItem);
    if (next === chosen) return;
    const appears = thumb.hidden;
    chosen = next;
    const moved = movedStep("asked", !appears);
    if (moved) {
      together([moved]);
      return;
    }
    together([
      measureItems(true, () => {
        place(!appears, !appears);
        keepInView(!appears);
      }),
    ]);
  };

  const press = () =>
    thumb.toggleAttribute(
      "data-pressed",
      !ride.moving && chosen !== null && chosen.hasAttribute("data-held"),
    );

  const resize = watchSize(() => layOutStep(false)());
  // The items of a fitted row have the width it gave them, so a new name shows in its text, before the next paint.
  const names = new MutationObserver((records) => {
    if (!records.every(isOfPassage)) layOut();
  });
  // A font that arrives shows in the size of a label alone. In the next frame, for they are larger than what has just
  // called.
  let frame = 0;
  const sizes = new WeakMap<Element, number>();
  const labels = new ResizeObserver((entries) => {
    const changed = entries.filter(({ target, contentRect: { width } }) => {
      const before = sizes.get(target);
      sizes.set(target, width);
      return before !== width && before !== undefined;
    });
    if (shortens && changed.length === 0) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(layOut);
  });
  const changes = new MutationObserver((records) => {
    const items = itemsNow();
    const isSame =
      items.length === watched.length &&
      items.every((item, index) => item === watched[index]);
    if (!isSame) {
      watch();
      layOut();
    } else if (
      records.some(({ attributeName }) => attributeName === "data-widths")
    )
      layOut();
    choose();
    press();
  });
  const fitted = track.classList.contains(segmentRowClass);
  let watched: readonly HTMLElement[] = [];
  // Both are called before the next paint, so the background never lags a frame behind the label.
  const watch = () => {
    watched = itemsNow();
    resize.disconnect();
    names.disconnect();
    labels.disconnect();
    changes.disconnect();
    resize.observe(track);
    changes.observe(track, {
      childList: true,
      attributeFilter: ["data-widths"],
    });
    for (const child of watched) {
      // A width that the row gave itself is no reason to measure it again.
      if (fitted)
        names.observe(child, {
          characterData: true,
          childList: true,
          subtree: true,
        });
      else resize.observe(child);
      for (const label of child.children)
        if (!label.matches(".ui-segmented__names")) labels.observe(label);
      for (const name of child.querySelectorAll(labelPart))
        labels.observe(name);
      changes.observe(child, { attributeFilter: [...selectedBy, "data-held"] });
    }
  };

  watch();
  choose();
  thumb.setAttribute("data-laid", "");
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    names.disconnect();
    labels.disconnect();
    changes.disconnect();
    pointer?.stop();
    movement?.stop();
  };
}

const neverChanges = () => () => undefined;

export interface SelectionIndicatorProps {
  /**
   * A shared identifier across tracks, such as across views, allowing the active background to animate between them.
   */
  readonly group?: string;
}

// The background of the selected item in a row of tabs or segments. Put it first in the track, which is positioned; it
// finds the selected item by itself.
export function SelectionIndicator({ group }: SelectionIndicatorProps) {
  const thumb = useRef<HTMLSpanElement>(null);
  const isHydrated = useSyncExternalStore(
    neverChanges,
    () => false,
    () => true,
  );
  // Asked while the page of a server comes to life: what it shows then is where the row begins.
  const wasServed = useRef(isHydrated);
  useLayoutEffect(() => {
    const track = thumb.current?.parentElement;
    if (!track || thumb.current === null) return undefined;
    return slideThumb(
      track,
      thumb.current,
      group === undefined ? new GroundRide(thumbFeel) : sharedRide(group),
      wasServed.current,
    );
  }, [group]);
  return <span ref={thumb} className="ui-selection-indicator" aria-hidden />;
}
