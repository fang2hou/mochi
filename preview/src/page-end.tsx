import { useEffect, useRef, useState } from "react";
import { lazyModule, useLazyModule } from "../../registry/ui/lazy-module";
import type { Demo } from "./demos";
import { nothingToLoad } from "./loading";
import "./page-end.css";

export interface EndProps {
  // The part whose page it ends.
  readonly after?: Demo | undefined;
}

const card = lazyModule(() =>
  import("./end-card").then((code) => code.EndCard),
);

// Closes a page from edge to edge, in a scroll area with `pv-ends`. Nothing of it is asked for before it is less than a
// window away.
export function PageEnd({ after }: EndProps) {
  const ref = useRef<HTMLElement>(null);
  const [isNear, setIsNear] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (element === null || isNear) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setIsNear(true);
      },
      {
        root: element.closest(".ui-scroll-area__viewport"),
        rootMargin: "100% 0px",
      },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [isNear]);
  const Card = useLazyModule<
    typeof card extends { loaded: () => infer T } ? T | null : never
  >(isNear ? card : nothingToLoad);
  return (
    <footer ref={ref} className="pv-end">
      {Card ? <Card after={after} /> : null}
    </footer>
  );
}
