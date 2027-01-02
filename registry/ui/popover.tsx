"use client";

import { Popover as BasePopover } from "@base-ui/react/popover";
import {
  type ComponentProps,
  createContext,
  type RefObject,
  use,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { viewportMargin } from "./floating-placement";
import "./popover.css";
import {
  elementOf,
  foreignBody,
  placeOf,
  type PortalContainer,
  TriggerHost,
  usePopupSide,
  usePortalContainer,
  useTriggerRef,
  type PopupPlacement,
} from "./portal-host";
import { popMotion } from "./presence";
import { classes } from "./part";
import { useJoinedRef } from "./use-joined-ref";

type Styled<Props> = Readonly<Omit<Props, "className">> & {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
};

type PositionerProps = ComponentProps<typeof BasePopover.Positioner>;
type Anchor = PositionerProps["anchor"];

interface Hold {
  anchor?: Anchor;
  trigger?: Element | null;
  pressedOutside: boolean;
}

const HoldContext = createContext<RefObject<Hold>>({
  current: { pressedOutside: false },
});

const isAlone = ({ anchor, trigger }: Hold) => anchor !== undefined && !trigger;

function anchorElement({ anchor }: Hold): HTMLElement | undefined {
  const place = placeOf(anchor);
  return place !== null && "nodeType" in place
    ? (place as HTMLElement)
    : undefined;
}

export interface PopoverProps extends Readonly<
  ComponentProps<typeof BasePopover.Root>
> {
  /** Prevents outside clicks from closing the popover so typed input is not lost. */
  readonly disablePointerDismissal?: boolean;
}

// Without a trigger the app says when it is open and gives `PopoverContent` what it hangs on as `anchor`: an element, or
// a virtual one for a place in a text. The focus then stays where it is as it opens, leaving does not close it, and it
// goes to the anchor as it closes.
export function Popover({
  disablePointerDismissal = false,
  onOpenChange,
  ...rest
}: PopoverProps) {
  const hold = useRef<Hold>({ pressedOutside: false });
  const { open } = rest;
  useEffect(() => {
    if (open === true) hold.current.pressedOutside = false;
  }, [open]);
  return (
    <HoldContext value={hold}>
      <TriggerHost>
        <BasePopover.Root
          {...rest}
          onOpenChange={(next, details) => {
            const { reason, event } = details;
            const isOutside = !next && reason === "outside-press";
            const alone = isAlone(hold.current);
            const isOnAnchor =
              alone &&
              anchorElement(hold.current)?.contains(event.target as Node);
            if (
              (isOutside && (disablePointerDismissal || isOnAnchor)) ||
              (!next && alone && reason === "focus-out")
            ) {
              details.cancel();
              return;
            }
            hold.current.pressedOutside = isOutside;
            onOpenChange?.(next, details);
          }}
        />
      </TriggerHost>
    </HoldContext>
  );
}

export type PopoverTriggerProps = Readonly<
  ComponentProps<typeof BasePopover.Trigger>
>;

export function PopoverTrigger({ ref, ...rest }: PopoverTriggerProps) {
  const hold = use(HoldContext);
  const keep = useCallback(
    (element: Element | null) => {
      hold.current.trigger = element;
    },
    [hold],
  );
  return (
    <BasePopover.Trigger
      ref={useJoinedRef(keep, useTriggerRef(ref))}
      {...rest}
    />
  );
}

type Side = NonNullable<PositionerProps["side"]>;

const sides: readonly string[] = [
  "top",
  "bottom",
  "left",
  "right",
  "inline-start",
  "inline-end",
];

const isSide = (value: string | undefined): value is Side =>
  value !== undefined && sides.includes(value);

type Placing = PopupPlacement & {
  /** Locks the popover to its initial placement side. Use it when content height changes dynamically while open. */
  readonly lockSide?: boolean;
  /** Adds CSS classes to the outer positioning wrapper element. */
  readonly positionerClassName?: string;
};

function Positioner({
  lockSide = false,
  side,
  collisionAvoidance,
  positionerClassName,
  sideOffset = 6,
  collisionPadding = viewportMargin,
  anchor,
  ...rest
}: Placing & Pick<PositionerProps, "children">) {
  const positioner = useRef<HTMLDivElement>(null);
  const [drawnOn, takeSide] = usePopupSide(anchor);
  const hold = useCallback(
    (element: HTMLDivElement | null) => {
      positioner.current = element;
      takeSide(element);
    },
    [takeSide],
  );
  const [held, setHeld] = useState<Side>();
  useEffect(() => {
    if (!lockSide) return undefined;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        const placed = positioner.current?.dataset["side"];
        if (isSide(placed)) setHeld(placed);
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [lockSide]);
  return (
    <BasePopover.Positioner
      ref={hold}
      anchor={anchor}
      className={classes(
        "ui-popover__positioner",
        positionerClassName,
        drawnOn,
      )}
      positionMethod="fixed"
      side={held ?? side}
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      collisionAvoidance={
        held === undefined
          ? collisionAvoidance
          : { side: "none", align: "shift", fallbackAxisSide: "none" }
      }
      {...rest}
    />
  );
}

export type PopoverContentProps = Styled<
  ComponentProps<typeof BasePopover.Popup>
> &
  Placing & {
    /** The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`. */
    readonly container?: PortalContainer;
    /** Keeps the content mounted in the DOM while closed so typed input is preserved. */
    readonly keepMounted?: boolean;
    /** Adds inner padding for text and form controls. By default, items span nearly edge-to-edge like a menu. */
    readonly padded?: boolean;
  };

// Inside a native modal dialog everything outside it is inert, so the popup joins the dialog of its anchor.
const hostOf = (anchor: Element | undefined): PortalContainer | undefined =>
  anchor?.closest<HTMLElement>("dialog[open]") ?? foreignBody(anchor);

export function PopoverContent({
  className,
  container,
  keepMounted,
  padded = false,
  anchor,
  side,
  align,
  sideOffset,
  alignOffset,
  collisionAvoidance,
  collisionBoundary,
  collisionPadding,
  sticky,
  lockSide,
  positionerClassName,
  initialFocus,
  finalFocus,
  ...rest
}: PopoverContentProps) {
  const hold = use(HoldContext);
  useLayoutEffect(() => {
    hold.current.anchor = anchor;
  });
  return (
    <BasePopover.Portal
      container={usePortalContainer(container ?? hostOf(elementOf(anchor)))}
      keepMounted={keepMounted}
    >
      <Positioner
        anchor={anchor}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionAvoidance={collisionAvoidance}
        collisionBoundary={collisionBoundary}
        collisionPadding={collisionPadding}
        sticky={sticky}
        lockSide={lockSide}
        positionerClassName={positionerClassName}
      >
        <BasePopover.Popup
          className={classes(
            "ui-popover",
            padded && "ui-popover--padded",
            popMotion,
            className,
          )}
          initialFocus={
            initialFocus ??
            (anchor === undefined ? undefined : () => !isAlone(hold.current))
          }
          finalFocus={
            finalFocus ??
            (anchor === undefined
              ? undefined
              : () =>
                  !isAlone(hold.current) ||
                  (!hold.current.pressedOutside &&
                    (anchorElement(hold.current) ?? true)))
          }
          {...rest}
        />
      </Positioner>
    </BasePopover.Portal>
  );
}

export type PopoverTitleProps = Styled<
  ComponentProps<typeof BasePopover.Title>
>;

export function PopoverTitle({ className, ...rest }: PopoverTitleProps) {
  return (
    <BasePopover.Title
      className={classes("ui-popover__title", className)}
      {...rest}
    />
  );
}

export type PopoverDescriptionProps = Styled<
  ComponentProps<typeof BasePopover.Description>
>;

export function PopoverDescription({
  className,
  ...rest
}: PopoverDescriptionProps) {
  return (
    <BasePopover.Description
      className={classes("ui-popover__description", className)}
      {...rest}
    />
  );
}

export type PopoverCloseProps = Readonly<
  ComponentProps<typeof BasePopover.Close>
>;

// Closes on press; give it a look with `render={<Button tone="ghost" />}`.
export function PopoverClose(props: PopoverCloseProps) {
  return <BasePopover.Close {...props} />;
}
