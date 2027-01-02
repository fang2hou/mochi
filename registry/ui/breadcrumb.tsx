"use client";

import { ChevronRight, Ellipsis } from "lucide-react";
import {
  Children,
  type ComponentProps,
  createContext,
  type CSSProperties,
  isValidElement,
  type ReactNode,
  type RefObject,
  use,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { type Fold, foldCrumbs, noFold } from "./crumb-fold";
import { IconButton } from "./button";
import { Icon } from "./icon";
import { Menu, MenuContent, MenuLinkItem, MenuTrigger } from "./menu";
import { classes, type PartProps, usePart } from "./part";
import { pressClass } from "./press";
import { type Step, together, watchSize } from "./together";
import { Tooltip } from "./tooltip";
import { type UiTexts, useUiText } from "./ui-text";
import { useJoinedRef } from "./use-joined-ref";
import "./breadcrumb.css";

const texts: UiTexts<"label" | "more"> = {
  ja: { label: "パンくずリスト", more: "省略された階層を表示" },
  zh: { label: "面包屑导航", more: "显示其余层级" },
  "zh-Hant": { label: "麵包屑導覽", more: "顯示其餘層級" },
  ko: { label: "현재 위치", more: "숨겨진 경로 보기" },
  fr: { label: "Fil d’Ariane", more: "Afficher les niveaux masqués" },
  en: { label: "Breadcrumb", more: "Show hidden levels" },
};

interface Place {
  readonly index: number;
  readonly isFolded: boolean;
  // The same pieces stand in the menu once more, which shows those that are folded.
  readonly isMenu: boolean;
  // How many folded levels lie above it.
  readonly depth: number;
}

const PlaceContext = createContext<Place>({
  index: 0,
  isFolded: false,
  isMenu: false,
  depth: 0,
});

export interface BreadcrumbProps extends ComponentProps<"nav"> {
  /** Overrides the default accessible name for the breadcrumb navigation. */
  readonly label?: string;
}

export function Breadcrumb({ label, className, ...rest }: BreadcrumbProps) {
  const text = useUiText(texts, { label });
  return (
    <nav
      aria-label={text.label}
      className={classes("ui-breadcrumb ui-chrome", className)}
      {...rest}
    />
  );
}

const sameFold = (one: Fold, other: Fold) =>
  one.from === other.from && one.to === other.to;

const leastLast = 96;

// Measured whenever a name changes; in another width only the sum is done anew.
function useFold(list: RefObject<HTMLOListElement | null>): Fold {
  const [fold, setFold] = useState(noFold);
  useLayoutEffect(() => {
    const own = list.current;
    if (own === null) return undefined;
    let widths: readonly number[] = [];
    let more = 0;
    let gap = 0;
    const decide = () => {
      if (own.clientWidth === 0) return;
      const room = own.getBoundingClientRect().width + 0.5;
      const next = foldCrumbs({ widths, more, gap, room, leastLast });
      setFold((now) => (sameFold(now, next) ? now : next));
    };
    const measure: Step = () => {
      own.setAttribute("data-measuring", "");
      return () => {
        const items = [...own.children].filter(
          (item) => !item.matches("[data-more]"),
        );
        widths = items.map((item) => item.getBoundingClientRect().width);
        more =
          own.querySelector(":scope > [data-more]")?.getBoundingClientRect()
            .width ?? 0;
        gap = Number.parseFloat(getComputedStyle(own).columnGap) || 0;
        return () => {
          own.removeAttribute("data-measuring");
          const wish = widths.reduce((sum, width) => sum + width + gap, -gap);
          own.parentElement?.style.setProperty("--crumbs-wish", `${wish}px`);
          decide();
          return undefined;
        };
      };
    };
    const measureNow = () => together([measure]);
    const size = watchSize(() => {
      decide();
      return undefined;
    });
    const names = new MutationObserver(measureNow);
    measureNow();
    size.observe(own);
    names.observe(own, { childList: true, characterData: true, subtree: true });
    const { fonts } = own.ownerDocument;
    fonts.addEventListener("loadingdone", measureNow);
    return () => {
      size.disconnect();
      names.disconnect();
      fonts.removeEventListener("loadingdone", measureNow);
    };
  }, [list]);
  return fold;
}

export interface BreadcrumbListProps extends ComponentProps<"ol"> {
  /** The accessible name of the button that expands collapsed breadcrumb items. Read by screen readers. */
  readonly moreLabel?: string;
}

// The pieces of the path from the outermost to the page itself. What does not fit folds in the middle into a menu.
export function BreadcrumbList({
  moreLabel,
  className,
  children,
  ref,
  ...rest
}: BreadcrumbListProps) {
  const list = useRef<HTMLOListElement>(null);
  const { from, to } = useFold(list);
  const text = useUiText(texts, { more: moreLabel });
  const items = Children.toArray(children).filter((item) =>
    isValidElement(item),
  );
  const placed = (isMenu: boolean): readonly ReactNode[] =>
    items.map((item, index) => {
      const isFolded = index >= from && index < to;
      const place = { index, isFolded, isMenu, depth: index - from };
      return (
        <PlaceContext key={item.key} value={place}>
          {item}
        </PlaceContext>
      );
    });
  const pieces = placed(false);
  return (
    <ol
      ref={useJoinedRef(list, ref)}
      className={classes("ui-breadcrumb__list", className)}
      {...rest}
    >
      {pieces.slice(0, Math.max(from, 1))}
      <li
        data-more
        className="ui-breadcrumb__item"
        data-folded={to === from || undefined}
        data-first={from === 0 || undefined}
      >
        <Arrow />
        <Menu>
          <MenuTrigger
            render={
              <IconButton label={text.more} tone="plain" size="compact">
                <Icon icon={Ellipsis} />
              </IconButton>
            }
          />
          <MenuContent align="start" label={text.more}>
            {placed(true)}
          </MenuContent>
        </Menu>
      </li>
      {pieces.slice(Math.max(from, 1))}
    </ol>
  );
}

const Arrow = () => (
  <Icon icon={ChevronRight} size={14} className="ui-breadcrumb__arrow" />
);

// One level. The arrow before it comes by itself.
export function BreadcrumbItem({
  className,
  children,
  ...rest
}: ComponentProps<"li">) {
  const { index, isFolded, isMenu } = use(PlaceContext);
  if (isMenu) return isFolded ? children : null;
  return (
    <li
      className={classes("ui-breadcrumb__item", className)}
      data-first={index === 0 || undefined}
      data-folded={isFolded || undefined}
      {...rest}
    >
      <Arrow />
      {children}
    </li>
  );
}

export type BreadcrumbLinkProps = PartProps<"a">;

export function BreadcrumbLink(props: BreadcrumbLinkProps) {
  const { isMenu } = use(PlaceContext);
  return isMenu ? <FoldedLink {...props} /> : <CrumbLink {...props} />;
}

const CrumbLink = (props: BreadcrumbLinkProps) =>
  usePart(
    "a",
    `ui-breadcrumb__name ui-breadcrumb__link ui-hover-fade ${pressClass}`,
    props,
  );

// Each level stands a step further in than the one above it.
function FoldedLink({ style, ...rest }: BreadcrumbLinkProps) {
  const { depth } = use(PlaceContext);
  return (
    <MenuLinkItem
      closeOnClick
      style={{ "--crumb-depth": Math.min(depth, 6), ...style } as CSSProperties}
      {...rest}
      className={classes("ui-breadcrumb__folded", rest.className)}
    />
  );
}

export type BreadcrumbPageProps = ComponentProps<"span">;

// The page one is on: no link, and the one name that is cut where there is no room.
export function BreadcrumbPage({
  className,
  children,
  onPointerEnter,
  ...rest
}: BreadcrumbPageProps) {
  const [isCut, setIsCut] = useState(false);
  return (
    <Tooltip label={children} disabled={!isCut}>
      <span
        aria-current="page"
        className={classes(
          "ui-breadcrumb__name ui-breadcrumb__page ui-content",
          className,
        )}
        onPointerEnter={(event) => {
          const { scrollWidth, clientWidth } = event.currentTarget;
          setIsCut(scrollWidth > clientWidth);
          onPointerEnter?.(event);
        }}
        {...rest}
      >
        {children}
      </span>
    </Tooltip>
  );
}
