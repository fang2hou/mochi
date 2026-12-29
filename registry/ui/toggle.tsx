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
  // A square button with an icon needs its name here.
  readonly label?: string;
  readonly tone?: ToggleTone;
  readonly size?: ToggleSize;
  readonly leading?: ReactNode;
  // The filled form of the icon in `leading`, or of the only one, for as long as it is on.
  readonly pressedIcon?: ReactNode;
  readonly count?: number;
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
  readonly label: string;
  // On one shared ground, as in the toolbar of an editor; otherwise the toggles stand apart and wrap.
  readonly joined?: boolean;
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
