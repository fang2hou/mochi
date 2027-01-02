"use client";

import { Menubar as BaseMenubar } from "@base-ui/react/menubar";
import type { ComponentProps } from "react";
import {
  InMenubarContext,
  Menu,
  MenuContent,
  type MenuContentProps,
  type MenuProps,
  MenuTrigger,
  type MenuTriggerProps,
} from "./menu";
import { classes } from "./part";
import { pressClass } from "./press";
import "./menubar.css";

// The rows are those of the menu.
export {
  MenuCheckboxItem as MenubarCheckboxItem,
  MenuGroup as MenubarGroup,
  MenuItem as MenubarItem,
  MenuGroupLabel as MenubarGroupLabel,
  type MenuGroupLabelProps as MenubarGroupLabelProps,
  MenuLinkItem as MenubarLinkItem,
  MenuRadioGroup as MenubarRadioGroup,
  MenuRadioItem as MenubarRadioItem,
  MenuSeparator as MenubarSeparator,
  MenuShortcut as MenubarShortcut,
  MenuSub as MenubarSub,
  MenuSubContent as MenubarSubContent,
  MenuSubTrigger as MenubarSubTrigger,
} from "./menu";

export type MenubarProps = Readonly<
  Omit<ComponentProps<typeof BaseMenubar>, "className">
> & {
  /** Adds classes to its outermost element. */
  readonly className?: string;
};

// The commands of an app in a row of menus. While one is open, the pointer and the arrow keys open its neighbour.
export function Menubar({ modal = false, className, ...rest }: MenubarProps) {
  return (
    <BaseMenubar
      modal={modal}
      className={classes("ui-menubar ui-chrome", className)}
      {...rest}
    />
  );
}

export type MenubarMenuProps = MenuProps;

export function MenubarMenu(props: MenubarMenuProps) {
  return (
    <InMenubarContext value>
      <Menu {...props} />
    </InMenubarContext>
  );
}

export type MenubarTriggerProps = Omit<MenuTriggerProps, "className"> & {
  /** Adds classes to its outermost element. */
  readonly className?: string;
};

export function MenubarTrigger({ className, ...rest }: MenubarTriggerProps) {
  return (
    <MenuTrigger
      className={classes(
        "ui-menubar__trigger ui-neighbour",
        pressClass,
        className,
      )}
      {...rest}
    />
  );
}

export type MenubarContentProps = MenuContentProps;

export function MenubarContent({
  align = "start",
  sideOffset = 4,
  className,
  ...rest
}: MenubarContentProps) {
  return (
    <MenuContent
      align={align}
      sideOffset={sideOffset}
      className={classes("ui-menubar__menu", className)}
      {...rest}
    />
  );
}
