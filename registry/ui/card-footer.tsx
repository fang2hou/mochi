"use client";

import { type ComponentProps, useLayoutEffect, useRef } from "react";
import { keepFootInView } from "./foot-in-view";
import { classes } from "./part";
import { scrollerOf } from "./scroller-of";
import { watchSize } from "./together";
import { useJoinedRef } from "./use-joined-ref";

export interface CardFooterProps extends ComponentProps<"footer"> {
  /**
   * Keeps the footer in view at the lower edge while a long card scrolls behind it. At the end of the card it rests in
   * its ordinary place.
   */
  readonly sticky?: boolean;
}

// More than this share of the view is not covered.
const mostOfView = 0.5;
// Below the card while it goes on, as far as there is as much room below its end.
const gapBelow = 12;
// So much of the head of the card shows before the footer does.
const headroom = 48;
// From what has the focus to the footer, with its ring.
const clearance = 8;

// The footers that lie over their card now. The fade of the area they stand in would lie over them.
const staying = new Set<HTMLElement>();

function setStaying(foot: HTMLElement, stays: boolean) {
  if (staying.has(foot) === stays) return;
  if (stays) staying.add(foot);
  else staying.delete(foot);
  const area = foot.closest(".ui-scroll-area");
  area?.toggleAttribute(
    "data-foot-stays",
    [...staying].some((each) => each.closest(".ui-scroll-area") === area),
  );
}

function keepInView(foot: HTMLElement, card: HTMLElement): () => void {
  const scroller = scrollerOf(card);
  const isPage = scroller === document.documentElement;
  const edges = () => {
    const top = isPage ? 0 : scroller.getBoundingClientRect().top;
    return { top, bottom: top + scroller.clientHeight };
  };
  const gap = () => {
    const end = edges().top + scroller.scrollHeight - scroller.scrollTop;
    const room = Math.floor(end - card.getBoundingClientRect().bottom);
    return Math.min(gapBelow, Math.max(0, room));
  };
  const release = keepFootInView(foot, card, {
    least: () =>
      foot.offsetHeight > scroller.clientHeight * mostOfView
        ? Infinity
        : headroom,
    gap,
  });
  const isLifted = () => {
    const { bottom } = foot.getBoundingClientRect();
    return card.getBoundingClientRect().bottom - bottom > 1;
  };
  const read = () => {
    const below = `${gap()}px`;
    const stays =
      isLifted() && foot.getBoundingClientRect().bottom <= edges().bottom + 1;
    return () => {
      if (foot.style.getPropertyValue("--foot-gap") !== below)
        foot.style.setProperty("--foot-gap", below);
      setStaying(foot, stays);
      return undefined;
    };
  };
  const onScroll = () => void read()();
  // Safari leaves a field where it is as long as the view holds it, whatever lies over it.
  let frame = 0;
  const uncover = () => {
    const { activeElement: at } = document;
    if (!at?.matches(":focus-visible") || !card.contains(at)) return;
    if (foot.contains(at) || !isLifted()) return;
    const { top, bottom } = at.getBoundingClientRect();
    const over = bottom + clearance - foot.getBoundingClientRect().top;
    if (over > 0 && top - over >= edges().top) scroller.scrollTop += over;
  };
  const onField = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(uncover);
  };
  const scrolled = isPage ? document : scroller;
  onScroll();
  scrolled.addEventListener("scroll", onScroll, { passive: true });
  card.addEventListener("focusin", onField);
  card.addEventListener("input", onField);
  const sizes = watchSize(read);
  for (const each of [card, foot, scroller]) sizes.observe(each);
  return () => {
    release();
    cancelAnimationFrame(frame);
    scrolled.removeEventListener("scroll", onScroll);
    card.removeEventListener("focusin", onField);
    card.removeEventListener("input", onField);
    sizes.disconnect();
    setStaying(foot, false);
  };
}

export function CardFooter({
  sticky = false,
  className,
  children,
  ref,
  ...rest
}: CardFooterProps) {
  const own = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const card = own.current?.closest<HTMLElement>(".ui-card");
    return sticky && own.current && card
      ? keepInView(own.current, card)
      : undefined;
  }, [sticky]);
  return (
    <footer
      {...rest}
      ref={useJoinedRef(own, ref)}
      className={classes("ui-card__footer ui-button-row", className)}
      data-sticky={sticky || undefined}
    >
      {children}
      {sticky && <span className="ui-card__footer-sheet" aria-hidden />}
    </footer>
  );
}
