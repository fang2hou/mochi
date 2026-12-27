import type { ReactNode } from "react";
import { classes, type PartProps, usePart } from "./part";
import type { StateTone } from "./state-sign";
import "./state-sign.css";
import "./badge.css";

export type BadgeTone = StateTone;

export interface BadgeProps extends PartProps<"span"> {
  readonly tone?: BadgeTone;
  readonly size?: "regular" | "row";
  // In place of the point in the color of the tone, which an icon takes on. `null` draws none, for a number.
  readonly leading?: ReactNode;
}

export function Badge({
  tone = "neutral",
  size = "regular",
  leading,
  children,
  ...rest
}: BadgeProps) {
  const props = {
    ...rest,
    children: (
      <>
        {leading}
        <span className="ui-tabular ui-shortened">{children}</span>
      </>
    ),
  };
  return usePart(
    "span",
    classes(
      "ui-badge ui-word",
      `ui-state--${tone}`,
      `ui-badge--${size}`,
      leading === undefined && "ui-badge--pointed",
    ),
    props,
  );
}
