import type { ReactNode } from "react";
import { classes, type PartProps, usePart } from "./part";
import type { StateTone } from "./state-sign";
import "./state-sign.css";
import "./badge.css";

export type BadgeTone = StateTone;

export interface BadgeProps extends PartProps<"span"> {
  /**
   * The semantic color: `success`, `warning`, `danger`, or `info` for statuses, `ai` for agents, and `neutral`
   * otherwise.
   */
  readonly tone?: BadgeTone;
  /** Sets the height: `row` matches inline text line-height, while `regular` stands alone. Use `row` beside text. */
  readonly size?: "regular" | "row";
  /**
   * Replaces the status dot with custom content such as an icon colored by the tone, or `null` to omit it for numeric
   * badges.
   */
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
