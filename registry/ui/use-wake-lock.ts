"use client";

import { useEffect } from "react";
import { whilePageSeen } from "./seen";

// Keeps the screen from going dark, for as long as the page is seen. A browser that cannot, or a battery that is low,
// leaves everything as it is.
export function useWakeLock(isWanted: boolean): void {
  useEffect(() => {
    if (!isWanted) return undefined;
    return whilePageSeen(() => {
      let isOver = false;
      let lock: WakeLockSentinel | undefined;
      const release = () => void lock?.release().catch(() => undefined);
      navigator.wakeLock?.request("screen").then(
        (held) => {
          lock = held;
          if (isOver) release();
        },
        () => undefined,
      );
      return () => {
        isOver = true;
        release();
      };
    });
  }, [isWanted]);
}
