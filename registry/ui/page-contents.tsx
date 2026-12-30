"use client";

import { ChevronDown } from "lucide-react";
import {
  type ComponentProps,
  type CSSProperties,
  type MouseEvent,
  type RefObject,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { still } from "./glide";
import { Icon } from "./icon";
import { ListHighlight } from "./list-highlight";
import { viewportMargin } from "./floating-placement";
import { classes } from "./part";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { pressClass } from "./press";
import { revealRow } from "./reveal-row";
import { ScrollArea } from "./scroll-area";
import { TextMorph } from "./text-morph";
import { watchSize } from "./together";
import { useUiText } from "./ui-text";
import { useJoinedRef } from "./use-joined-ref";
import { useNarrow } from "./use-narrow";
import {
  hrefOf,
  type ReadingPart,
  scrollerOf,
  useReadingPlace,
} from "./use-reading";
import "./page-contents.css";

export interface PageContentsItem extends ReadingPart {
  readonly label: string;
  // How deep it stands below the first ones.
  readonly level?: 1 | 2 | 3;
}

export interface PageContentsProps extends Omit<
  ComponentProps<"nav">,
  "children"
> {
  // The headings of the page, from the top down.
  readonly items: readonly PageContentsItem[];
  // The name of the list, seen above it.
  readonly label?: string;
  // In windows narrower than this, in pixels, it is one line with the heading being read, which opens the list; 0 keeps
  // the list at every width.
  readonly breakpoint?: number;
}

// How far the line reaches out of the text at each side, so that its words stand on the edge of the text.
const fullReach = 12;

interface Reach {
  readonly start: number;
  readonly end: number;
}

const reachStyle = ({ start, end }: Reach) =>
  ({
    "--contents-reach-start": `${start}px`,
    "--contents-reach-end": `${end}px`,
  }) as CSSProperties;

function clippersOf(element: Element): readonly Element[] {
  const found: Element[] = [];
  for (let each = element.parentElement; each; each = each.parentElement)
    if (getComputedStyle(each).overflowX !== "visible") found.push(each);
  return found;
}

// The bar of a `ScrollArea` lies over the edge of what it scrolls, and is to be seen and held.
const trackOf = (clipper: Element) =>
  clipper.parentElement?.querySelector(
    ":scope > .ui-scroll-area__track:not(.ui-scroll-area__track--x)",
  ) ?? [];

function reachOf(element: Element, clippers: readonly Element[]): Reach {
  const box = element.getBoundingClientRect();
  let left = box.left;
  let right = document.documentElement.clientWidth - box.right;
  for (const each of clippers) {
    const start = each.getBoundingClientRect().left + each.clientLeft;
    left = Math.min(left, box.left - start);
    right = Math.min(right, start + each.clientWidth - box.right);
  }
  for (const track of clippers.flatMap(trackOf)) {
    const { left: start, width } = track.getBoundingClientRect();
    if (width > 0) right = Math.min(right, start - box.right);
  }
  const within = (room: number) =>
    Math.max(0, Math.min(fullReach, Math.floor(room)));
  return getComputedStyle(element).direction === "rtl"
    ? { start: within(right), end: within(left) }
    : { start: within(left), end: within(right) };
}

// Gives the line the room there is beside the text, and has a heading one jumps to stop below it, as far as the first one
// stands from it at the start.
function useLine(
  nav: RefObject<HTMLElement | null>,
  isLine: boolean,
  items: readonly PageContentsItem[],
): Reach {
  const [reach, setReach] = useState<Reach>({
    start: fullReach,
    end: fullReach,
  });
  const ids = items.map(({ id }) => id).join("\n");
  useLayoutEffect(() => {
    const line = nav.current;
    if (!isLine || line === null) return undefined;
    const headings = ids
      .split("\n")
      .flatMap((id) => document.getElementById(id) ?? []);
    const [first] = headings;
    const clippers = clippersOf(line);
    const scroller = scrollerOf(line) as HTMLElement;
    const isApart = first !== undefined && scrollerOf(first) !== scroller;
    line.toggleAttribute("data-apart", isApart);
    const before = scroller.style.scrollPaddingBlockStart;
    const look = () => {
      const next = reachOf(line, clippers);
      const below =
        (Number.parseFloat(getComputedStyle(line).top) || 0) +
        line.offsetHeight;
      const own = Math.min(
        ...headings.map(
          (each) =>
            Number.parseFloat(getComputedStyle(each).scrollMarginBlockStart) ||
            0,
        ),
      );
      return () => {
        setReach((last) =>
          last.start === next.start && last.end === next.end ? last : next,
        );
        if (first !== undefined && !isApart && below > own)
          scroller.style.scrollPaddingBlockStart = `${below - own}px`;
        return undefined;
      };
    };
    look()();
    const size = watchSize(look);
    for (const each of new Set([
      line,
      document.documentElement,
      ...clippers,
      ...clippers.flatMap(trackOf),
    ]))
      size.observe(each);
    return () => {
      size.disconnect();
      line.removeAttribute("data-apart");
      scroller.style.scrollPaddingBlockStart = before;
    };
  }, [nav, isLine, ids]);
  return reach;
}

// The headings of a page, with the one being read marked. It stays in view while the page scrolls.
export function PageContents({
  items,
  label,
  breakpoint = 1200,
  className,
  style,
  ref,
  ...rest
}: PageContentsProps) {
  const text = useUiText(
    {
      ja: { label: "このページの目次" },
      zh: { label: "本页目录" },
      "zh-Hant": { label: "本頁目錄" },
      ko: { label: "이 페이지의 목차" },
      fr: { label: "Sur cette page" },
      en: { label: "On this page" },
    },
    { label },
  );
  const current = useReadingPlace(items);
  const isLine = useNarrow(breakpoint);
  const nav = useRef<HTMLElement>(null);
  const reach = useLine(nav, isLine, items);
  const list = { items, current };
  return (
    <nav
      aria-label={text.label}
      {...rest}
      ref={useJoinedRef(nav, ref)}
      className={classes(
        "ui-page-contents ui-chrome",
        isLine && "ui-page-contents--line",
        className,
      )}
      style={isLine ? { ...reachStyle(reach), ...style } : style}
    >
      {isLine ? (
        <ContentsLine {...list} label={text.label} reach={reach} />
      ) : (
        <>
          <span className="ui-page-contents__label ui-label" aria-hidden>
            {text.label}
          </span>
          <ScrollArea
            className="ui-page-contents__scroll"
            viewportClassName="ui-page-contents__view"
          >
            <ContentsList {...list} />
          </ScrollArea>
        </>
      )}
    </nav>
  );
}

interface ContentsProps {
  readonly items: readonly PageContentsItem[];
  readonly current: string | undefined;
}

function ContentsLine({
  items,
  current,
  label,
  reach,
}: ContentsProps & { readonly label: string; readonly reach: Reach }) {
  const [open, setOpen] = useState(false);
  const hasGone = useRef(false);
  const shown = items.find(({ id }) => id === current)?.label;
  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        hasGone.current = false;
        setOpen(next);
      }}
    >
      <PopoverTrigger
        render={
          <button
            type="button"
            className={`ui-page-contents__line ${pressClass}`}
          />
        }
      >
        {shown !== undefined && <span className="ui-spoken">{label} </span>}
        <TextMorph className="ui-page-contents__name" text={shown ?? label} />
        <Icon icon={ChevronDown} className="ui-page-contents__chevron" />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        aria-label={label}
        className="ui-page-contents__popup"
        // As wide as the line, which may stand nearer to the edge of the window than a popup does.
        collisionPadding={{
          top: viewportMargin,
          bottom: viewportMargin,
          left: 0,
          right: 0,
        }}
        style={reachStyle(reach)}
        // The place that was asked for has the focus, and not the line.
        finalFocus={() => !hasGone.current}
      >
        <ContentsList
          items={items}
          current={current}
          onGo={() => {
            hasGone.current = true;
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

// The browser goes to the place by itself, with the address and the focus; only for this one time it glides there.
function glideTo(id: string) {
  const target = document.getElementById(id);
  if (target === null || still()) return;
  const scroller = scrollerOf(target) as HTMLElement;
  const page = scroller === document.scrollingElement ? document : scroller;
  scroller.style.scrollBehavior = "smooth";
  const end = () => {
    window.clearTimeout(timer);
    page.removeEventListener("scrollend", end);
    scroller.style.scrollBehavior = "";
  };
  const timer = window.setTimeout(end, 1200);
  page.addEventListener("scrollend", end);
}

function ContentsList({
  items,
  current,
  onGo,
}: ContentsProps & { readonly onGo?: () => void }) {
  const list = useRef<HTMLUListElement>(null);
  const hasCome = useRef(false);
  useLayoutEffect(() => {
    const row = list.current?.querySelector<HTMLElement>("[aria-current]");
    if (!row) return;
    revealRow(row, !hasCome.current);
    hasCome.current = true;
  }, [current]);
  const go = (event: MouseEvent, id: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    glideTo(id);
    onGo?.();
  };
  return (
    <ul ref={list} role="list" className="ui-page-contents__list">
      <ListHighlight />
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={hrefOf(item)}
            aria-current={item.id === current ? "location" : undefined}
            className={`ui-page-contents__row ui-highlight-row ui-neighbour ${pressClass}`}
            style={
              { "--contents-level": (item.level ?? 1) - 1 } as CSSProperties
            }
            onClick={(event) => go(event, item.id)}
          >
            <span className="ui-page-contents__words" data-text={item.label}>
              <span>{item.label}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
