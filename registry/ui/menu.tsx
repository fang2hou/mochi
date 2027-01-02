"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Check, ChevronRight } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  type Ref,
  use,
} from "react";
import { viewportMargin } from "./floating-placement";
import { Icon } from "./icon";
import "./menu.css";
import {
  type PortalContainer,
  TriggerHost,
  usePopupSide,
  usePortalContainer,
  useTriggerRef,
  type PopupPlacement,
} from "./portal-host";
import { popMotion } from "./presence";
import { classes } from "./part";
import { pressClass } from "./press";

type Styled<Props> = Readonly<Omit<Props, "className">> & {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
};

// A menubar decides for all its menus whether they are modal.
export const InMenubarContext = createContext(false);

export type MenuProps = Readonly<
  Omit<ComponentProps<typeof BaseMenu.Root>, "children">
> & {
  /** The menu trigger and popup content. */
  readonly children?: ReactNode;
};

export function Menu({ modal = false, children, ...rest }: MenuProps) {
  const isInMenubar = use(InMenubarContext);
  return (
    <BaseMenu.Root modal={isInMenubar ? undefined : modal} {...rest}>
      <TriggerHost>{children}</TriggerHost>
    </BaseMenu.Root>
  );
}

export type MenuTriggerProps = Readonly<
  ComponentProps<typeof BaseMenu.Trigger>
>;

export function MenuTrigger({ ref, ...rest }: MenuTriggerProps) {
  return <BaseMenu.Trigger ref={useTriggerRef(ref)} {...rest} />;
}

export type MenuContentProps = Styled<ComponentProps<typeof BaseMenu.Popup>> &
  PopupPlacement & {
    /** Accessible name for the menu when its trigger has no visible text. Read by screen readers. */
    readonly label?: string;
    /** The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`. */
    readonly container?: PortalContainer;
    /** Adds CSS classes to the outer positioning wrapper element. */
    readonly positionerClassName?: string;
  };

export function MenuContent({
  align = "end",
  sideOffset = 6,
  ...rest
}: MenuContentProps) {
  return <MenuPanel align={align} sideOffset={sideOffset} {...rest} />;
}

function MenuPanel({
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
  sticky,
  ...rest
}: MenuContentProps) {
  const [drawnOn, hold] = usePopupSide(anchor);
  return (
    <BaseMenu.Portal container={usePortalContainer(container)}>
      <BaseMenu.Positioner
        ref={hold}
        className={classes("ui-menu__positioner", positionerClassName, drawnOn)}
        positionMethod="fixed"
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        anchor={anchor}
        collisionPadding={collisionPadding}
        collisionBoundary={collisionBoundary}
        collisionAvoidance={collisionAvoidance}
        sticky={sticky}
      >
        <BaseMenu.Popup
          aria-label={label}
          className={classes(
            "ui-menu ui-chrome ui-holder",
            popMotion,
            className,
          )}
          {...rest}
        />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

export type MenuItemTone = "default" | "danger";

const itemClass = (tone: MenuItemTone, className: string | undefined) =>
  classes(
    "ui-menu__item",
    tone === "danger" && "ui-menu__item--danger",
    "ui-hover-fade ui-neighbour",
    pressClass,
    className,
  );

export type MenuItemProps = Styled<ComponentProps<typeof BaseMenu.Item>> & {
  /** Visual intent; use `danger` for deletions or irreversible actions. */
  readonly tone?: MenuItemTone;
};

export function MenuItem({
  tone = "default",
  className,
  ...rest
}: MenuItemProps) {
  return <BaseMenu.Item className={itemClass(tone, className)} {...rest} />;
}

export type MenuLinkItemProps = Styled<
  ComponentProps<typeof BaseMenu.LinkItem>
>;

export function MenuLinkItem({ className, ...rest }: MenuLinkItemProps) {
  return (
    <BaseMenu.LinkItem className={itemClass("default", className)} {...rest} />
  );
}

export type MenuGroupProps = Styled<ComponentProps<typeof BaseMenu.Group>>;

export function MenuGroup({ className, ...rest }: MenuGroupProps) {
  return (
    <BaseMenu.Group
      className={classes("ui-menu__group", className)}
      {...rest}
    />
  );
}

export type MenuGroupLabelProps = Styled<
  ComponentProps<typeof BaseMenu.GroupLabel>
>;

// Belongs inside a MenuGroup or a MenuRadioGroup, which it names.
export function MenuGroupLabel({ className, ...rest }: MenuGroupLabelProps) {
  return (
    <BaseMenu.GroupLabel
      className={classes("ui-menu__label", className)}
      {...rest}
    />
  );
}

export type MenuSeparatorProps = Styled<
  ComponentProps<typeof BaseMenu.Separator>
>;

export function MenuSeparator({ className, ...rest }: MenuSeparatorProps) {
  return (
    <BaseMenu.Separator
      className={classes("ui-menu__separator", className)}
      {...rest}
    />
  );
}

export type MenuRadioGroupProps<Value = unknown> = Styled<
  BaseMenu.RadioGroup.Props<Value>
> & {
  /** Ref forwarded to the group's underlying DOM element. */
  readonly ref?: Ref<HTMLDivElement>;
};

export function MenuRadioGroup<Value = unknown>({
  className,
  ...rest
}: MenuRadioGroupProps<Value>) {
  return (
    <BaseMenu.RadioGroup
      className={classes("ui-menu__group", className)}
      {...rest}
    />
  );
}

function CheckMark() {
  return <Icon icon={Check} size={16} />;
}

export type MenuRadioItemProps = Styled<
  ComponentProps<typeof BaseMenu.RadioItem>
>;

export function MenuRadioItem({
  className,
  children,
  ...rest
}: MenuRadioItemProps) {
  return (
    <BaseMenu.RadioItem
      className={classes(
        "ui-menu__item",
        "ui-menu__item--choice",
        "ui-hover-fade ui-neighbour",
        pressClass,
        className,
      )}
      {...rest}
    >
      {children}
      <BaseMenu.RadioItemIndicator keepMounted className="ui-menu__check">
        <CheckMark />
      </BaseMenu.RadioItemIndicator>
    </BaseMenu.RadioItem>
  );
}

export type MenuCheckboxItemProps = Styled<
  ComponentProps<typeof BaseMenu.CheckboxItem>
>;

export function MenuCheckboxItem({
  className,
  children,
  ...rest
}: MenuCheckboxItemProps) {
  return (
    <BaseMenu.CheckboxItem
      className={itemClass("default", className)}
      {...rest}
    >
      {children}
      <BaseMenu.CheckboxItemIndicator keepMounted className="ui-menu__check">
        <CheckMark />
      </BaseMenu.CheckboxItemIndicator>
    </BaseMenu.CheckboxItem>
  );
}

export type MenuSubProps = Readonly<
  ComponentProps<typeof BaseMenu.SubmenuRoot>
>;

export function MenuSub(props: MenuSubProps) {
  return <BaseMenu.SubmenuRoot {...props} />;
}

export type MenuSubTriggerProps = Styled<
  ComponentProps<typeof BaseMenu.SubmenuTrigger>
>;

export function MenuSubTrigger({
  className,
  children,
  ...rest
}: MenuSubTriggerProps) {
  return (
    <BaseMenu.SubmenuTrigger
      className={itemClass("default", className)}
      {...rest}
    >
      {children}
      <span className="ui-menu__more">
        <Icon icon={ChevronRight} size={16} />
      </span>
    </BaseMenu.SubmenuTrigger>
  );
}

export type MenuSubContentProps = MenuContentProps;

// Offset so the first row of the submenu continues the row it opens from.
const submenuAlignOffset = -5;

export function MenuSubContent({
  sideOffset = 6,
  alignOffset = submenuAlignOffset,
  ...rest
}: MenuSubContentProps) {
  return (
    <MenuPanel sideOffset={sideOffset} alignOffset={alignOffset} {...rest} />
  );
}

export type MenuShortcutProps = Readonly<ComponentProps<"span">>;

export function MenuShortcut({ className, ...rest }: MenuShortcutProps) {
  return <span className={classes("ui-menu__shortcut", className)} {...rest} />;
}

export interface MenuRadioOptionsProps<Value extends string> {
  /** Section heading above the radio group, also used as its accessible name. */
  readonly label: string;
  /** The value of the selected radio option. */
  readonly value: Value;
  /** Ordered radio options, each with a `value` and `label`. */
  readonly options: readonly {
    readonly value: Value;
    readonly label: string;
  }[];
  /** Called with the next value whenever the selection changes. */
  readonly onValueChange?: (value: Value) => void;
  /** Deprecated alias for `onValueChange`. */
  readonly onChange?: (value: Value) => void;
  /** Renders a divider line above the heading to separate it from preceding items. */
  readonly separated?: boolean;
}

export function MenuRadioOptions<Value extends string>({
  label,
  value,
  options,
  onChange: formerChange,
  onValueChange = formerChange,
  separated = false,
}: MenuRadioOptionsProps<Value>) {
  return (
    <>
      {separated && <MenuSeparator />}
      <MenuRadioGroup
        value={value}
        onValueChange={(next) => onValueChange?.(next)}
      >
        <MenuGroupLabel>{label}</MenuGroupLabel>
        {options.map((option) => (
          <MenuRadioItem key={option.value} value={option.value} closeOnClick>
            {option.label}
          </MenuRadioItem>
        ))}
      </MenuRadioGroup>
    </>
  );
}
