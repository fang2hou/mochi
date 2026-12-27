import type { PointerEvent } from "react";
import "./pointer-drag.css";

// A hand that has moved less may be about to click twice, which is asked of the handle itself.
const movedPx = 3;

export interface PointerDrag {
  readonly cursor: string;
  // How far the pointer is from where it took the handle.
  readonly draw: (x: number, y: number) => void;
  readonly drop: () => void;
}

// Lies over the whole window while a handle is held: no text is marked, nothing below answers the pointer, a frame of
// another page does not swallow it, and the cursor stays.
function layVeil(page: Document, cursor: string): HTMLElement {
  const veil = page.createElement("div");
  veil.className = "ui-drag-veil";
  veil.style.cursor = cursor;
  page.body.append(veil);
  return veil;
}

// Follows the pointer that has taken a handle until it lets go. The handle says `data-drawn` meanwhile.
export function followPointer(
  event: PointerEvent<HTMLElement>,
  { cursor, draw, drop }: PointerDrag,
): void {
  const handle: HTMLElement = event.currentTarget;
  const { pointerId, clientX, clientY } = event;
  const listening = new AbortController();
  const options = { signal: listening.signal };
  let veil: HTMLElement | undefined;
  let x = 0;
  let y = 0;
  let frame = 0;
  // Once in a frame: a pointer says more often where it is, and Safari lays the page out each time to find what is
  // below it.
  const follow = () => {
    frame = 0;
    draw(x, y);
  };
  handle.setPointerCapture(pointerId);
  handle.setAttribute("data-drawn", "");
  handle.addEventListener(
    "pointermove",
    (moved) => {
      if (moved.pointerId !== pointerId) return;
      x = moved.clientX - clientX;
      y = moved.clientY - clientY;
      if (Math.hypot(x, y) > movedPx)
        veil ??= layVeil(handle.ownerDocument, cursor);
      if (frame === 0) frame = requestAnimationFrame(follow);
    },
    options,
  );
  const end = (ended: globalThis.PointerEvent) => {
    if (ended.pointerId !== pointerId) return;
    listening.abort();
    if (frame !== 0) {
      cancelAnimationFrame(frame);
      follow();
    }
    veil?.remove();
    handle.removeAttribute("data-drawn");
    drop();
  };
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"])
    handle.addEventListener(type, end as EventListener, options);
}
