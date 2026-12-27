import { type ReactNode, useLayoutEffect, useRef } from "react";
import { fadeShown } from "../../registry/ui/scroll-fade";
import { watchSize } from "../../registry/ui/together";
import "./work-foot.css";

const edgeSize = 24;

// The bar at the end of a card, which stays in view while one works further up in it. Its upper edge is soft for as
// much as lies hidden beneath it.
export function WorkFoot({ children }: { readonly children: ReactNode }) {
  const foot = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const bar = foot.current;
    const card = bar?.parentElement;
    if (!bar || !card) return undefined;
    let written = "";
    const read = () => {
      const hidden =
        card.getBoundingClientRect().bottom -
        bar.getBoundingClientRect().bottom;
      return () => {
        const shown = `${fadeShown(hidden, edgeSize)}`;
        if (shown === written) return undefined;
        written = shown;
        bar.style.setProperty("--foot-edge", shown);
        return undefined;
      };
    };
    const look = () => void read()();
    look();
    const view = bar.closest(".ui-scroll-area__viewport");
    view?.addEventListener("scroll", look, { passive: true });
    const sizes = watchSize(read);
    sizes.observe(card);
    if (view) sizes.observe(view);
    return () => {
      view?.removeEventListener("scroll", look);
      sizes.disconnect();
    };
  }, []);
  return (
    <div ref={foot} className="pv-work-foot">
      {children}
    </div>
  );
}
