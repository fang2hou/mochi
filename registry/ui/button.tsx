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
   * Visual prominence: `primary` for the main call to action, `secondary` alongside it, `ghost`, `quiet`, or `plain`
   * for lower emphasis, and `danger` for destructive actions.
   */
  readonly tone: ButtonTone;
  /**
   * The button dimensions: `regular` by default, `small` or `compact` in toolbars, rows, and cards, and `tiny` nested
   * inside another control.
   */
  readonly size?: ButtonSize;
  /** Content placed before the label, typically an `Icon`. */
  readonly leading?: ReactNode;
  /** Content placed after the label, such as an arrow or count. */
  readonly trailing?: ReactNode;
  /** Adds CSS classes to the root element. */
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
  /** Describes the button action; announced by screen readers and shown in the tooltip. */
  readonly label: string;
  /**
   * The button dimensions: `regular` by default, `small` or `compact` in toolbars, rows, and cards, and `tiny` nested
   * inside another control.
   */
  readonly size?: ButtonSize;
  /**
   * Visual style: `plain` shows a background only on hover, `quiet` and `secondary` always show a background, and
   * `primary` marks the main action.
   */
  readonly tone?: IconButtonTone;
  /** A numeric badge shown next to the icon, such as cart items or unread notifications. */
  readonly count?: number;
  /** Displays `label` in a tooltip on hover. Set to `false` when the same label is already visible nearby. */
  readonly tooltip?: boolean;
  /** Horizontal alignment of the tooltip; use `end` near the right viewport edge. */
  readonly tooltipAlign?: "center" | "end";
  /** Preferred side for the tooltip; use `top` when important content sits directly below the button. */
  readonly tooltipSide?: "bottom" | "top";
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** The icon or symbol representing the button action. */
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
