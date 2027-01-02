"use client";

import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type {
  ComponentProps,
  CSSProperties,
  ReactElement,
  ReactNode,
} from "react";
import { viewportMargin } from "./floating-placement";
import {
  type PortalContainer,
  TriggerHost,
  usePopupSide,
  usePortalContainer,
  useTriggerRef,
} from "./portal-host";
import "./tooltip.css";
import { classes } from "./part";

const hoverDelay = 400;

export type TooltipProviderProps = Readonly<
  ComponentProps<typeof BaseTooltip.Provider>
>;

// Around a row of buttons: once one tooltip has shown, its neighbours answer without the wait.
export function TooltipProvider({
  delay = hoverDelay,
  ...rest
}: TooltipProviderProps) {
  return <BaseTooltip.Provider delay={delay} {...rest} />;
}

export type TooltipRootProps = Readonly<
  ComponentProps<typeof BaseTooltip.Root>
>;

export function TooltipRoot(props: TooltipRootProps) {
  return (
    <TriggerHost>
      <BaseTooltip.Root {...props} />
    </TriggerHost>
  );
}

export type TooltipTriggerProps = Readonly<
  Omit<ComponentProps<typeof BaseTooltip.Trigger>, "className">
> & {
  /** Adds classes to its outermost element. */
  readonly className?: string;
};

export function TooltipTrigger({
  ref,
  delay = hoverDelay,
  ...rest
}: TooltipTriggerProps) {
  return (
    <BaseTooltip.Trigger ref={useTriggerRef(ref)} delay={delay} {...rest} />
  );
}

type PositionerProps = ComponentProps<typeof BaseTooltip.Positioner>;

export type TooltipSide = NonNullable<PositionerProps["side"]>;
export type TooltipAlign = NonNullable<PositionerProps["align"]>;

export type TooltipContentProps = Readonly<
  Omit<ComponentProps<typeof BaseTooltip.Popup>, "className">
> & {
  /** Adds classes to its outermost element. */
  readonly className?: string;
  /** The side it opens on. Where it has no room there, it takes the other one. */
  readonly side?: TooltipSide;
  /** The edge of the trigger it lines up with, or its middle. */
  readonly align?: TooltipAlign;
  /** The distance to the trigger, in pixels. */
  readonly sideOffset?: PositionerProps["sideOffset"];
  /** Moves it along the edge of the trigger, in pixels. */
  readonly alignOffset?: PositionerProps["alignOffset"];
  /** What it hangs on instead of the trigger: an element, its ref or a place such as one in a text. */
  readonly anchor?: PositionerProps["anchor"];
  /** Where it is put in the page, such as a shadow root. Without it that is the end of the body. */
  readonly container?: PortalContainer | null;
};

export function TooltipContent({
  className,
  side = "bottom",
  align = "center",
  sideOffset = 8,
  alignOffset,
  anchor,
  container,
  ...rest
}: TooltipContentProps) {
  const [drawnOn, hold] = usePopupSide(anchor);
  return (
    <BaseTooltip.Portal container={usePortalContainer(container)}>
      <BaseTooltip.Positioner
        ref={hold}
        className={classes("ui-tooltip__positioner", drawnOn)}
        positionMethod="fixed"
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        anchor={anchor}
        collisionPadding={viewportMargin}
      >
        <BaseTooltip.Popup
          className={classes("ui-tooltip ui-chrome", className)}
          {...rest}
        />
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  );
}

export function TooltipShortcut({
  className,
  ...rest
}: Readonly<ComponentProps<"span">>) {
  return (
    <span className={classes("ui-tooltip__shortcut", className)} {...rest} />
  );
}

export interface TooltipProps {
  /** The text in the tooltip. */
  readonly label: ReactNode;
  /** The element the tooltip describes. It becomes the trigger and keeps its own props. */
  readonly children: ReactElement<Record<string, unknown>>;
  /** The keys that do the same, after the text. */
  readonly shortcut?: ReactNode;
  /** The side it opens on. Where it has no room there, it takes the other one. */
  readonly side?: TooltipSide;
  /** The edge of the trigger it lines up with, or its middle. */
  readonly align?: TooltipAlign;
  /** How long the pointer rests before it shows, in milliseconds. */
  readonly delay?: number;
  /** Shows no tooltip, such as while the same words are in view. */
  readonly disabled?: boolean;
  /** Opens and closes it from outside. Change it in `onOpenChange`. */
  readonly open?: boolean;
  /** Lets it start open; from then on it opens and closes by itself. */
  readonly defaultOpen?: boolean;
  /** Called with the new state when it opens or closes. */
  readonly onOpenChange?: TooltipRootProps["onOpenChange"];
  /** Adds classes to its outermost element. */
  readonly className?: string;
  /** Inline styles for its outermost element. */
  readonly style?: CSSProperties;
  /** Where it is put in the page, such as a shadow root. Without it that is the end of the body. */
  readonly container?: PortalContainer | null;
}

export function Tooltip({
  label,
  children,
  shortcut,
  side,
  align,
  delay,
  disabled,
  open,
  defaultOpen,
  onOpenChange,
  className,
  style,
  container,
}: TooltipProps) {
  return (
    <TooltipRoot
      disabled={disabled}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    >
      <TooltipTrigger delay={delay} render={children} />
      <TooltipContent
        side={side}
        align={align}
        className={className}
        style={style}
        container={container}
      >
        {label}
        {shortcut === undefined ? null : (
          <TooltipShortcut>{shortcut}</TooltipShortcut>
        )}
      </TooltipContent>
    </TooltipRoot>
  );
}
