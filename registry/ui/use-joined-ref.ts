"use client";

import { type Ref, type RefCallback, useCallback } from "react";

function hand<Target>(
  ref: Ref<Target> | undefined,
  element: Target | null,
): () => void {
  if (typeof ref === "function") {
    const cleanUp = ref(element);
    return typeof cleanUp === "function" ? cleanUp : () => void ref(null);
  }
  if (!ref) return () => undefined;
  ref.current = element;
  return () => {
    ref.current = null;
  };
}

// The ref of a part and that of whoever uses it on one element. Each is let go as its owner wants it: by the clean-up it
// has returned, or with null.
export function useJoinedRef<Target>(
  own: Ref<Target>,
  given: Ref<Target> | undefined,
): RefCallback<Target> {
  return useCallback(
    (element) => {
      const letGo = [hand(own, element), hand(given, element)];
      return () => {
        for (const each of letGo) each();
      };
    },
    [own, given],
  );
}
