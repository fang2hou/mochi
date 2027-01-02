"use client";

import { Accordion as Primitive } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "./icon";
import { classes } from "./part";
import { pressClass } from "./press";
import "./accordion.css";

type Part<T extends React.ElementType> = Omit<
  ComponentProps<T>,
  "className"
> & {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
};

interface AccordionProps extends Part<typeof Primitive.Root> {
  /**
   * Sets the item style: `surfaces` gives each item its own card, and `lines` separates rows with borders. Use `lines`
   * inside a card.
   */
  readonly variant?: "surfaces" | "lines";
  /**
   * Allows multiple items to stay open at once. When `false`, opening an item closes the current one and shifts content
   * below.
   */
  readonly multiple?: boolean;
}

export function Accordion({
  variant = "surfaces",
  multiple = true,
  className,
  ...rest
}: AccordionProps) {
  return (
    <Primitive.Root
      className={classes("ui-accordion", className)}
      data-variant={variant}
      multiple={multiple}
      {...rest}
    />
  );
}

export function AccordionItem({
  className,
  ...rest
}: Part<typeof Primitive.Item>) {
  return (
    <Primitive.Item
      className={classes("ui-accordion__item", className)}
      {...rest}
    />
  );
}

interface AccordionTriggerProps extends Part<typeof Primitive.Trigger> {
  /** Content placed before the title, such as an icon. */
  readonly leading?: ReactNode;
  /** Content placed after the title and before the arrow, such as a count. */
  readonly trailing?: ReactNode;
}

export function AccordionTrigger({
  leading,
  trailing,
  className,
  children,
  ...rest
}: AccordionTriggerProps) {
  return (
    <Primitive.Header className="ui-accordion__header">
      <Primitive.Trigger
        className={classes(
          "ui-accordion__trigger ui-neighbour",
          pressClass,
          className,
        )}
        {...rest}
      >
        {leading}
        <span className="ui-accordion__label">{children}</span>
        {trailing}
        <span className="ui-accordion__chevron">
          <Icon icon={ChevronDown} />
        </span>
      </Primitive.Trigger>
    </Primitive.Header>
  );
}

export function AccordionPanel({
  className,
  children,
  ...rest
}: Part<typeof Primitive.Panel>) {
  return (
    <Primitive.Panel
      className={classes("ui-accordion__panel", className)}
      {...rest}
    >
      <div className="ui-accordion__content">{children}</div>
    </Primitive.Panel>
  );
}
