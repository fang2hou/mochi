"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { Children, type ReactNode } from "react";
import { ControlCount, nameWithCount } from "./control-count";
import { classes } from "./part";
import { pressClass } from "./press";
import "./button.css";

export type ButtonTone =
  | "primary"
  | "secondary"
  | "ghost"
  | "quiet"
  | "plain"
  | "danger"
  | "danger-soft"
  | "danger-tint"
  | "warning"
  | "warning-soft"
  | "surface"
  | "ai";
export type ButtonSize = "regular" | "small" | "compact" | "tiny";

type BaseButtonProps = Readonly<
  Omit<React.ComponentProps<typeof BaseButton>, "className">
>;

export interface ButtonProps extends BaseButtonProps {
  /**
   * `primary` for the one main action, `secondary` beside it, `ghost`, `quiet` and `plain` for less, `danger` for what
   * deletes.
   */
  readonly tone: ButtonTone;
  /** `regular` in most places, `small` and `compact` for bars, rows and cards, `tiny` inside another control. */
  readonly size?: ButtonSize;
  /** Before the text, mostly an `Icon`. */
  readonly leading?: ReactNode;
  /** After the text, such as an arrow or a count. */
  readonly trailing?: ReactNode;
  /** Adds classes to its outermost element. */
  readonly className?: string;
}

const isWords = (children: ReactNode) =>
  Children.toArray(children).every((child) => typeof child === "string");

export function Button({
  tone,
  size = "regular",
  leading,
  trailing,
  children,
  className,
  ...rest
}: ButtonProps) {
  return (
    <BaseButton
      className={classes(
        "ui-button",
        pressClass,
        `ui-button--${tone}`,
        `ui-button--${size}`,
        className,
      )}
      {...rest}
    >
      {leading}
      {isWords(children) ? (
        <span className="ui-shortened">{children}</span>
      ) : (
        children
      )}
      {trailing}
    </BaseButton>
  );
}

export type IconButtonTone =
  "primary" | "quiet" | "plain" | "ghost" | "secondary" | "danger" | "success";

export interface IconButtonProps extends BaseButtonProps {
  /** What the button does. A screen reader says it, and the tooltip shows it. */
  readonly label: string;
  /** `regular` in most places, `small` and `compact` for bars, rows and cards, `tiny` inside another control. */
  readonly size?: ButtonSize;
  /**
   * `plain` shows its ground only under the pointer, `quiet` and `secondary` always; `primary` is for the one main
   * action.
   */
  readonly tone?: IconButtonTone;
  /** How many there are of it, written beside the icon: what is in the basket, what is new. */
  readonly count?: number;
  /** Shows `label` in a tooltip. Turn it off where the same words stand beside the button. */
  readonly tooltip?: boolean;
  /** Where the tooltip lines up; `end` for a button at the right edge of the window. */
  readonly tooltipAlign?: "center" | "end";
  /** The side the tooltip shows on; `top` for a button with something important below it. */
  readonly tooltipSide?: "bottom" | "top";
  /** Adds classes to its outermost element. */
  readonly className?: string;
  /** The icon, or anything else that stands for what the button does. */
  readonly children: ReactNode;
}

export function IconButton({
  label,
  size = "regular",
  tone = "quiet",
  count,
  tooltip = true,
  tooltipAlign = "center",
  tooltipSide = "bottom",
  className,
  children,
  ...rest
}: IconButtonProps) {
  return (
    <BaseButton
      aria-label={nameWithCount(label, count)}
      data-tooltip={tooltip ? label : undefined}
      data-tooltip-align={tooltipAlign === "end" ? "end" : undefined}
      data-tooltip-side={tooltipSide === "top" ? "top" : undefined}
      className={classes(
        "ui-icon-button",
        pressClass,
        `ui-icon-button--${size}`,
        `ui-icon-button--${tone}`,
        count !== undefined && "ui-icon-button--counted",
        className,
      )}
      {...rest}
    >
      {children}
      {count !== undefined && <ControlCount value={count} />}
    </BaseButton>
  );
}
