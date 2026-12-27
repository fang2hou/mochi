"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { still } from "./glide";
import { allShown, cutAt, letOut, type Outflow, received } from "./steady-text";

// Letters are read by the line, so every second frame is often enough.
const everyMs = 30;

// The text of an answer as far as it is to be shown: what a model sends in lumps comes evenly, at most 300 ms late. Once
// `writing` is over, and under reduced motion, all of it is there at once.
export function useSteadyText(text: string, writing: boolean): string {
  const [shown, setShown] = useState(writing ? 0 : text.length);
  const flow = useRef<Outflow>(allShown(shown));
  const known = useRef("");
  const evens = writing && shown < text.length;
  useLayoutEffect(() => {
    if (!text.startsWith(known.current)) flow.current = allShown(0);
    if (!writing || still()) {
      flow.current = allShown(text.length);
      setShown(text.length);
    } else if (text !== known.current)
      flow.current = received(flow.current, text.length, performance.now());
    known.current = text;
  }, [text, writing]);
  useEffect(() => {
    if (!evens) return undefined;
    let last = performance.now();
    let frame = requestAnimationFrame(function next(now) {
      frame = requestAnimationFrame(next);
      const passed = now - last;
      if (passed < everyMs) return;
      last = now;
      flow.current = letOut(flow.current, passed, now);
      setShown(flow.current.shown);
    });
    return () => cancelAnimationFrame(frame);
  }, [evens]);
  return writing ? cutAt(text, shown) : text;
}
