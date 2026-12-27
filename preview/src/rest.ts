import {
  type RefObject,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { whileSeen } from "../../registry/ui/seen";

const restMs = 30_000;
const touches = [
  "pointermove",
  "pointerdown",
  "wheel",
  "keydown",
  "scroll",
] as const;

let touchedAt = 0;
let restsSince: number | undefined;
const listeners = new Set<() => void>();

function tell() {
  for (const listener of listeners) listener();
}

function look() {
  const left = touchedAt + restMs - Date.now();
  if (left > 0) {
    window.setTimeout(look, left);
    return;
  }
  restsSince = Date.now();
  tell();
}

function touch() {
  touchedAt = Date.now();
  if (restsSince === undefined) return;
  restsSince = undefined;
  window.setTimeout(look, restMs);
  tell();
}

function begin() {
  if (touchedAt > 0) return;
  touchedAt = Date.now();
  window.setTimeout(look, restMs);
  for (const type of touches)
    addEventListener(type, touch, { capture: true, passive: true });
}

// What lives by moving stops for a page that nobody has touched for a while, and goes on with the first touch.
export function onRest(listener: () => void): () => void {
  begin();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const isAtRest = () => restsSince !== undefined;

export const usePageRests = () => useSyncExternalStore(onRest, isAtRest);

// Since when a scene stands still, for one that a clock or a script moves: out of view, or because the page rests.
export function useRestsSince(
  scene: RefObject<HTMLElement | null>,
): number | undefined {
  const pageRestsSince = useSyncExternalStore(onRest, () => restsSince);
  const [unseenSince, setUnseenSince] = useState<number | undefined>(Date.now);
  useEffect(() => {
    if (scene.current === null) return undefined;
    return whileSeen(scene.current, () => {
      setUnseenSince(undefined);
      return () => setUnseenSince(Date.now());
    });
  }, [scene]);
  return unseenSince ?? pageRestsSince;
}
