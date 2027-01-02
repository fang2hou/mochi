"use client";

import { Collapsible as Primitive } from "@base-ui/react/collapsible";
import { ChevronDown, ChevronsUpDown } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconSize } from "./icon";
import { classes } from "./part";
import { pressClass } from "./press";
import "./collapsible.css";

type Part<T extends React.ElementType> = Omit<
  ComponentProps<T>,
  "className"
> & {
  /** Adds classes to its outermost element. */
  readonly className?: string;
};

export function Collapsible({
  className,
  ...rest
}: Part<typeof Primitive.Root>) {
  return (
    <Primitive.Root
      className={classes("ui-collapsible", className)}
      {...rest}
    />
  );
}

interface CollapsibleTriggerProps extends Part<typeof Primitive.Trigger> {
  /** At the end of the line, such as a count. */
  readonly trailing?: ReactNode;
}

// With `render` any button of yours opens the part, drawn as it is.
export function CollapsibleTrigger({
  trailing,
  className,
  render,
  children,
  ...rest
}: CollapsibleTriggerProps) {
  if (render !== undefined)
    return (
      <Primitive.Trigger render={render} className={className} {...rest}>
        {children}
      </Primitive.Trigger>
    );
  return (
    <Primitive.Trigger
      className={classes("ui-collapsible__trigger", pressClass, className)}
      {...rest}
    >
      <span className="ui-collapsible__chevron">
        <Icon icon={ChevronDown} />
      </span>
      <span className="ui-collapsible__label">{children}</span>
      {trailing !== undefined && (
        <span className="ui-collapsible__trailing">{trailing}</span>
      )}
    </Primitive.Trigger>
  );
}

export interface CollapsibleIconProps {
  /** The size of the icon, in pixels. */
  readonly size?: IconSize;
  /** Adds classes to its outermost element. */
  readonly className?: string;
}

// For a button of yours as the trigger: two chevrons that point apart, and at each other while the part is open. It
// follows any button around it that says `aria-expanded`.
export function CollapsibleIcon({ size, className }: CollapsibleIconProps) {
  return (
    <Icon
      icon={ChevronsUpDown}
      size={size}
      className={classes("ui-collapsible__arrows", className)}
    />
  );
}

interface CollapsiblePanelProps extends Part<typeof Primitive.Panel> {
  /** Draws the panel as a box of its own, whose corners stay round while it grows. */
  readonly framed?: boolean;
}

export function CollapsiblePanel({
  framed = false,
  className,
  children,
  ...rest
}: CollapsiblePanelProps) {
  return (
    <Primitive.Panel
      data-framed={framed || undefined}
      className={classes("ui-collapsible__panel", className)}
      {...rest}
    >
      <div className="ui-collapsible__content">{children}</div>
    </Primitive.Panel>
  );
}
