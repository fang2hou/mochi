"use client";

import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import type { ComponentProps } from "react";
import { viewportMargin } from "./floating-placement";
import {
  type PortalContainer,
  TriggerHost,
  usePopupSide,
  usePortalContainer,
  useTriggerRef,
  type PopupPlacement,
} from "./portal-host";
import { popMotion } from "./presence";

// The rows are those of the menu: MenuItem, MenuSeparator, MenuRadioGroup, MenuSub and the rest.
export {
  MenuCheckboxItem as ContextMenuCheckboxItem,
  MenuGroup as ContextMenuGroup,
  MenuItem as ContextMenuItem,
  MenuGroupLabel as ContextMenuGroupLabel,
  type MenuGroupLabelProps as ContextMenuGroupLabelProps,
  MenuLinkItem as ContextMenuLinkItem,
  MenuRadioGroup as ContextMenuRadioGroup,
  MenuRadioItem as ContextMenuRadioItem,
  MenuSeparator as ContextMenuSeparator,
  MenuShortcut as ContextMenuShortcut,
  MenuSub as ContextMenuSub,
  MenuSubContent as ContextMenuSubContent,
  MenuSubTrigger as ContextMenuSubTrigger,
} from "./menu";
import { classes } from "./part";

export type ContextMenuProps = Readonly<
  ComponentProps<typeof BaseContextMenu.Root>
>;

export function ContextMenu({ children, ...rest }: ContextMenuProps) {
  return (
    <BaseContextMenu.Root {...rest}>
      <TriggerHost>{children}</TriggerHost>
    </BaseContextMenu.Root>
  );
}

export type ContextMenuTriggerProps = Readonly<
  ComponentProps<typeof BaseContextMenu.Trigger>
>;

export function ContextMenuTrigger({ ref, ...rest }: ContextMenuTriggerProps) {
  return <BaseContextMenu.Trigger ref={useTriggerRef(ref)} {...rest} />;
}

export type ContextMenuContentProps = Readonly<
  Omit<ComponentProps<typeof BaseContextMenu.Popup>, "className">
> &
  Omit<PopupPlacement, "sticky"> & {
    /** Adds CSS classes to the root element. */
    readonly className?: string;
    /** Overrides the default accessible name. */
    readonly label?: string;
    /** The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`. */
    readonly container?: PortalContainer;
    /** Adds CSS classes to the outer positioning wrapper element. */
    readonly positionerClassName?: string;
  };

export function ContextMenuContent({
  label,
  container,
  className,
  positionerClassName,
  side,
  align,
  sideOffset,
  alignOffset,
  anchor,
  collisionPadding = viewportMargin,
  collisionBoundary,
  collisionAvoidance,
  ...rest
}: ContextMenuContentProps) {
  const [drawnOn, hold] = usePopupSide(anchor);
  return (
    <BaseContextMenu.Portal container={usePortalContainer(container)}>
      <BaseContextMenu.Positioner
        ref={hold}
        className={classes("ui-menu__positioner", positionerClassName, drawnOn)}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        anchor={anchor}
        collisionPadding={collisionPadding}
        collisionBoundary={collisionBoundary}
        collisionAvoidance={collisionAvoidance}
      >
        <BaseContextMenu.Popup
          aria-label={label}
          className={classes("ui-menu ui-chrome", popMotion, className)}
          {...rest}
        />
      </BaseContextMenu.Positioner>
    </BaseContextMenu.Portal>
  );
}
