"use client";

import {
  type ComponentProps,
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import { classes } from "./part";
import "./rest-unseen";
import "./skeleton.css";

export interface SkeletonProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  /** The width, in pixels or as any CSS length. */
  readonly width?: number | string;
  /** The height of the bar, in pixels. */
  readonly height?: number;
  /** The height of the line it stands for, so that it takes as much room as the text that replaces it. */
  readonly line?: number | string;
  /** The corners of what it stands for: `text`, a `tag`, a `button`, or `full` for a circle. */
  readonly radius?: "text" | "tag" | "button" | "full";
}

// How far the slanted light is ahead to the left, for each pixel further down.
const slant = 0.1763;
const unplaced = new Set<HTMLElement>();

// All bars that have come together are measured before the first is written to, so the page is laid out once for them.
function placeAll() {
  const places = [...unplaced].map(
    (bar) => [bar, bar.getBoundingClientRect()] as const,
  );
  unplaced.clear();
  for (const [bar, { left, top, height }] of places)
    bar.style.setProperty(
      "--skeleton-from",
      `${Math.round(left + (top + height / 2) * slant)}px`,
    );
}

export function Skeleton({
  width = "100%",
  height = 10,
  line,
  radius = "text",
  className,
  style,
  ...rest
}: SkeletonProps) {
  const bar = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    if (bar.current === null) return;
    if (unplaced.size === 0) queueMicrotask(placeAll);
    unplaced.add(bar.current);
  }, []);
  // The bar is drawn inside the line: margins around it would collapse between two lines and pull them together.
  const size = {
    width: typeof width === "number" ? `${width}px` : width,
    height: typeof line === "string" ? line : `${line ?? height}px`,
    "--skeleton-bar": `${height}px`,
  } as CSSProperties;
  return (
    <span
      aria-hidden
      {...rest}
      className={classes("ui-skeleton", `ui-skeleton--${radius}`, className)}
      style={{ ...size, ...style }}
    >
      <span ref={bar} className="ui-skeleton__bar" />
    </span>
  );
}

const settleMs = 400;
let settling = 0;

// While a skeleton is up, and briefly after, an editor replacing it crossfades from the skeleton instead of appearing
// blank.
export function useSettling() {
  useEffect(() => {
    const root = document.documentElement;
    settling += 1;
    root.dataset["settling"] = "";
    return () => {
      window.setTimeout(() => {
        settling -= 1;
        if (settling === 0) delete root.dataset["settling"];
      }, settleMs);
    };
  }, []);
}

export const replacesSkeleton = () =>
  document.documentElement.dataset["settling"] !== undefined;
