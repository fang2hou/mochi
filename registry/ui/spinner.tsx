import type { ComponentProps, CSSProperties } from "react";
import type { IconSize } from "./icon";
import { classes } from "./part";
import "./rest-unseen";
import { centre, filmBox, filmPath } from "./spinner-film";
import "./spinner.css";

const film = filmPath();

export interface SpinnerProps extends Omit<ComponentProps<"span">, "children"> {
  /** The size, in pixels. */
  readonly size?: IconSize;
  /** The accessible name describing what is loading. Use it only when no adjacent visible text explains it. */
  readonly label?: string;
}

export function Spinner({
  size = 16,
  label,
  className,
  style,
  ...rest
}: SpinnerProps) {
  return (
    <span
      {...(label === undefined
        ? { "aria-hidden": true }
        : { role: "progressbar", "aria-label": label })}
      {...rest}
      className={classes("ui-icon", "ui-spinner", className)}
      style={{ "--spinner-size": `${size}px`, ...style } as CSSProperties}
    >
      <svg className="ui-spinner__track" viewBox="0 0 24 24">
        <circle cx={centre} cy={centre} r="9" />
      </svg>
      <span className="ui-spinner__turn">
        <span className="ui-spinner__dough">
          <svg viewBox={filmBox}>
            <path d={film} />
          </svg>
        </span>
      </span>
    </span>
  );
}
