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
  /** What it turns on, for a screen reader, where it shows only an icon. It then is a square. */
  readonly label?: string;
  /** `outline` has a line around it, `quiet` a ground, and `plain` neither until it is pointed at or on. */
  readonly tone?: ToggleTone;
  /** `regular` in most places, `small` and `compact` for bars, `tiny` inside another control. */
  readonly size?: ToggleSize;
  /** Before the text, such as an icon. */
  readonly leading?: ReactNode;
  /** The filled form of the icon, shown while it is on. */
  readonly pressedIcon?: ReactNode;
  /** How many there are of it, beside the icon or the name, such as likes. */
  readonly count?: number;
  /** Adds classes to its outermost element. */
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
  /** What the toggles are for, for a screen reader. */
  readonly label: string;
  /** Puts the toggles on one shared ground, as in the toolbar of an editor. Otherwise they stand apart and wrap. */
  readonly joined?: boolean;
  /** Adds classes to its outermost element. */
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
