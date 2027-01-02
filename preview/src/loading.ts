import type { LazyModule } from "../../registry/ui/lazy-module";

export const nothingToLoad: LazyModule<null> = {
  preload: () => Promise.resolve(),
  loaded: () => null,
};

// The pointer or the finger touches it, or the keyboard gets to it, a moment before it is pressed.
export const loadsAhead = (...codes: readonly LazyModule<unknown>[]) => {
  const preload = () => {
    for (const code of codes) void code.preload();
  };
  return { onPointerEnter: preload, onFocus: preload };
};

const settledMs = 2000;

export function loadWhenIdle(
  codes: readonly LazyModule<unknown>[],
): () => void {
  const timer = window.setTimeout(() => {
    for (const code of codes) void code.preload();
  }, settledMs);
  return () => window.clearTimeout(timer);
}

// Safari hands a slide over to its compositor some frames after it began; work that starts sooner holds it up.
const framesFirst = 4;
const unseenMs = 250;

// What was pressed is painted and on its way before the work it sets off begins. A page that is not seen paints
// nothing and does not wait for it.
export function afterPaint(work: () => void, frames = framesFirst) {
  let begun = false;
  const begin = () => {
    if (begun) return;
    begun = true;
    work();
  };
  let left = frames;
  const count = () => {
    left -= 1;
    if (left > 0) requestAnimationFrame(count);
    else window.setTimeout(begin);
  };
  requestAnimationFrame(count);
  window.setTimeout(begin, unseenMs);
}
