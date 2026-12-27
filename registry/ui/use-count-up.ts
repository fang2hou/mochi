"use client";

import { type RefObject, useLayoutEffect, useRef } from "react";
import { still } from "./glide";

const shortestMs = 420;
const longestMs = 900;

// Longer for a larger step, up to a limit.
const durationOf = (step: number, from: number) =>
  Math.min(
    longestMs,
    shortestMs + (longestMs - shortestMs) * (step / Math.max(1, from + step)),
  );

// Writes a figure that goes to its new value through those between them. The element holds nothing but the figure, and
// what React writes into it is the value itself.
export function useCountUp(
  figure: RefObject<HTMLElement | null>,
  value: number,
  write: (value: number) => string,
): void {
  const seen = useRef(value);
  const writing = useRef(write);
  writing.current = write;
  useLayoutEffect(() => {
    const element = figure.current;
    const from = seen.current;
    if (element === null || from === value) return undefined;
    if (still()) {
      seen.current = value;
      return undefined;
    }
    const lasts = durationOf(Math.abs(value - from), Math.abs(from));
    const whole = Number.isInteger(from) && Number.isInteger(value);
    const begin = performance.now();
    let frame = 0;
    const next = (now: number) => {
      const share = Math.min(1, Math.max(0, (now - begin) / lasts));
      const at = from + (value - from) * (1 - (1 - share) ** 3);
      seen.current = share === 1 ? value : whole ? Math.round(at) : at;
      element.textContent = writing.current(seen.current);
      if (share < 1) frame = requestAnimationFrame(next);
    };
    next(begin);
    return () => cancelAnimationFrame(frame);
  }, [figure, value]);
}
