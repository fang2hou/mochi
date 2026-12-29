"use client";

import { cancelFrame, frame } from "motion/react";
import {
  type RefCallback,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { still } from "./glide";
import {
  headingAt,
  inHundredths,
  readAt,
  type ReadingView,
  shareRead,
} from "./reading-place";
import { watchSize } from "./together";

export interface ReadingPart {
  // The `id` of the heading, or of the section it begins.
  readonly id: string;
  // Where its link leads, if not to `#` and the `id`.
  readonly href?: string | undefined;
}

export const hrefOf = ({ id, href }: ReadingPart) =>
  href ?? `#${encodeURIComponent(id)}`;

// What scrolls around an element: a box of the page, or the page itself.
export function scrollerOf(element: Element): Element {
  const page = element.ownerDocument;
  const root = page.scrollingElement ?? page.documentElement;
  for (let each = element.parentElement; each; each = each.parentElement) {
    if (each === root || each === page.body) break;
    if (/auto|scroll/.test(getComputedStyle(each).overflowY)) return each;
  }
  return root;
}

interface Page {
  readonly headings: readonly HTMLElement[];
  readonly view: ReadingView;
  // From the top of the page to where its content begins on the screen.
  readonly origin: number;
}

function follow(
  parts: readonly ReadingPart[],
  // What it hands back writes, after all have read.
  read: (page: Page, isResized: boolean) => (() => void) | void,
): (() => void) | undefined {
  const headings = parts.flatMap(({ id }) => document.getElementById(id) ?? []);
  const [first] = headings;
  if (first === undefined) return undefined;
  const scroller = scrollerOf(first);
  const isPage = scroller === document.scrollingElement;
  const look = (isResized: boolean) => {
    const { scrollTop, scrollHeight, clientHeight } = scroller;
    const top = isPage ? 0 : scroller.getBoundingClientRect().top;
    const page = {
      headings,
      view: {
        scrolled: scrollTop,
        most: Math.max(0, scrollHeight - clientHeight),
        height: clientHeight,
      },
      origin: top - scrollTop,
    };
    return read(page, isResized);
  };
  let write: (() => void) | void;
  const paint = () => write?.();
  const onFrame = () => {
    write = look(false);
    if (write) frame.render(paint);
  };
  const onScroll = () => frame.read(onFrame);
  const target = isPage ? document : scroller;
  target.addEventListener("scroll", onScroll, { passive: true });
  const size = watchSize(() => {
    const answer = look(true);
    return () => {
      answer?.();
      return undefined;
    };
  });
  size.observe(scroller);
  for (const child of scroller.children) size.observe(child);
  look(false)?.();
  return () => {
    target.removeEventListener("scroll", onScroll);
    size.disconnect();
    cancelFrame(onFrame);
    cancelFrame(paint);
  };
}

const keyOf = (parts: readonly ReadingPart[]) =>
  parts.map((part) => `${part.id} ${hrefOf(part)}`).join("\n");

// How far the page may settle after a press before it counts as scrolled by hand.
const settledPx = 8;

// The `id` of the part that is being read. One the reader has asked for, by its link or in the address, is it until they
// scroll on, also where the page is too short to bring it to the top.
export function useReadingPlace(
  parts: readonly ReadingPart[],
): string | undefined {
  const [current, setCurrent] = useState<string>();
  const latest = useRef(parts);
  const key = keyOf(parts);
  useEffect(() => {
    latest.current = parts;
  });
  useEffect(() => {
    let held: { readonly id: string; rest?: number } | undefined;
    let timer = 0;
    let now = 0;
    const settle = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (held !== undefined) held.rest = now;
      }, 160);
    };
    const hold = () => {
      const { hash } = window.location;
      const asked = latest.current.find(
        (part) =>
          hash !== "" &&
          new URL(hrefOf(part), window.location.href).hash === hash,
      );
      if (asked === undefined || document.getElementById(asked.id) === null)
        return;
      held = { id: asked.id };
      setCurrent(asked.id);
      settle();
    };
    const stop = follow(latest.current, ({ headings, view, origin }) => {
      const moved = view.scrolled !== now;
      now = view.scrolled;
      if (held !== undefined) {
        if (held.rest === undefined) {
          if (moved) settle();
          return;
        }
        if (Math.abs(held.rest - now) <= settledPx) return;
        held = undefined;
      }
      const tops = headings.map(
        (heading) => heading.getBoundingClientRect().top - origin,
      );
      setCurrent(headings[headingAt(tops, readAt(view))]?.id);
    });
    const onClick = ({ target }: MouseEvent) => {
      const link = target instanceof Element ? target.closest("a") : null;
      // The address does not change when its own link is pressed again.
      if (link?.hash === window.location.hash) hold();
    };
    hold();
    window.addEventListener("hashchange", hold);
    document.addEventListener("click", onClick);
    return () => {
      stop?.();
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", hold);
      document.removeEventListener("click", onClick);
    };
  }, [key]);
  return current;
}

function readingOf({ headings, view, origin }: Page) {
  const article = headings[0]?.closest("article");
  if (!article) return shareRead(view, 0, view.most + view.height);
  const { top, bottom } = article.getBoundingClientRect();
  return shareRead(view, top - origin, bottom - origin);
}

// How much has been read, from 0 to 1 in steps of a hundredth: of the `article` the parts stand in, or of all that
// scrolls. It is for words and figures; a bar takes `useReadingBar` too.
export function useReadingShare(parts: readonly ReadingPart[]): number {
  const [share, setShare] = useState(0);
  const latest = useRef(parts);
  const key = keyOf(parts);
  useEffect(() => {
    latest.current = parts;
  });
  useEffect(
    () =>
      follow(latest.current, (page) => setShare(inHundredths(readingOf(page)))),
    [key],
  );
  return share;
}

// The browser moves the fill with the scrolling itself, from the beginning of the text at the top to its end in view.
function tieToScroll(fill: HTMLElement, first: Element) {
  const article = first.closest("article");
  const timeline =
    article && "ViewTimeline" in window
      ? new ViewTimeline({ subject: article, axis: "block", inset: "0px" })
      : !article && "ScrollTimeline" in window
        ? new ScrollTimeline({ source: scrollerOf(first), axis: "block" })
        : undefined;
  if (timeline === undefined) return undefined;
  return fill.animate(
    { translate: ["-100% 0", "0% 0"] },
    {
      timeline,
      fill: "both",
      ...(article && {
        rangeStart: "exit-crossing 0%",
        rangeEnd: "entry-crossing 100%",
      }),
    },
  );
}

// For the `fillRef` of a `Progress`: its fill keeps to the distance scrolled, without a movement of its own.
export function useReadingBar(
  parts: readonly ReadingPart[],
): RefCallback<HTMLElement> {
  const ids = parts.map(({ id }) => id).join("\n");
  return useCallback(
    (fill: HTMLElement | null) => {
      const named = ids.split("\n").map((id) => ({ id }));
      const first = named
        .map(({ id }) => document.getElementById(id))
        .find((each) => each !== null);
      if (fill === null || first === undefined) return undefined;
      const article = first.closest("article");
      let tied: Animation | undefined;
      let last: number | undefined;
      const stop = follow(named, (page, isResized) => {
        const share = readingOf(page);
        const leap = last === undefined ? 0 : last - share;
        last = share;
        // Safari turns the way round for a text that is shorter than its window.
        const isLong =
          article === null || article.offsetHeight > page.view.height;
        return () => {
          if (isLong) tied ??= tieToScroll(fill, first);
          else {
            tied?.cancel();
            tied = undefined;
          }
          fill.style.translate = `${(share - 1) * 100}% 0`;
          // A text that became longer or shorter leaves the reader where they are, so the bar goes over softly.
          if (isResized && leap !== 0 && !still())
            fill.animate(
              { translate: [`${leap * 100}% 0`, "0% 0"] },
              { duration: 240, easing: "ease-out", composite: "add" },
            );
        };
      });
      return () => {
        stop?.();
        tied?.cancel();
      };
    },
    [ids],
  );
}
