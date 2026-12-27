import { still } from "./glide";
import { whileSeen } from "./seen";

const key = "ui-resizable-frame-nudged";
const restMs = 600;
let isDone = false;

function isNudged(): boolean {
  try {
    return isDone || sessionStorage.getItem(key) !== null;
  } catch {
    return isDone;
  }
}

function setNudged() {
  isDone = true;
  try {
    sessionStorage.setItem(key, "");
  } catch {
    // Without a storage it is remembered as long as the page is open.
  }
}

const ways = { width: "4px 0", height: "0 4px", both: "3px 3px" } as const;

// The first handle that stays in view for a moment moves outwards a little and back, once in a visit.
export function nudgeOnce(
  handle: HTMLElement,
  axis: keyof typeof ways,
): (() => void) | undefined {
  if (isNudged() || still()) return undefined;
  const unwatch = whileSeen(handle, () => {
    const timer = window.setTimeout(() => {
      unwatch();
      if (isNudged() || document.hidden) return;
      if (handle.matches("[data-drawn], :hover")) return;
      setNudged();
      const isTurned = getComputedStyle(handle).direction === "rtl";
      const way = isTurned ? `-${ways[axis]}`.replace("-0", "0") : ways[axis];
      handle.animate(
        { translate: ["0 0", way, "0 0", way, "0 0"] },
        { duration: 1100, easing: "ease-in-out" },
      );
    }, restMs);
    return () => window.clearTimeout(timer);
  });
  return unwatch;
}
