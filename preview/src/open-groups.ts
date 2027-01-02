import { useLayoutEffect } from "react";
import { recall, remember, useRemembered } from "../../registry/ui/remembered";
import type { SiteSide } from "./groups";

const storageKey = "preview-open-groups";

// Undefined where nothing has been remembered yet.
export function openIn(
  text: string | undefined,
): readonly string[] | undefined {
  try {
    const kept: unknown = JSON.parse(text ?? "null");
    return Array.isArray(kept)
      ? kept.filter((each): each is string => typeof each === "string")
      : undefined;
  } catch {
    return undefined;
  }
}

export const toggled = (
  open: readonly string[],
  group: string,
): readonly string[] =>
  open.includes(group)
    ? open.filter((each) => each !== group)
    : [...open, group];

interface Visit {
  // The group of the page one came in by, open until something is remembered.
  readonly entered: readonly string[];
  // On each side of the site.
  readonly last: Map<SiteSide, string | undefined>;
}

let visit: Visit | undefined;

// All groups are closed at first, so the whole list is seen at once. The one of the page one goes to opens; folded by hand
// it stays so until somebody comes back from another group of its side.
export function useOpenGroups(
  side: SiteSide,
  here: string | undefined,
): {
  readonly open: readonly string[];
  readonly toggle: (group: string) => void;
} {
  const known = (visit ??= {
    entered: here === undefined ? [] : [here],
    last: new Map([[side, here]]),
  });
  const [text] = useRemembered(storageKey);
  const now = (kept: string | undefined) => openIn(kept) ?? known.entered;
  const toggle = (group: string) =>
    remember(
      storageKey,
      JSON.stringify(toggled(now(recall(storageKey)), group)),
    );
  useLayoutEffect(() => {
    if (here === undefined || here === known.last.get(side)) return;
    known.last.set(side, here);
    if (!now(recall(storageKey)).includes(here)) toggle(here);
  });
  return { open: now(text), toggle };
}
