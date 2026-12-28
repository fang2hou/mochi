"use client";

import { type RefCallback, useCallback } from "react";

const nearEnd = 24;

// For the viewport of a `ScrollArea` whose content grows at its end: it stays at the end until the user scrolls up,
// and follows again once they are back.
export function useFollowEnd(): RefCallback<HTMLElement> {
  return useCallback((view: HTMLElement | null) => {
    if (view === null) return undefined;
    let follows = true;
    const toEnd = () => {
      if (follows) view.scrollTop = view.scrollHeight;
    };
    const onScroll = () => {
      follows =
        view.scrollHeight - view.clientHeight - view.scrollTop < nearEnd;
    };
    const growth = new MutationObserver(toEnd);
    growth.observe(view, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    const size = new ResizeObserver(toEnd);
    for (const child of view.children) size.observe(child);
    view.addEventListener("scroll", onScroll, { passive: true });
    toEnd();
    return () => {
      growth.disconnect();
      size.disconnect();
      view.removeEventListener("scroll", onScroll);
    };
  }, []);
}
