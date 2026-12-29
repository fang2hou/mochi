"use client";

import { useSyncExternalStore } from "react";
import type { TimeZone } from "./time-zone";
import "./use-time-zone.css";

const stays = () => () => undefined;
const inBrowser = () => true;
const onServer = () => false;

export interface ZoneInUse {
  readonly timeZone: TimeZone;
  // For `data-waits` beside the class `ui-local-time`: what stands there is not yet the time of the reader.
  readonly waits: true | undefined;
}

// The zone of a part: the one given, or that of the reader. A server does not know it, so until the page is taken over
// both sides write UTC, unseen.
export function useTimeZone(given?: string): ZoneInUse {
  const isTaken = useSyncExternalStore(stays, inBrowser, onServer);
  const waits = given === undefined && !isTaken;
  return {
    timeZone: given ?? (waits ? "UTC" : undefined),
    waits: waits || undefined,
  };
}
