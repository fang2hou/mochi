"use client";

import {
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

// The place of a chart that is read by pointer, finger or key: `at`, and the props of the element that is read, which a
// screen reader hears as a slider over the places.
export function useReading(count: number, placeAt: (share: number) => number) {
  const [active, setActive] = useState<number>();
  const at = active === undefined ? undefined : Math.min(active, count - 1);
  const go = (index: number) =>
    setActive(Math.min(Math.max(index, 0), count - 1));
  const pointAt = ({ clientX, currentTarget }: PointerEvent) => {
    const box = currentTarget.getBoundingClientRect();
    go(placeAt((clientX - box.left) / box.width));
  };
  const keys: Readonly<Record<string, number>> = {
    ArrowLeft: (at ?? count) - 1,
    ArrowDown: (at ?? count) - 1,
    ArrowRight: (at ?? -1) + 1,
    ArrowUp: (at ?? -1) + 1,
    Home: 0,
    End: count - 1,
  };
  const reading = (spoken: (index: number) => string) => ({
    role: "slider",
    tabIndex: 0,
    "aria-orientation": "horizontal" as const,
    "aria-valuemin": 1,
    "aria-valuemax": count,
    "aria-valuenow": (at ?? count - 1) + 1,
    "aria-valuetext": spoken(at ?? count - 1),
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key === "Escape" && at !== undefined) {
        event.stopPropagation();
        setActive(undefined);
        return;
      }
      const next = keys[event.key];
      if (next === undefined || event.altKey || event.metaKey || event.ctrlKey)
        return;
      event.preventDefault();
      go(next);
    },
    onPointerDown: pointAt,
    onPointerMove: pointAt,
    onPointerLeave: ({ pointerType }: PointerEvent) => {
      if (pointerType === "mouse") setActive(undefined);
    },
    onFocus: ({ currentTarget }: FocusEvent) => {
      if (currentTarget.matches(":focus-visible"))
        setActive((now) => now ?? count - 1);
    },
    onBlur: () => setActive(undefined),
  });
  return { at, reading };
}

// Remembers the last place, so what fades out does so where it stood, and what comes anew does not slide in.
export function useLastPlace(at: number | undefined, count: number) {
  const [last, setLast] = useState(at ?? 0);
  if (at !== undefined && at !== last) setLast(at);
  const rail = useRef<HTMLDivElement>(null);
  const wasShown = useRef(false);
  const isShown = at !== undefined;
  useLayoutEffect(() => {
    const own = rail.current;
    if (isShown && !wasShown.current && own !== null) {
      own.toggleAttribute("data-fresh", true);
      own.getBoundingClientRect();
      own.removeAttribute("data-fresh");
    }
    wasShown.current = isShown;
  }, [isShown]);
  return [Math.min(last, count - 1), rail] as const;
}
