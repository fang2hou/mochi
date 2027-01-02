"use client";

import { type RefObject, useEffect } from "react";

// What moves the strip is loaded only where the option is on.
export function useSidewaysWheel(
  view: RefObject<HTMLElement | null>,
  isOn: boolean,
): void {
  useEffect(() => {
    const strip = view.current;
    if (!isOn || strip === null) return undefined;
    let isOver = false;
    let letGo: (() => void) | undefined;
    import("./sideways-wheel")
      .then(({ turnWheel }) => {
        if (!isOver) letGo = turnWheel(strip);
        return undefined;
      })
      .catch((error: unknown) => console.error(error));
    return () => {
      isOver = true;
      letGo?.();
    };
  }, [view, isOn]);
}
