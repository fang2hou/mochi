import type { ComponentProps } from "react";
import { classes } from "./part";
import { mochi, mochiHeight, mochiWidth, pathOf } from "./soft-shape";
import "./small-mochi.css";

const outline = pathOf(mochi(), 16);

// The mochi as small as a passenger on a line.
export function SmallMochi({ className, ...rest }: ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden
      {...rest}
      className={classes("ui-small-mochi ui-chrome", className)}
      viewBox={`0 0 ${mochiWidth} ${mochiHeight}`}
    >
      <path d={outline} />
      <circle cx="40" cy="36" r="4.5" />
      <circle cx="62" cy="36" r="4.5" />
    </svg>
  );
}
