import { scrollerOf } from "./scroller-of";
import { watchSize } from "./together";

const fadeWithin = 24;

export interface FootPlace {
  // How far from the top of the box it is never lifted further.
  readonly least: () => number;
  // How far above the lower edge it stays. Without it, as far as the scroller pads what it scrolls to.
  readonly gap?: () => number;
}

// Keeps the foot of a box in view while the box goes on below it, and never lifts it above `least`, counted from the top
// of the box. A sticky foot cannot do so where something between it and the scroller scrolls sideways. The box is what
// `offsetTop` of the foot is measured from. Its `::before` and `::after` show while it is lifted, for
// fades over what goes on above and below it.
export function keepFootInView(
  foot: HTMLElement,
  box: HTMLElement,
  { least, gap }: FootPlace,
): () => void {
  const scroller = scrollerOf(box);
  const isPage = scroller === box.ownerDocument.documentElement;
  const timeline =
    "ScrollTimeline" in window
      ? new ScrollTimeline({ source: scroller, axis: "block" })
      : undefined;
  let lifted: readonly Animation[] = [];
  // From where the foot begins to come down to where it has arrived at its own place.
  let [begin, end] = [0, 0];
  const liftAt = (scrolled: number) =>
    Math.min(0, Math.max(scrolled, begin) - end);
  const fadeAt = (scrolled: number) =>
    Math.min(1, -liftAt(scrolled) / fadeWithin);
  const follow = () => {
    foot.style.translate = `0 ${liftAt(scroller.scrollTop)}px`;
    foot.style.setProperty("--foot-fade", `${fadeAt(scroller.scrollTop)}`);
  };
  const measure = () => {
    const { scrollHeight, scrollTop } = scroller;
    const way = scrollHeight - scroller.clientHeight;
    // What floats over the lower edge keeps its room by this.
    const clientHeight =
      scroller.clientHeight -
      (gap?.() ??
        (Number.parseFloat(getComputedStyle(scroller).scrollPaddingBottom) ||
          0));
    const edge = isPage ? 0 : scroller.getBoundingClientRect().top;
    const top = box.getBoundingClientRect().top - edge + scrollTop;
    const below = top + foot.offsetTop + foot.offsetHeight - clientHeight;
    const highest = top + least() + foot.offsetHeight - clientHeight;
    return () => {
      [begin, end] = [Math.min(highest, below), below];
      if (timeline === undefined) follow();
      else if (end <= 0 || way <= 0) {
        for (const each of lifted) each.cancel();
        lifted = [];
      } else {
        const frames = [0, begin, end - fadeWithin, end, way]
          .map((at) => Math.min(Math.max(at, 0), way))
          .toSorted((one, other) => one - other)
          .map((at) => ({
            offset: at / way,
            translate: `0 ${liftAt(at)}px`,
            opacity: fadeAt(at),
          }));
        const [lifts, fades] = [
          frames.map(({ offset, translate }) => ({ offset, translate })),
          frames.map(({ offset, opacity }) => ({ offset, opacity })),
        ];
        if (lifted.length === 0)
          lifted = [
            foot.animate(lifts, { timeline, fill: "both" }),
            ...["::before", "::after"].map((pseudoElement) =>
              foot.animate(fades, { timeline, fill: "both", pseudoElement }),
            ),
          ];
        else
          for (const [index, { effect }] of lifted.entries())
            if (effect instanceof KeyframeEffect)
              effect.setKeyframes(index === 0 ? lifts : fades);
      }
      return undefined;
    };
  };
  measure()();
  const sizes = watchSize(measure);
  for (const each of [foot, box, scroller, ...scroller.children])
    sizes.observe(each);
  if (timeline === undefined)
    scroller.addEventListener("scroll", follow, { passive: true });
  return () => {
    sizes.disconnect();
    for (const each of lifted) each.cancel();
    scroller.removeEventListener("scroll", follow);
    foot.style.translate = "";
    foot.style.removeProperty("--foot-fade");
  };
}
