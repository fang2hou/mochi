import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export interface MomentPlayer {
  readonly position: () => number;
  readonly playing: boolean;
  // To the end of the moment, or on and on without one.
  readonly play: (from?: number, to?: number) => void;
  readonly pause: () => void;
  readonly seek: (at: number) => void;
}

// A clock in the place of the sound: it runs as fast as a recording does.
export function useMomentPlayer(durationMs: number): MomentPlayer {
  const [run, setRun] = useState({ from: 0, to: 0, began: 0, playing: false });
  const position = useCallback(
    () =>
      run.playing
        ? Math.min(run.to, run.from + performance.now() - run.began)
        : run.from,
    [run],
  );
  const now = useRef(position);
  useEffect(() => {
    now.current = position;
    if (!run.playing) return undefined;
    const timer = window.setTimeout(
      () => setRun((last) => ({ ...last, from: last.to, playing: false })),
      run.to - now.current(),
    );
    return () => window.clearTimeout(timer);
  }, [run, position]);
  return useMemo(
    () => ({
      position,
      playing: run.playing,
      play: (from = now.current(), to = durationMs) =>
        setRun({ from, to, began: performance.now(), playing: true }),
      pause: () =>
        setRun((last) => ({ ...last, from: now.current(), playing: false })),
      seek: (at) =>
        setRun((last) => ({
          ...last,
          from: at,
          to: Math.max(last.to, durationMs),
          began: performance.now(),
        })),
    }),
    [position, run.playing, durationMs],
  );
}
