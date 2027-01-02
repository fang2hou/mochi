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
  /** Adds CSS classes to the root element. */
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
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** Preferred side of the trigger to open on, flipping automatically when space is insufficient. */
  readonly side?: TooltipSide;
  /** Alignment along the trigger edge, or centered. */
  readonly align?: TooltipAlign;
  /** Gap between the trigger and popup, in pixels. */
  readonly sideOffset?: PositionerProps["sideOffset"];
  /** Shifts the popup along the alignment axis, in pixels. */
  readonly alignOffset?: PositionerProps["alignOffset"];
  /** Custom positioning target overriding the trigger, accepting an element, ref, virtual element, or getter. */
  readonly anchor?: PositionerProps["anchor"];
  /** The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`. */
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
  /** The tooltip content. */
  readonly label: ReactNode;
  /** The target element described by the tooltip, which acts as the trigger while preserving its props. */
  readonly children: ReactElement<Record<string, unknown>>;
  /** Keyboard shortcut displayed beside the label. */
  readonly shortcut?: ReactNode;
  /** Preferred side of the trigger to open on, flipping automatically when space is insufficient. */
  readonly side?: TooltipSide;
  /** Alignment along the trigger edge, or centered. */
  readonly align?: TooltipAlign;
  /** Hover delay before the tooltip opens, in milliseconds. */
  readonly delay?: number;
  /** Suppresses the tooltip, such as when identical text is already visible. */
  readonly disabled?: boolean;
  /** The controlled open state. Update it in `onOpenChange`. */
  readonly open?: boolean;
  /** Opens it initially when uncontrolled. */
  readonly defaultOpen?: boolean;
  /** Called with the next open state when it opens or closes. */
  readonly onOpenChange?: TooltipRootProps["onOpenChange"];
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** Inline styles applied to the root element. */
  readonly style?: CSSProperties;
  /** The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`. */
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
