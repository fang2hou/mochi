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
  readonly tone: ButtonTone;
  readonly size?: ButtonSize;
  readonly leading?: ReactNode;
  readonly trailing?: ReactNode;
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
  readonly label: string;
  readonly size?: ButtonSize;
  readonly tone?: IconButtonTone;
  // How many there are of it, beside the icon: what is in the basket, what is new.
  readonly count?: number;
  readonly tooltip?: boolean;
  readonly tooltipAlign?: "center" | "end";
  readonly tooltipSide?: "bottom" | "top";
  readonly className?: string;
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
