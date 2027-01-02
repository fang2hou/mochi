import { useLayoutEffect, useRef, useState } from "react";
import { useLanguage } from "./language";
import { LiveShape } from "./page-skeletons";

// A tablet or a phone is a window of its own: the parts ask the window for its width, and a dialog fills it.
interface ScreenWindowProps {
  readonly name: string;
  readonly title: string;
}

export function ScreenWindow({ name, title }: ScreenWindowProps) {
  const language = useLanguage();
  const frame = useRef<HTMLIFrameElement>(null);
  const [isHere, setIsHere] = useState(false);
  useLayoutEffect(() => {
    const look = () => {
      const own = frame.current?.contentDocument?.documentElement;
      if (own && isHere) own.className = document.documentElement.className;
    };
    look();
    const looks = new MutationObserver(look);
    looks.observe(document.documentElement, { attributeFilter: ["class"] });
    return () => looks.disconnect();
  }, [isHere]);
  return (
    <div className="pv-window" data-here={isHere || undefined}>
      <iframe
        key={language}
        ref={frame}
        title={title}
        // A page is not shown within itself, so the address has to be another one.
        src={`?within&lang=${language}#/${name}/alone`}
        onLoad={({ currentTarget: { contentWindow } }) => {
          setIsHere(true);
          contentWindow?.addEventListener("hashchange", () => {
            window.location.hash = contentWindow.location.hash;
          });
        }}
      />
      <LiveShape />
    </div>
  );
}
