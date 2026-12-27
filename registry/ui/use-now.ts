"use client";

import { useEffect, useState } from "react";
import { whilePageSeen } from "./seen";

export function useNow(intervalMs: number): number {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const look = () => setNow(Date.now());
    return whilePageSeen(() => {
      setNow((before) =>
        Date.now() - before < intervalMs ? before : Date.now(),
      );
      const timer = window.setInterval(look, intervalMs);
      return () => window.clearInterval(timer);
    });
  }, [intervalMs]);
  return now;
}
