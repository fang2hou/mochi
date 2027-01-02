import type { ReactNode } from "react";
import { classes, type PartProps, usePart } from "./part";
import type { StateTone } from "./state-sign";
import "./state-sign.css";
import "./badge.css";

export type BadgeTone = StateTone;

export interface BadgeProps extends PartProps<"span"> {
  /** What it says: `success`, `warning`, `danger` and `info` for states, `ai` for an agent, `neutral` for the rest. */
  readonly tone?: BadgeTone;
  /** `row` is as high as a line of text, for a badge beside words; `regular` stands by itself. */
  readonly size?: "regular" | "row";
  /**
   * In place of the point in the colour of the tone, such as an icon, which takes the colour on. `null` draws none, for
   * a number.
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
