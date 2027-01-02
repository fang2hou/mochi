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
  /** What the figures are per, over the labels, such as “per month”. */
  readonly unit?: string;
  /** The name of each column of figures. */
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
  /** Stays above the rows while they scroll. */
  readonly header?: ReactNode;
  /** The rows that scroll. */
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
  /** The icon before the label. */
  readonly icon?: LucideIcon;
  /** The colour of a maker or a product, which the icon has while the option is chosen. */
  readonly iconColor?: IconColor;
  /** A badge or a short text after the label. */
  readonly tag?: ReactNode;
  /** A second line under the label. */
  readonly description?: ReactNode;
  /** One figure for each column of the head. */
  readonly cells?: readonly string[];
}

interface OptionRowProps extends OptionFaceProps {
  /** The label, wrapped in the part that names the option for the library. */
  readonly label: ReactNode;
  /** The same label as plain text, which keeps room for its bold form. */
  readonly text: string | undefined;
}

interface OptionIconProps {
  /** The icon to draw. */
  readonly icon: LucideIcon;
  /** The colour of a maker or a product, which the icon has while the option is chosen. */
  readonly color?: IconColor;
  /** Draws it larger and on a ground, for an option with a description. */
  readonly isBesideLines: boolean;
  /** Adds classes to its outermost element. */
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
