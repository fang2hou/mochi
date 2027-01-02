"use client";

import { NavigationMenu as Base } from "@base-ui/react/navigation-menu";
import { ChevronDown, type LucideIcon, Menu as MenuIcon } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type CSSProperties,
  type ReactNode,
  type RefObject,
  use,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { IconButton } from "./button";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./collapsible";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer";
import { viewportMargin } from "./floating-placement";
import { Icon } from "./icon";
import { classes, type PartProps, usePart } from "./part";
import { usePopupSide, usePortalContainer } from "./portal-host";
import { popMotion } from "./presence";
import { pressClass } from "./press";
import { watchSize } from "./together";
import { type UiTexts, useUiLocale, useUiText } from "./ui-text";
import "./navigation-menu.css";

const texts: UiTexts<"label" | "open" | "title"> = {
  ja: {
    label: "メインナビゲーション",
    open: "メニューを開く",
    title: "メニュー",
  },
  zh: { label: "主导航", open: "打开菜单", title: "菜单" },
  "zh-Hant": { label: "主導覽", open: "開啟選單", title: "選單" },
  ko: { label: "주 내비게이션", open: "메뉴 열기", title: "메뉴" },
  fr: { label: "Navigation principale", open: "Ouvrir le menu", title: "Menu" },
  en: { label: "Main navigation", open: "Open menu", title: "Menu" },
};

type Styled<Props> = Omit<Props, "className"> & {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
};

interface Form {
  // In a drawer, where the row has no room.
  readonly isFolded: boolean;
  readonly onGone: () => void;
}

const FormContext = createContext<Form>({
  isFolded: false,
  onGone: () => undefined,
});
const PanelContext = createContext(false);

// The row folds when its names do not fit, and opens again once there is room for them.
function useFolded(place: RefObject<HTMLElement | null>, locale: string) {
  const [isFolded, setFolded] = useState(false);
  const wish = useRef(0);
  const spoken = useRef(locale);
  useLayoutEffect(() => {
    const own = place.current;
    if (own === null) return undefined;
    if (spoken.current !== locale) {
      spoken.current = locale;
      wish.current = 0;
      setFolded(false);
    }
    const size = watchSize(() => {
      const room = own.clientWidth;
      const list = own.querySelector(".ui-navigation-menu__list");
      if (list !== null) wish.current = list.scrollWidth;
      return () => {
        if (room > 0) setFolded(wish.current > room + 1);
        return undefined;
      };
    });
    size.observe(own);
    const list = own.querySelector(".ui-navigation-menu__list");
    if (list !== null) size.observe(list);
    return size.disconnect;
  }, [place, locale, isFolded]);
  return isFolded;
}

export interface NavigationMenuProps extends Styled<
  Omit<Base.Root.Props<string>, "render" | "style">
> {
  /** The accessible name of the navigation landmark. */
  readonly label?: string;
  /** Overrides the default label of the button that opens the overflow drawer on narrow viewports. */
  readonly openLabel?: string;
  /** Overrides the default text for the overflow drawer title. */
  readonly drawerTitle?: string;
  /** Which edge of the trigger the dropdown panel aligns with. */
  readonly align?: Base.Positioner.Props["align"];
  /** Inline styles applied to the root element. */
  readonly style?: CSSProperties;
}

// The head of a site. All panels are one that goes to its next place and takes the next size; where the names have no
// room, the same items stand in a drawer.
export function NavigationMenu({
  label,
  openLabel,
  drawerTitle,
  align = "start",
  className,
  style,
  children,
  ...rest
}: NavigationMenuProps) {
  const text = useUiText(texts, { label, open: openLabel, title: drawerTitle });
  const place = useRef<HTMLDivElement>(null);
  const isFolded = useFolded(place, useUiLocale());
  const [isOpen, setOpen] = useState(false);
  const form = useMemo(
    () => ({ isFolded, onGone: () => setOpen(false) }),
    [isFolded],
  );
  return (
    <div
      ref={place}
      className={classes("ui-navigation-menu ui-chrome", className)}
      data-folded={isFolded || undefined}
      style={style}
    >
      <FormContext value={form}>
        {isFolded ? (
          <Drawer open={isOpen} onOpenChange={setOpen}>
            <DrawerTrigger
              render={
                <IconButton label={text.open} tone="plain">
                  <Icon icon={MenuIcon} size={20} />
                </IconButton>
              }
            />
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>{text.title}</DrawerTitle>
                <DrawerClose />
              </DrawerHeader>
              <DrawerBody>
                <nav aria-label={text.label}>{children}</nav>
              </DrawerBody>
            </DrawerContent>
          </Drawer>
        ) : (
          <Base.Root<string> aria-label={text.label} {...rest}>
            {children}
            <Panel align={align} place={place} />
          </Base.Root>
        )}
      </FormContext>
    </div>
  );
}

interface PanelProps {
  readonly align: Base.Positioner.Props["align"];
  readonly place: RefObject<HTMLElement | null>;
}

function Panel({ align, place }: PanelProps) {
  const [drawnOn, hold] = usePopupSide(place);
  return (
    <Base.Portal container={usePortalContainer()}>
      <Base.Positioner
        ref={hold}
        className={classes("ui-navigation-menu__positioner", drawnOn)}
        align={align}
        sideOffset={8}
        collisionPadding={viewportMargin}
        collisionAvoidance={{ side: "none" }}
      >
        <Base.Popup
          className={classes("ui-navigation-menu__popup ui-chrome", popMotion)}
        >
          <Base.Viewport className="ui-navigation-menu__viewport" />
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  );
}

export function NavigationMenuList({
  className,
  ...rest
}: Styled<ComponentProps<"ul">>) {
  const { isFolded } = use(FormContext);
  return isFolded ? (
    <ul className={classes("ui-navigation-menu__folds", className)} {...rest} />
  ) : (
    <Base.List
      className={classes("ui-navigation-menu__list", className)}
      {...rest}
    />
  );
}

export interface NavigationMenuItemProps extends Styled<ComponentProps<"li">> {
  /** Unique item identifier used to control the open item via the menu's `value`. */
  readonly value?: string;
}

// A `NavigationMenuLink`, or a `NavigationMenuTrigger` with its `NavigationMenuContent`.
export function NavigationMenuItem({
  value,
  className,
  ...rest
}: NavigationMenuItemProps) {
  const { isFolded } = use(FormContext);
  return isFolded ? (
    <Collapsible
      render={<li />}
      className={className}
      {...(rest as ComponentProps<typeof Collapsible>)}
    />
  ) : (
    <Base.Item value={value} className={className} {...rest} />
  );
}

export type NavigationMenuTriggerProps = Styled<ComponentProps<"button">>;

export function NavigationMenuTrigger({
  className,
  children,
  ...rest
}: NavigationMenuTriggerProps) {
  const { isFolded } = use(FormContext);
  const inside = (
    <>
      {children}
      <Icon icon={ChevronDown} className="ui-navigation-menu__chevron" />
    </>
  );
  return isFolded ? (
    <CollapsibleTrigger
      render={
        <button
          type="button"
          className={classes("ui-navigation-menu__fold", pressClass, className)}
          {...rest}
        >
          {inside}
        </button>
      }
    />
  ) : (
    <Base.Trigger
      className={classes(
        "ui-navigation-menu__name ui-neighbour",
        pressClass,
        className,
      )}
      {...rest}
    >
      {inside}
    </Base.Trigger>
  );
}

export interface NavigationMenuContentProps extends Styled<
  ComponentProps<"div">
> {
  /** Number of link columns in the desktop panel; the mobile drawer always uses a single column. */
  readonly columns?: number;
}

export function NavigationMenuContent({
  columns = 1,
  className,
  style,
  children,
  ...rest
}: NavigationMenuContentProps) {
  const { isFolded } = use(FormContext);
  const inside = <PanelContext value>{children}</PanelContext>;
  return isFolded ? (
    <CollapsiblePanel>
      <div
        className={classes(
          "ui-navigation-menu__links ui-even-signs",
          className,
        )}
      >
        {inside}
      </div>
    </CollapsiblePanel>
  ) : (
    <Base.Content
      className={classes(
        "ui-navigation-menu__links ui-navigation-menu__content ui-even-signs",
        className,
      )}
      style={{ "--navigation-columns": columns, ...style } as CSSProperties}
      {...rest}
    >
      {inside}
    </Base.Content>
  );
}

export interface NavigationMenuLinkProps extends PartProps<"a"> {
  /** Marks the link matching the current page. */
  readonly active?: boolean;
  /** Closes the dropdown panel or drawer when the link is clicked. */
  readonly closeOnClick?: boolean;
  /** Icon displayed before the link label. */
  readonly icon?: LucideIcon;
  /** Secondary description line shown below the link label inside a panel. */
  readonly description?: ReactNode;
}

const FoldedLink = (props: PartProps<"a">) => usePart("a", "", props);

// In the row it is a name among the others, in a panel a line with its icon and what one finds there.
export function NavigationMenuLink({
  icon,
  description,
  active = false,
  closeOnClick = true,
  className,
  children,
  onClick,
  ...rest
}: NavigationMenuLinkProps) {
  const { isFolded, onGone } = use(FormContext);
  const isInPanel = use(PanelContext);
  const look = isInPanel
    ? classes("ui-navigation-menu__link ui-picture-row", pressClass)
    : isFolded
      ? classes("ui-navigation-menu__fold", pressClass)
      : classes("ui-navigation-menu__name", pressClass);
  const names = classes(look, "ui-neighbour", className);
  const inside = isInPanel ? (
    <>
      {icon !== undefined && (
        <Icon
          icon={icon}
          size={20}
          sign={description !== undefined}
          className="ui-sign-room"
        />
      )}
      <span className="ui-navigation-menu__text ui-ink-box">
        <span className="ui-navigation-menu__title">{children}</span>
        {description !== undefined && (
          <span className="ui-navigation-menu__description">{description}</span>
        )}
      </span>
    </>
  ) : (
    children
  );
  return isFolded ? (
    <FoldedLink
      aria-current={active ? "page" : undefined}
      className={names}
      onClick={(event) => {
        onClick?.(event);
        if (closeOnClick) onGone();
      }}
      {...rest}
    >
      {inside}
    </FoldedLink>
  ) : (
    <Base.Link
      active={active}
      closeOnClick={closeOnClick}
      className={names}
      onClick={onClick}
      {...rest}
    >
      {inside}
    </Base.Link>
  );
}
