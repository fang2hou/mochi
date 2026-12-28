"use client";

import { useSyncExternalStore } from "react";

// Whether the window is narrower than so many pixels. HTML from a server is that of a wide one.
export function useNarrow(breakpoint: number): boolean {
  const query = `(width < ${breakpoint}px)`;
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
