import { type RefObject, useLayoutEffect } from "react";

const least = 400;
// More than any frame has: what grows with it takes its room here.
const tall = 4000;
const settleMs = 200;

const scrolls = (element: Element) =>
  element.scrollHeight > element.clientHeight + 1 &&
  /auto|scroll/.test(getComputedStyle(element).overflowY) &&
  !(element instanceof HTMLTextAreaElement);

// Panels one above the other share a new height only a frame later, so what scrolls in one grows with all of them.
const growing = (element: Element) =>
  element.closest('.ui-resizable[data-panels="vertical"]') ?? element;

// How high a screen that fills its window has to be for nothing to be scrolled in it. Lists that keep their own height
// do not count.
function fittingHeight(screen: HTMLElement): number {
  const { height } = screen.style;
  screen.style.setProperty("height", `${least}px`);
  const cut = [screen, ...screen.querySelectorAll("*")]
    .filter(scrolls)
    .map((element) => ({
      box: growing(element),
      room: growing(element).clientHeight,
      hidden: element.scrollHeight - element.clientHeight,
    }));
  screen.style.setProperty("height", `${tall}px`);
  const needed = cut
    .filter(({ box, room }) => box.clientHeight > room + 1)
    .map(({ hidden }) => hidden);
  screen.style.setProperty("height", height);
  return least + Math.max(0, ...needed);
}

// The frame is as high as its screen needs, and becomes higher when something opens in it, never lower.
export function useFittingHeight(
  stage: RefObject<HTMLElement | null>,
  isLive: boolean,
) {
  useLayoutEffect(() => {
    const own = stage.current;
    const screen = own?.querySelector<HTMLElement>(".pv-live");
    if (!isLive || !own || !screen) return undefined;
    let shown = 0;
    let width = 0;
    const show = (height: number) => {
      shown = height;
      own.style.setProperty("--fitting-height", `${height}px`);
    };
    const size = new ResizeObserver(() => {
      if (own.clientWidth === width) return;
      width = own.clientWidth;
      show(fittingHeight(screen));
    });
    size.observe(own);
    let timer: number | undefined;
    const changes = new MutationObserver(() => {
      if (timer !== undefined || screen.clientHeight < shown - 1) return;
      timer = window.setTimeout(() => {
        timer = undefined;
        const next = fittingHeight(screen);
        if (next <= shown) return;
        own.toggleAttribute("data-grows", true);
        show(next);
      }, settleMs);
    });
    changes.observe(screen, { childList: true, subtree: true });
    return () => {
      window.clearTimeout(timer);
      size.disconnect();
      changes.disconnect();
      own.removeAttribute("data-grows");
      own.style.removeProperty("--fitting-height");
    };
  }, [stage, isLive]);
}
