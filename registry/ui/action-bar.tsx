import type { ComponentProps } from "react";
import { classes } from "./part";
import "./action-bar.css";

export interface ActionBarProps extends ComponentProps<"div"> {
  /** Shows or hides the bar. While hidden, its controls cannot be activated. */
  readonly open?: boolean;
  /** Groups all controls onto a single shared surface. By default, each control floats separately. */
  readonly framed?: boolean;
}

// At the bottom centre of the window, above what scrolls. A `Page` with one as its child ends its content above it.
export function ActionBar({
  open = true,
  framed = false,
  className,
  ...rest
}: ActionBarProps) {
  return (
    <div
      className={classes("ui-action-bar", framed && "ui-holder", className)}
      data-open={open || undefined}
      data-framed={framed || undefined}
      inert={!open}
      {...rest}
    />
  );
}

export function ActionBarText({ className, ...rest }: ComponentProps<"span">) {
  return (
    <span
      className={classes("ui-action-bar__text ui-chrome", className)}
      {...rest}
    />
  );
}
