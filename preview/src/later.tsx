import {
  createContext,
  type CSSProperties,
  type ReactNode,
  startTransition,
  use,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import "./later.css";

interface Waiting {
  readonly place: HTMLElement;
  readonly build: () => void;
}

const waiting = new Set<Waiting>();
let isAsked = false;

const viewOf = (place: Element) => place.closest(".ui-scroll-area__viewport");

const distanceOf = (place: Element) => {
  const { top, bottom } = place.getBoundingClientRect();
  return Math.max(0, top - innerHeight, -bottom);
};

// A page that is about to go builds no further.
const leaving = "[data-leaving], .ui-content-transition__layer[inert]";

function buildNext() {
  isAsked = false;
  let next: Waiting | undefined;
  let least = Infinity;
  for (const each of waiting) {
    const distance = distanceOf(each.place);
    if (distance >= least || each.place.closest(leaving) !== null) continue;
    next = each;
    least = distance;
  }
  if (next === undefined) {
    ask();
    return;
  }
  isAsked = true;
  waiting.delete(next);
  next.build();
}

// One in a frame, and each in a task of its own, so whatever is pressed meanwhile is answered between two of them.
function ask() {
  if (isAsked || waiting.size === 0) return;
  isAsked = true;
  requestAnimationFrame(() => window.setTimeout(buildNext));
}

// It is there, or it is gone before it came; either way it is the turn of the next one.
function pass(own: Waiting) {
  if (waiting.delete(own)) return;
  isAsked = false;
  ask();
}

// Says that a page takes the place of one that was read already, as in another language, and is built whole.
export const BuiltWhole = createContext(false);

interface LaterProps {
  // About as high as it will be, in pixels.
  readonly height: number;
  // On a phone.
  readonly narrow?: number;
  // Built with the page, as what is seen first is.
  readonly atOnce?: boolean;
  readonly children: ReactNode;
}

// A piece of a long page that is built once the page is there, unless it is seen from the start. What is nearest to the
// window goes first.
export function Later({
  height,
  narrow = height,
  atOnce = false,
  children,
}: LaterProps) {
  const isWhole = use(BuiltWhole) || atOnce;
  const [isHere, setIsHere] = useState(isWhole);
  const ref = useRef<HTMLDivElement>(null);
  const reserved = useRef<number>(undefined);
  if (isWhole && !isHere) setIsHere(true);
  useLayoutEffect(() => {
    const place = ref.current;
    if (place === null) return undefined;
    if (!isHere) {
      if (distanceOf(place) === 0) {
        setIsHere(true);
        return undefined;
      }
      reserved.current = place.offsetHeight;
      const own = {
        place,
        build: () => startTransition(() => setIsHere(true)),
      };
      waiting.add(own);
      ask();
      return () => pass(own);
    }
    const view = viewOf(place);
    if (reserved.current === undefined || view === null) return undefined;
    // What one reads stays where it is when something above it is built. Safari does not see to it by itself.
    const { top, height: whole } = place.getBoundingClientRect();
    const more = whole - reserved.current;
    if (more !== 0 && top < view.getBoundingClientRect().top)
      view.scrollTop += more;
    reserved.current = undefined;
    return undefined;
  }, [isHere]);
  return (
    <div
      ref={ref}
      className="pv-later"
      data-here={isHere || undefined}
      style={
        isHere
          ? undefined
          : ({ "--room": height, "--room-narrow": narrow } as CSSProperties)
      }
    >
      {isHere ? children : null}
    </div>
  );
}
