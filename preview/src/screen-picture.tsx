import {
  type ComponentType,
  type CSSProperties,
  startTransition,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ContentTransition } from "../../registry/ui/content-transition";
import { useLazyModule } from "../../registry/ui/lazy-module";
import { SidebarProvider } from "../../registry/ui/sidebar";
import { DemoBoundary } from "./demo-boundary";
import type { Demo } from "./demos";
import type { ExampleProps } from "./example";
import { useLanguage } from "./language";
import { LiveScreen } from "./live-screen";
import { nothingToLoad } from "./loading";
import { LiveShape } from "./page-skeletons";
import { ScreenSheet } from "./screen-context";
import { momentOf } from "./screen-moments";
import {
  showPicture,
  stillPictureOf,
  type StillPicture,
  whenStill,
} from "./still-picture";
import "./screen-picture.css";

const wholeWindow = 1440;
const halfWindow = 1024;
const phoneWindow = 480;
// The parts of a screen ask the window whether it is a phone, so there its picture is that of a phone.
const widthOfPage = (isWhole: boolean) =>
  matchMedia("(width < 600px)").matches
    ? phoneWindow
    : isWhole
      ? wholeWindow
      : halfWindow;

// Each is drawn once in a visit, for a language and a width.
const drawn = new Map<string, StillPicture>();

const pauseMs = 160;
let scrolledAt = 0;
addEventListener(
  "scroll",
  () => {
    scrolledAt = performance.now();
  },
  { capture: true, passive: true },
);

// One screen is built after another, and none while somebody scrolls.
let last: Promise<void> = Promise.resolve();
const idle = () =>
  new Promise<void>((resolve) => {
    const look = () => {
      const left = scrolledAt + pauseMs - performance.now();
      if (left > 0) window.setTimeout(look, left);
      else if ("requestIdleCallback" in window)
        requestIdleCallback(() => resolve(), { timeout: 500 });
      else resolve();
    };
    window.setTimeout(look);
  });

function whenItsTurn(begin: () => void): () => void {
  let isWanted = true;
  last = last
    .then(() => (isWanted ? idle() : undefined))
    .then(() => {
      if (isWanted) begin();
      return undefined;
    });
  return () => {
    isWanted = false;
  };
}

const sheetFor = (name: string) =>
  function Moment({
    examples,
  }: {
    readonly examples: readonly ExampleProps[];
  }) {
    const shown =
      examples.find(({ id }) => id === momentOf(name)) ?? examples[0];
    return shown && <LiveScreen {...shown} />;
  };

interface LiveProps {
  readonly name: string;
  readonly Drawn: ComponentType;
  readonly onStill: (picture: StillPicture) => void;
}

function Live({ name, Drawn, onStill }: LiveProps) {
  const place = useRef<HTMLDivElement>(null);
  const [Sheet] = useState(() => sheetFor(name));
  useEffect(() => {
    const element = place.current;
    if (element === null) return undefined;
    return whenStill(element, () => onStill(stillPictureOf(element)));
  }, [onStill]);
  return (
    <div ref={place} className="pv-picture__page">
      {name === "chat" ? (
        <SidebarProvider>
          <div className="pv-below">
            <Drawn />
          </div>
        </SidebarProvider>
      ) : (
        <ScreenSheet value={Sheet}>
          <Drawn />
        </ScreenSheet>
      )}
    </div>
  );
}

function Still({ picture }: { readonly picture: StillPicture }) {
  const place = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (place.current !== null) showPicture(place.current, picture);
  }, [picture]);
  return <div ref={place} className="pv-picture__page" data-still />;
}

interface PictureProps {
  readonly demo: Demo;
  // It takes the whole width of the page.
  readonly whole?: boolean;
}

function Picture({ demo, whole = false }: PictureProps) {
  const [width] = useState(() => widthOfPage(whole));
  const key = `${demo.name} ${useLanguage()} ${width}`;
  const place = useRef<HTMLDivElement>(null);
  const [isNear, setIsNear] = useState(false);
  const [isItsTurn, setIsItsTurn] = useState(false);
  const [picture, setPicture] = useState(() => drawn.get(key));
  const isDrawn = picture !== undefined;
  const Drawn = useLazyModule(isNear || isItsTurn ? demo.code : nothingToLoad);
  const waits = Boolean(Drawn) && isNear && !isItsTurn && !isDrawn;
  useEffect(() => {
    if (place.current === null || isDrawn) return undefined;
    const near = new IntersectionObserver(
      (entries) => {
        setIsNear(entries.at(-1)?.isIntersecting ?? false);
      },
      {
        root: place.current.closest(".ui-scroll-area__viewport"),
        rootMargin: "300px",
      },
    );
    near.observe(place.current);
    return () => near.disconnect();
  }, [isDrawn]);
  useEffect(
    () =>
      waits
        ? whenItsTurn(() => startTransition(() => setIsItsTurn(true)))
        : undefined,
    [waits],
  );
  const [onStill] = useState(() => (made: StillPicture) => {
    drawn.set(key, made);
    setPicture(made);
  });
  return (
    <div
      ref={place}
      className="pv-picture"
      style={{ "--page-width": `${width}px` } as CSSProperties}
      aria-hidden
      inert
    >
      <ContentTransition
        value={key}
        loading={!isDrawn && !(Drawn && isItsTurn)}
        skeleton={<LiveShape />}
        className="pv-fill"
      >
        {picture !== undefined ? (
          <Still picture={picture} />
        ) : Drawn && isItsTurn ? (
          <DemoBoundary name={demo.name}>
            <Live name={demo.name} Drawn={Drawn} onStill={onStill} />
          </DemoBoundary>
        ) : null}
      </ContentTransition>
    </div>
  );
}

// The upper part of a whole screen, drawn smaller. It is built near the view and then only its look is kept.
export function ScreenPicture(picture: PictureProps) {
  const language = useLanguage();
  return <Picture key={`${picture.demo.name} ${language}`} {...picture} />;
}
