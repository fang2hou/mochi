"use client";

import type { Popover } from "@base-ui/react/popover";
import {
  createContext,
  type ReactNode,
  type Ref,
  type RefCallback,
  type RefObject,
  use,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { watchPresses } from "./press";
import { useJoinedRef } from "./use-joined-ref";

export type PortalContainer = HTMLElement | ShadowRoot;

type Positioned = Popover.Positioner.Props;

// Where a popup stands beside what it hangs on, the same for menus and popovers.
export interface PopupPlacement {
  /** The side it opens on. Where it has no room there, it takes the other one. */
  readonly side?: Positioned["side"];
  /** The edge of the trigger it lines up with, or its middle. */
  readonly align?: Positioned["align"];
  /** The distance to the trigger, in pixels. */
  readonly sideOffset?: Positioned["sideOffset"];
  /** Moves it along the edge of the trigger, in pixels. */
  readonly alignOffset?: Positioned["alignOffset"];
  /** What it hangs on instead of the trigger: an element, its ref or a place such as one in a text. */
  readonly anchor?: Positioned["anchor"];
  /** The room it keeps to the edge of the window, in pixels. */
  readonly collisionPadding?: Positioned["collisionPadding"];
  /** The area it stays in, such as an element. Without it that is what cuts it off, mostly the window. */
  readonly collisionBoundary?: Positioned["collisionBoundary"];
  /** What it does without room on its side: `flip` to the other side, `shift` along the edge, or `none`. */
  readonly collisionAvoidance?: Positioned["collisionAvoidance"];
  /** Keeps it in view once the trigger has been scrolled away. */
  readonly sticky?: Positioned["sticky"];
}

interface Host {
  // Null where nothing opens.
  readonly container: PortalContainer | null | undefined;
  readonly track: (element: Element | null) => void;
  readonly trigger?: RefObject<Element | null>;
}

const ignore = () => undefined;

const HostContext = createContext<Host>({
  container: undefined,
  track: ignore,
});

// The body of the element's document when that is another one than ours, such as a Document Picture-in-Picture window.
export function foreignBody(
  element: Element | null | undefined,
): HTMLElement | undefined {
  const owner = element?.ownerDocument;
  return owner === undefined || owner === document ? undefined : owner.body;
}

interface PortalHostProps {
  /** Where every overlay inside opens, such as the body of another window. With `null` none opens. */
  readonly container: PortalContainer | null | undefined;
  /** The tree whose overlays open there. */
  readonly children: ReactNode;
}

// Around a tree that renders into another window: every overlay inside opens there.
export function PortalHost({ container, children }: PortalHostProps) {
  const host = useMemo(
    () => ({ container: container ?? undefined, track: ignore }),
    [container],
  );
  useEffect(() => {
    const page = container?.ownerDocument;
    if (page !== undefined && page !== document) watchPresses(page);
  }, [container]);
  return <HostContext value={host}>{children}</HostContext>;
}

const closedHost: Host = { container: null, track: ignore };

// Around a tree that only shows how something looks, such as a small picture of a page: no overlay inside opens,
// whatever its `open` says, so nothing leaves the picture, takes the focus or holds the scrolling.
export function DisableOverlays({
  children,
}: {
  /** The tree in which no overlay opens, such as a small picture of a page. */
  readonly children: ReactNode;
}) {
  return <HostContext value={closedHost}>{children}</HostContext>;
}

// For the root of what covers the page: it holds the scrolling as soon as it is open, even without a popup.
export function useOverlaysDisabled(): { readonly open?: false } {
  return use(HostContext).container === null ? { open: false } : {};
}

// Around one overlay: its portal follows the document its trigger is in.
export function TriggerHost({
  children,
}: {
  /** The overlay whose portal follows the document of its trigger. */
  readonly children: ReactNode;
}) {
  const inherited = use(HostContext).container;
  const [found, setFound] = useState<HTMLElement>();
  const trigger = useRef<Element | null>(null);
  const track = useCallback((element: Element | null) => {
    trigger.current = element;
    if (element !== null) setFound(foreignBody(element));
  }, []);
  const host = useMemo(
    () => ({ container: found ?? inherited, track, trigger }),
    [found, inherited, track],
  );
  return <HostContext value={host}>{children}</HostContext>;
}

export function useTriggerRef<Target extends Element>(
  ref: Ref<Target> | undefined,
): RefCallback<Target> {
  return useJoinedRef(use(HostContext).track, ref);
}

interface Placed {
  readonly contextElement?: Element | undefined;
}
type Place = Element | Placed | null;
type Anchor = Place | RefObject<Place>;

// An element, or a place such as one in a text, however the app gives it.
export function placeOf(anchor: Anchor | (() => Anchor) | undefined): Place {
  const found = typeof anchor === "function" ? anchor() : anchor;
  return (found && "current" in found ? found.current : found) ?? null;
}

export function elementOf(
  anchor: Anchor | (() => Anchor) | undefined,
): Element | undefined {
  const place = placeOf(anchor);
  if (!place) return undefined;
  return "nodeType" in place ? place : place.contextElement;
}

const themeAround = (element: Element) =>
  [...(element.closest('[class*="ui-theme-"]')?.classList ?? [])].find((name) =>
    name.startsWith("ui-theme-"),
  );

// A popup is drawn on the light or dark side and in the theme of what it hangs on, though its portal lies elsewhere on
// the page. Where both agree it takes no class, so an open popup turns with the page.
export function usePopupSide(
  anchor?: Anchor | (() => Anchor),
): readonly [classes: string | undefined, hold: RefCallback<HTMLElement>] {
  const { trigger } = use(HostContext);
  const [classes, setClasses] = useState<string>();
  const latest = useRef(anchor);
  useLayoutEffect(() => {
    latest.current = anchor;
  });
  const hold = useCallback(
    (popup: HTMLElement | null) => {
      const origin = trigger?.current ?? elementOf(latest.current);
      if (!popup?.parentElement || !origin?.isConnected) return;
      const { colorScheme } = getComputedStyle(origin);
      const around = getComputedStyle(popup.parentElement).colorScheme;
      const side =
        colorScheme !== around && /^(?:light|dark)$/.test(colorScheme)
          ? colorScheme
          : undefined;
      const theme = themeAround(origin);
      const other =
        theme === themeAround(popup.parentElement) ? undefined : theme;
      setClasses([side, other].filter(Boolean).join(" ") || undefined);
    },
    [trigger],
  );
  return [classes, hold];
}

// The first control of a dialog is often the button that closes it, and a browser that marks the focus after a press
// would ring that button and show its tooltip. The popup takes the focus itself, and Tab goes on from there.
export function usePopupFocus<Target extends HTMLElement>(
  ref: Ref<Target> | undefined,
): readonly [hold: RefCallback<Target>, popup: RefObject<Target | null>] {
  const popup = useRef<Target | null>(null);
  return [useJoinedRef(popup, ref), popup];
}

// Undefined leaves the choice to Base UI: the portal of the overlay around it, or the body. With null it draws nothing.
export function usePortalContainer(
  explicit?: PortalContainer | null,
): PortalContainer | null | undefined {
  const { container } = use(HostContext);
  return container === null ? null : (explicit ?? container);
}
