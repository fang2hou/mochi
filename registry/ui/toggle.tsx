"use client";

import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import type { ReactNode } from "react";
import { ControlCount, nameWithCount } from "./control-count";
import { classes } from "./part";
import { pressClass } from "./press";
import { ToggleIcon } from "./toggle-icon";
import "./toggle.css";

export type ToggleSize = "regular" | "small" | "compact" | "tiny";
export type ToggleTone = "outline" | "quiet" | "plain";

export interface ToggleProps<Value extends string> extends Omit<
  BaseToggle.Props<Value>,
  "className"
> {
  /** The accessible name for an icon-only toggle, which also renders the button as a square. */
  readonly label?: string;
  /**
   * Visual style: `outline` adds a border, `quiet` adds a subtle background, and `plain` shows neither until hovered or
   * pressed.
   */
  readonly tone?: ToggleTone;
  /** Use `regular` in most places, `small` or `compact` in toolbars, and `tiny` inside another control. */
  readonly size?: ToggleSize;
  /** Content placed before the input text, such as an icon. */
  readonly leading?: ReactNode;
  /** An alternate filled icon displayed while pressed. */
  readonly pressedIcon?: ReactNode;
  /** A numeric counter beside the icon or label, such as a like count. */
  readonly count?: number;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
}

export function Toggle<Value extends string>({
  label,
  tone = "outline",
  size = "regular",
  leading,
  pressedIcon,
  count,
  className,
  children,
  ...rest
}: ToggleProps<Value>) {
  const text = typeof children === "string" ? children : undefined;
  const withPressed = (icon: ReactNode) =>
    pressedIcon === undefined ? (
      icon
    ) : (
      <ToggleIcon off={icon} on={pressedIcon} />
    );
  return (
    <BaseToggle<Value>
      aria-label={nameWithCount(label, count)}
      className={classes(
        "ui-toggle ui-hover-fade ui-neighbour",
        pressClass,
        `ui-toggle--${tone}`,
        `ui-toggle--${size}`,
        label !== undefined && count === undefined && "ui-toggle--icon",
        className,
      )}
      {...rest}
    >
      {leading !== undefined && withPressed(leading)}
      {text === undefined ? (
        leading === undefined ? (
          withPressed(children)
        ) : (
          children
        )
      ) : (
        <span className="ui-toggle__label ui-bold-room" data-text={text}>
          {text}
        </span>
      )}
      {count !== undefined && <ControlCount value={count} />}
    </BaseToggle>
  );
}

export interface ToggleGroupProps<Value extends string> extends Omit<
  BaseToggleGroup.Props<Value>,
  "className"
> {
  /** The accessible name describing the toggle group. */
  readonly label: string;
  /**
   * Places the toggles inside a shared background container, like an editor toolbar. By default, items stay separate
   * and wrap.
   */
  readonly joined?: boolean;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
}

export function ToggleGroup<Value extends string>({
  label,
  joined = false,
  className,
  ...rest
}: ToggleGroupProps<Value>) {
  return (
    <BaseToggleGroup<Value>
      aria-label={label}
      className={classes(
        "ui-toggle-group",
        joined && "ui-toggle-group--joined",
        className,
      )}
      {...rest}
    />
  );
}
