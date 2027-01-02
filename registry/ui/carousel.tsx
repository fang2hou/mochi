"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Children,
  type ComponentProps,
  createContext,
  type CSSProperties,
  isValidElement,
  type KeyboardEvent,
  type RefObject,
  use,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useAnnouncement } from "./announcement";
import { IconButton, type IconButtonProps } from "./button";
import {
  type CarouselWay,
  cutsOf,
  offsetOf,
  placeOf,
  stopsOf,
  viewOf,
} from "./carousel-stops";
import { still } from "./glide";
import { Icon } from "./icon";
import { classes } from "./part";
import { pressClass } from "./press";
import { fadeShown } from "./scroll-fade";
import { TextMorph } from "./text-morph";
import { watchSize } from "./together";
import { type UiTexts, useUiText } from "./ui-text";
import { useJoinedRef } from "./use-joined-ref";
import { useSidewaysWheel } from "./use-sideways-wheel";
import "./carousel.css";

const texts: UiTexts<"label" | "item" | "previous" | "next"> = {
  ja: {
    label: "カルーセル",
    item: "{count}件中{index}番目",
    previous: "前へ",
    next: "次へ",
  },
  zh: {
    label: "轮播",
    item: "第 {index} 项，共 {count} 项",
    previous: "上一项",
    next: "下一项",
  },
  "zh-Hant": {
    label: "輪播",
    item: "第 {index} 項，共 {count} 項",
    previous: "上一項",
    next: "下一項",
  },
  ko: {
    label: "캐러셀",
    item: "{count}개 중 {index}번째",
    previous: "이전",
    next: "다음",
  },
  fr: {
    label: "Carrousel",
    item: "{index} sur {count}",
    previous: "Précédent",
    next: "Suivant",
  },
  en: {
    label: "Carousel",
    item: "{index} of {count}",
    previous: "Previous",
    next: "Next",
  },
};

interface View {
  readonly count: number;
  readonly perView: number;
}

interface CarouselState {
  readonly root: RefObject<HTMLElement | null>;
  readonly view: RefObject<HTMLDivElement | null>;
  readonly before: RefObject<HTMLDivElement | null>;
  readonly after: RefObject<HTMLDivElement | null>;
  readonly index: number;
  readonly stops: number;
  readonly perView: number;
  readonly count: number;
  readonly itemWidth: number | undefined;
  readonly gap: number;
  readonly peek: number;
  readonly wheelSideways: boolean;
  readonly goTo: (index: number) => void;
  readonly onScrolled: () => void;
  readonly onHand: () => void;
  readonly setView: (view: View) => void;
  readonly itemLabel: (index: number) => string;
}

const CarouselContext = createContext<CarouselState | undefined>(undefined);

function useCarousel(): CarouselState {
  const state = use(CarouselContext);
  if (state === undefined)
    throw new Error("The parts of a carousel stand inside <Carousel>");
  return state;
}

export interface CarouselProps extends ComponentProps<"section"> {
  /** The accessible name describing the carousel contents. Read by screen readers. */
  readonly label?: string;
  /** The controlled zero-based index of the first visible item. */
  readonly index?: number;
  /** The initial zero-based index of the first visible item, when uncontrolled. */
  readonly defaultIndex?: number;
  /** Called with the new zero-based index whenever scrolling settles on another item. */
  readonly onIndexChange?: (index: number) => void;
  /**
   * Minimum item width in pixels, fitting as many columns as space allows. By default, a single item fills the
   * viewport.
   */
  readonly itemWidth?: number;
  /** Spacing between adjacent items, in pixels. */
  readonly gap?: number;
  /** Pixels of the next item revealed at the edge to hint at scrollable overflow. */
  readonly peek?: number;
  /** Maps vertical mouse wheel movement to horizontal scrolling. */
  readonly wheelSideways?: boolean;
}

const fadeWidth = 40;
// As in the sheet: what is kept around the row for shadows and focus rings.
const viewRoom = 6;

const wayOf = (view: HTMLElement, stops: number): CarouselWay => {
  const [first, second] = view.children;
  return {
    step:
      first instanceof HTMLElement && second instanceof HTMLElement
        ? second.offsetLeft - first.offsetLeft
        : 0,
    most: view.scrollWidth - view.clientWidth,
    stops,
  };
};

export function Carousel({
  label,
  index: held,
  defaultIndex = 0,
  onIndexChange,
  itemWidth,
  gap = 12,
  peek = 32,
  wheelSideways = true,
  className,
  children,
  ref,
  ...rest
}: CarouselProps) {
  const text = useUiText(texts, { label });
  const root = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const before = useRef<HTMLDivElement>(null);
  const after = useRef<HTMLDivElement>(null);
  const [own, setOwn] = useState(held ?? defaultIndex);
  const [{ count, perView }, setView] = useState<View>({
    count: 0,
    perView: 1,
  });
  const { region, announce } = useAnnouncement();
  const stops = stopsOf(count, perView);
  const index = Math.min(held ?? own, stops - 1);
  // Where a button sends it. Until it is there, the items it passes are not reported.
  const goal = useRef<number>(undefined);
  const latest = useRef({ index, onIndexChange });
  useLayoutEffect(() => {
    latest.current = { index, onIndexChange };
  });

  const report = useCallback((next: number) => {
    if (next === latest.current.index) return;
    setOwn(next);
    latest.current.onIndexChange?.(next);
  }, []);
  const scrollTo = useCallback(
    (next: number, smooth: boolean) => {
      const box = view.current;
      if (box === null || box.clientWidth === 0) return;
      const left = offsetOf(next, wayOf(box, stops));
      if (Math.abs(box.scrollLeft - left) < 1) return;
      goal.current = smooth ? next : undefined;
      box.scrollTo({
        left,
        behavior: smooth && !still() ? "smooth" : "instant",
      });
    },
    [stops],
  );
  const itemLabel = useCallback(
    (at: number) =>
      text.item
        .replace("{index}", String(at + 1))
        .replace("{count}", String(count)),
    [text.item, count],
  );
  const goTo = useCallback(
    (wished: number) => {
      const next = Math.min(Math.max(wished, 0), stops - 1);
      scrollTo(next, true);
      report(next);
      announce(itemLabel(next));
    },
    [stops, scrollTo, report, announce, itemLabel],
  );
  const onScrolled = useCallback(() => {
    const box = view.current;
    if (box === null) return;
    const way = wayOf(box, stops);
    const place = placeOf(box.scrollLeft, way);
    const cuts = cutsOf(box.scrollLeft, {
      step: way.step,
      gap,
      room: box.scrollWidth - way.most - viewRoom * 2,
      count,
    });
    root.current?.style.setProperty("--carousel-at", place.toFixed(3));
    for (const [at, fade] of [before.current, after.current].entries())
      if (fade !== null)
        fade.style.opacity = `${fadeShown(cuts[at] ?? 0, fadeWidth)}`;
    if (goal.current === undefined) report(Math.round(place));
    else if (Math.abs(place - goal.current) < 0.01) goal.current = undefined;
  }, [stops, gap, count, report]);
  const onHand = useCallback(() => {
    goal.current = undefined;
  }, []);

  // In another width the same item stays in front.
  useLayoutEffect(() => {
    scrollTo(latest.current.index, false);
    onScrolled();
  }, [scrollTo, onScrolled]);
  useEffect(() => {
    if (held !== undefined && goal.current !== held) scrollTo(held, true);
  }, [held, scrollTo]);

  const state = useMemo(
    () => ({
      root,
      view,
      before,
      after,
      index,
      stops,
      perView,
      count,
      itemWidth,
      gap,
      peek,
      wheelSideways,
      goTo,
      onScrolled,
      onHand,
      setView,
      itemLabel,
    }),
    [
      index,
      stops,
      perView,
      count,
      itemWidth,
      gap,
      peek,
      wheelSideways,
      goTo,
      onScrolled,
      onHand,
      itemLabel,
    ],
  );
  return (
    <section
      ref={useJoinedRef(root, ref)}
      aria-roledescription="carousel"
      aria-label={text.label}
      className={classes("ui-carousel", className)}
      data-still={stops <= 1 || undefined}
      {...rest}
    >
      <CarouselContext value={state}>{children}</CarouselContext>
      {region}
    </section>
  );
}

const typedIn = "input, textarea, select, [contenteditable], [role='slider']";

// The row that scrolls. A finger, a wheel and the arrow keys move it, and it rests at an item.
export function CarouselContent({
  className,
  style,
  children,
  ref,
  onKeyDown,
  onScroll,
  onPointerDown,
  onWheel,
  ...rest
}: ComponentProps<"div">) {
  const {
    view,
    before,
    after,
    index,
    stops,
    perView,
    itemWidth,
    gap,
    peek,
    wheelSideways,
    goTo,
    onScrolled,
    onHand,
    setView,
    itemLabel,
  } = useCarousel();
  useSidewaysWheel(view, wheelSideways);
  const items = Children.toArray(children).filter((item) =>
    isValidElement(item),
  );
  const count = items.length;
  const [shown, setShown] = useState(0);
  useLayoutEffect(() => {
    const box = view.current;
    if (box === null) return undefined;
    const measure = () => {
      const room = box.clientWidth;
      return () => {
        if (room === 0) return undefined;
        const fit = viewOf({ room, count, itemWidth, gap, peek });
        setView({ count, perView: fit.perView });
        setShown(fit.peek);
        return undefined;
      };
    };
    measure()();
    const size = watchSize(measure);
    size.observe(box);
    return size.disconnect;
  }, [view, count, itemWidth, gap, peek, setView]);
  // The width has changed with the number in view, and the item in front would have gone with it.
  useLayoutEffect(onScrolled, [onScrolled, perView, shown]);

  const press = (event: KeyboardEvent) => {
    const { target, key } = event;
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (target instanceof Element && target.matches(typedIn)) return;
    const next = {
      ArrowLeft: index - 1,
      ArrowRight: index + 1,
      Home: 0,
      End: stops - 1,
    }[key];
    if (next === undefined) return;
    event.preventDefault();
    goTo(next);
  };
  return (
    <div
      className="ui-carousel__frame"
      style={
        {
          "--carousel-fade": `${shown > 0 ? Math.min(shown, fadeWidth) : fadeWidth}px`,
        } as CSSProperties
      }
    >
      <div
        ref={useJoinedRef(view, ref)}
        role="group"
        tabIndex={stops > 1 ? 0 : undefined}
        className={classes("ui-carousel__view", className)}
        style={
          {
            "--carousel-per-view": perView,
            "--carousel-gap": `${gap}px`,
            "--carousel-peek": `${shown}px`,
            ...style,
          } as CSSProperties
        }
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (!event.defaultPrevented) press(event);
        }}
        onScroll={(event) => {
          onScroll?.(event);
          onScrolled();
        }}
        onPointerDown={(event) => {
          onPointerDown?.(event);
          onHand();
        }}
        onWheel={(event) => {
          onWheel?.(event);
          onHand();
        }}
        {...rest}
      >
        {items.map((item, at) => (
          <PlaceContext key={item.key} value={itemLabel(at)}>
            {item}
          </PlaceContext>
        ))}
      </div>
      <div ref={before} className="ui-carousel__fade" aria-hidden />
      <div ref={after} className="ui-carousel__fade" aria-hidden />
    </div>
  );
}

const PlaceContext = createContext("");

export function CarouselItem({ className, ...rest }: ComponentProps<"div">) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={use(PlaceContext)}
      className={classes("ui-carousel__item", className)}
      {...rest}
    />
  );
}

export type CarouselButtonProps = Omit<
  IconButtonProps,
  "label" | "children"
> & {
  /** Overrides the default accessible label of the button. Read by screen readers. */
  readonly label?: string;
};

// Goes back by as many items as are in view.
export function CarouselPrevious({
  label,
  onClick,
  ...rest
}: CarouselButtonProps) {
  const text = useUiText(texts, { previous: label });
  const { index, perView, goTo } = useCarousel();
  return (
    <IconButton
      label={text.previous}
      tone="ghost"
      disabled={index <= 0}
      focusableWhenDisabled
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) goTo(index - perView);
      }}
      {...rest}
    >
      <Icon icon={ChevronLeft} />
    </IconButton>
  );
}

export function CarouselNext({ label, onClick, ...rest }: CarouselButtonProps) {
  const text = useUiText(texts, { next: label });
  const { index, stops, perView, goTo } = useCarousel();
  return (
    <IconButton
      label={text.next}
      tone="ghost"
      disabled={index >= stops - 1}
      focusableWhenDisabled
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) goTo(index + perView);
      }}
      {...rest}
    >
      <Icon icon={ChevronRight} />
    </IconButton>
  );
}

// A dot for each place it rests at. The long one follows the finger and passes its length on to the next.
export function CarouselDots({ className, ...rest }: ComponentProps<"div">) {
  const { index, stops, goTo, itemLabel } = useCarousel();
  if (stops <= 1) return null;
  return (
    <div className={classes("ui-carousel__dots", className)} {...rest}>
      {Array.from({ length: stops }, (_, stop) => (
        <button
          key={stop}
          type="button"
          aria-label={itemLabel(stop)}
          aria-current={stop === index || undefined}
          className={`ui-carousel__dot ${pressClass}`}
          style={{ "--carousel-dot": stop } as CSSProperties}
          onClick={() => goTo(stop)}
        />
      ))}
    </div>
  );
}

// The dots as pictures: one small one for each item, in their order.
export function CarouselThumbs({
  className,
  children,
  ...rest
}: ComponentProps<"div">) {
  const { index, goTo, itemLabel } = useCarousel();
  return (
    <div className={classes("ui-carousel__thumbs", className)} {...rest}>
      {Children.toArray(children)
        .filter((picture) => isValidElement(picture))
        .map((picture, at) => (
          <button
            key={picture.key}
            type="button"
            aria-label={itemLabel(at)}
            aria-current={at === index || undefined}
            className={`ui-carousel__thumb ui-lined ${pressClass}`}
            style={{ "--carousel-dot": at } as CSSProperties}
            onClick={() => goTo(at)}
          >
            {picture}
          </button>
        ))}
    </div>
  );
}

// The place as a figure, for more items than dots can show.
export function CarouselCount({ className, ...rest }: ComponentProps<"span">) {
  const { index, perView, count } = useCarousel();
  const last = Math.min(index + perView, count);
  return (
    <span
      className={classes("ui-carousel__count ui-chrome", className)}
      {...rest}
    >
      <strong>
        <TextMorph text={String(last)} inPlace />
      </strong>
      {` / ${count}`}
    </span>
  );
}

// The row below: the dots between the buttons, or what you put there. It goes where all items are in view.
export function CarouselControls({
  className,
  children,
  ...rest
}: ComponentProps<"div">) {
  return (
    <div className={classes("ui-carousel__controls", className)} {...rest}>
      {children ?? (
        <>
          <CarouselPrevious />
          <CarouselDots />
          <CarouselNext />
        </>
      )}
    </div>
  );
}
