"use client";

import { type ComponentProps, useEffect, useLayoutEffect, useRef } from "react";
import { still } from "./glide";
import { classes } from "./part";
import { whileSeen } from "./seen";
import {
  easedLevel,
  everyFrame,
  type FrameLoop,
  levelNow,
  type Loudness,
} from "./voice-motion";
import { useJoinedRef } from "./use-joined-ref";
import "./audio-visualizer.css";

export type { Loudness } from "./voice-motion";

const half = 24;
const step = 6;
const height = 24;
// The voice starts in the middle and is this much later at each line further out.
const delayMs = 14;
const least = 0.02;
const slowMs = 200;
const slowSteps = 6;

// Fixed for each line, so that it looks like a voice and not like a bow.
const shares = Array.from({ length: half * 2 + 1 }, (_, index) => {
  const away = Math.abs(index - half);
  const own = 0.68 + 0.32 * Math.sin(index * 2.4) * Math.cos(index * 0.9);
  return own * (1 - 0.72 * (away / half) ** 1.4);
});

export interface AudioVisualizerProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  /** Voice volume from 0 to 1, or a getter polled on each animation frame without triggering React renders. */
  readonly level: Loudness;
}

// A voice as a row of lines that spreads from the middle; points while nobody speaks. A plain bar under reduced motion.
export function AudioVisualizer({
  level,
  className,
  ref,
  ...rest
}: AudioVisualizerProps) {
  const root = useRef<HTMLSpanElement>(null);
  const asked = useRef(level);
  const loop = useRef<FrameLoop>(undefined);
  useLayoutEffect(() => {
    asked.current = level;
    loop.current?.wake();
  }, [level]);
  useEffect(() => {
    const element = root.current;
    if (element === null) return undefined;
    const lines = element.querySelectorAll<SVGLineElement>("line");
    const bar = element.querySelector<HTMLElement>(
      ".ui-audio-visualizer__fill",
    );
    const fill = (now: number) => {
      const shown = Math.round(now * slowSteps) / slowSteps;
      if (bar) bar.style.translate = `${(shown - 1) * 100}% 0`;
    };
    if (still()) {
      const show = () => fill(levelNow(asked.current));
      show();
      return whileSeen(element, () => {
        const timer = window.setInterval(show, slowMs);
        return () => window.clearInterval(timer);
      });
    }
    const heard: { at: number; level: number }[] = [];
    const shown: number[] = [];
    let clock = 0;
    let now = 0;
    loop.current = everyFrame(element, (passed) => {
      clock += passed;
      const loud = levelNow(asked.current);
      now = easedLevel(now, loud, passed);
      if (Math.abs(now - loud) < 0.0001) now = loud;
      heard.unshift({ at: clock, level: now });
      while ((heard.at(-1)?.at ?? clock) < clock - delayMs * (half + 4))
        heard.pop();
      const isEven = heard.every((each) => each.level === now);
      let entry = 0;
      for (let away = 0; away <= half; away++) {
        const then = clock - away * delayMs;
        while (entry < heard.length - 1 && (heard[entry]?.at ?? 0) > then)
          entry++;
        const value = Math.sqrt(heard[entry]?.level ?? 0);
        for (const index of new Set([half - away, half + away])) {
          const size = Math.max(least, value * (shares[index] ?? 0));
          if (Math.abs(size - (shown[index] ?? 0)) < 0.004) continue;
          shown[index] = size;
          const line = lines[index];
          if (line) line.style.transform = `scaleY(${size.toFixed(3)})`;
        }
      }
      return isEven && typeof asked.current !== "function" ? Infinity : 0;
    });
    return loop.current.stop;
  }, []);
  return (
    <span
      aria-hidden
      {...rest}
      ref={useJoinedRef(root, ref)}
      className={classes("ui-audio-visualizer", className)}
    >
      <svg
        className="ui-audio-visualizer__lines"
        width={(half * 2 + 1) * step}
        height={height}
      >
        {shares.map((_, index) => (
          <line
            key={index}
            x1={(index + 0.5) * step}
            x2={(index + 0.5) * step}
            y1={2}
            y2={height - 2}
            style={{ transform: `scaleY(${least})` }}
          />
        ))}
      </svg>
      <span className="ui-audio-visualizer__bar">
        <span className="ui-audio-visualizer__fill" />
      </span>
    </span>
  );
}
