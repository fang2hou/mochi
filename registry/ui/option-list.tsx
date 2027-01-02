"use client";

import { Check, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Icon, type IconColor } from "./icon";
import { classes } from "./part";
import { popMotion } from "./presence";
import { ScrollArea } from "./scroll-area";
import "./option-list.css";

export type OptionSide = "top" | "bottom" | "left" | "right";
export type OptionAlign = "start" | "center" | "end";

export const optionPopupClass = (className?: string) =>
  classes("ui-option-popup ui-chrome ui-holder", popMotion, className);

export const optionClass = (className?: string) =>
  classes("ui-option ui-hover-fade ui-touch ui-neighbour", className);

// Names the figures in the cells of the rows below it.
export interface OptionColumnsProps {
  /** Shared unit note displayed above the column headers, such as “per month”. */
  readonly unit?: string;
  /** Header labels for each numeric column. */
  readonly names: readonly string[];
}

export function OptionColumns({ unit, names }: OptionColumnsProps) {
  return (
    <div className="ui-option-columns" aria-hidden>
      <span className="ui-option-columns__unit">{unit}</span>
      {names.map((name) => (
        <strong key={name} className="ui-option__cell">
          {name}
        </strong>
      ))}
    </div>
  );
}

interface OptionScrollProps {
  /** Sticky header that stays pinned above the scrolling option rows. */
  readonly header?: ReactNode;
  /** The scrollable option rows. */
  readonly children: ReactNode;
}

export function OptionScroll({ header, children }: OptionScrollProps) {
  return (
    <ScrollArea className="ui-option-scroll" header={header}>
      {children}
    </ScrollArea>
  );
}

export interface OptionFaceProps {
  /** Icon displayed before the option label. */
  readonly icon?: LucideIcon;
  /** Brand or product color applied to the icon while the option is selected. */
  readonly iconColor?: IconColor;
  /** Badge or short annotation placed after the label. */
  readonly tag?: ReactNode;
  /** Secondary description line below the label. */
  readonly description?: ReactNode;
  /** Formatted values matching each column in the header. */
  readonly cells?: readonly string[];
}

interface OptionRowProps extends OptionFaceProps {
  /** The option label wrapped in the library's item-text primitive. */
  readonly label: ReactNode;
  /** Plain-text copy of the label used to reserve width for its bold selected state without layout shift. */
  readonly text: string | undefined;
}

interface OptionIconProps {
  /** The icon to render. */
  readonly icon: LucideIcon;
  /** Brand or product color applied to the icon while the option is selected. */
  readonly color?: IconColor;
  /** Renders a larger icon inside a subtle tile to pair with two-line options that have a description. */
  readonly isBesideLines: boolean;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
}

export function OptionIcon({
  icon,
  color,
  isBesideLines,
  className,
}: OptionIconProps) {
  return (
    <Icon
      icon={icon}
      size={isBesideLines ? 20 : 16}
      color={color}
      className={classes(
        isBesideLines && "ui-option__icon--beside-lines",
        className,
      )}
    />
  );
}

export function OptionRow({
  icon,
  iconColor,
  tag,
  description,
  cells,
  label,
  text,
}: OptionRowProps) {
  const check = <Icon icon={Check} className="ui-option__check" />;
  return (
    <>
      {cells !== undefined && check}
      {icon !== undefined && (
        <OptionIcon
          icon={icon}
          color={iconColor}
          isBesideLines={description !== undefined}
        />
      )}
      <span className="ui-option__text ui-ink-box">
        <span className="ui-option__line">
          <span className="ui-option__label ui-bold-room" data-text={text}>
            {label}
          </span>
          {tag}
        </span>
        {description !== undefined && (
          <span className="ui-option__description">{description}</span>
        )}
      </span>
      {cells?.map((cell, column) => (
        <span key={column} className="ui-option__cell ui-tabular">
          {cell}
        </span>
      ))}
      {cells === undefined && check}
    </>
  );
}

export const plainText = (children: ReactNode) =>
  typeof children === "string" ? children : undefined;
