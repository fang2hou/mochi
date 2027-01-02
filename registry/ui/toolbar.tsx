"use client";

import { Toolbar as Primitive } from "@base-ui/react/toolbar";
import type { LucideIcon } from "lucide-react";
import {
  type ComponentProps,
  type ReactNode,
  useLayoutEffect,
  useRef,
} from "react";
import { IconButton } from "./button";
import { Icon } from "./icon";
import { classes } from "./part";
import { pressClass } from "./press";
import { useJoinedRef } from "./use-joined-ref";
import "./toolbar.css";

type Part<T extends React.ElementType> = Omit<
  ComponentProps<T>,
  "className"
> & {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
};

// A part in another row needs the room above and below it for itself.
function markRows(toolbar: HTMLElement) {
  const boxes = [...toolbar.children]
    .map((child) => child.getBoundingClientRect())
    .filter(({ height }) => height > 0);
  const lowestTop = Math.max(...boxes.map(({ top }) => top));
  const highestBottom = Math.min(...boxes.map(({ bottom }) => bottom));
  toolbar.toggleAttribute("data-wrapped", lowestTop >= highestBottom);
}

// A separator parts two groups in one row; where the row breaks beside it, it has nothing to part.
function hideAtBreaks(toolbar: HTMLElement) {
  const separators = toolbar.querySelectorAll<HTMLElement>(
    ":scope > .ui-toolbar__separator",
  );
  for (const separator of separators) delete separator.dataset["break"];
  if (getComputedStyle(toolbar).flexDirection !== "row") return;
  for (const separator of separators) {
    const { top, bottom } = separator.getBoundingClientRect();
    const before = separator.previousElementSibling?.getBoundingClientRect();
    const after = separator.nextElementSibling?.getBoundingClientRect();
    if (before !== undefined && before.bottom <= top)
      separator.dataset["break"] = "before";
    else if (after !== undefined && after.top >= bottom)
      separator.dataset["break"] = "after";
  }
}

function layOut(toolbar: HTMLElement) {
  hideAtBreaks(toolbar);
  markRows(toolbar);
}

// One stop for the Tab key; the arrow keys move between its parts.
export function Toolbar({
  ref,
  className,
  ...rest
}: Part<typeof Primitive.Root>) {
  const toolbar = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (toolbar.current !== null) layOut(toolbar.current);
  });
  useLayoutEffect(() => {
    const element = toolbar.current;
    if (element === null) return undefined;
    const observer = new ResizeObserver(() => layOut(element));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <Primitive.Root
      ref={useJoinedRef(toolbar, ref)}
      className={classes("ui-toolbar ui-holder ui-chrome", className)}
      {...rest}
    />
  );
}

export function ToolbarGroup({
  className,
  ...rest
}: Part<typeof Primitive.Group>) {
  return (
    <Primitive.Group
      className={classes("ui-toolbar__group", className)}
      {...rest}
    />
  );
}

export function ToolbarSeparator({
  className,
  ...rest
}: Part<typeof Primitive.Separator>) {
  return (
    <Primitive.Separator
      className={classes("ui-toolbar__separator", className)}
      {...rest}
    />
  );
}

interface ToolbarIconButtonProps extends Omit<
  Part<typeof Primitive.Button>,
  "children" | "render"
> {
  /** The icon representing the tool. */
  readonly icon: LucideIcon;
  /** Describes what the tool does, announced by screen readers and shown in the tooltip. */
  readonly label: string;
  /** Indicates whether the toggleable tool is active. Omit it for stateless action buttons. */
  readonly pressed?: boolean;
}

export function ToolbarIconButton({
  icon,
  label,
  pressed,
  className,
  ...rest
}: ToolbarIconButtonProps) {
  return (
    <Primitive.Button
      aria-pressed={pressed}
      render={
        <IconButton
          label={label}
          tone="plain"
          size="small"
          className={classes("ui-toolbar__tool ui-neighbour", className)}
        >
          <Icon icon={icon} />
        </IconButton>
      }
      {...rest}
    />
  );
}

interface ToolbarButtonProps extends Part<typeof Primitive.Button> {
  /** Content placed before the input text, such as an icon. */
  readonly leading?: ReactNode;
  /** Trailing element after the label, such as a disclosure arrow. */
  readonly trailing?: ReactNode;
}

// A tool with its name. With `render` it is a trigger of yours, such as that of a menu or a select.
export function ToolbarButton({
  leading,
  trailing,
  className,
  children,
  ...rest
}: ToolbarButtonProps) {
  return (
    <Primitive.Button
      className={classes(
        "ui-toolbar__button ui-neighbour",
        pressClass,
        className,
      )}
      {...rest}
    >
      {leading}
      {children}
      {trailing}
    </Primitive.Button>
  );
}

export function ToolbarLink({
  className,
  ...rest
}: Part<typeof Primitive.Link>) {
  return (
    <Primitive.Link
      className={classes(
        "ui-toolbar__button ui-neighbour",
        pressClass,
        className,
      )}
      {...rest}
    />
  );
}

export function ToolbarInput({
  className,
  ...rest
}: Part<typeof Primitive.Input>) {
  return (
    <Primitive.Input
      className={classes("ui-toolbar__input", className)}
      {...rest}
    />
  );
}
