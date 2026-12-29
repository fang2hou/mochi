import type { ComponentProps } from "react";
import { classes } from "./part";
import { TextMorph, type TextMorphProps } from "./text-morph";

export interface StableWidthTextProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  readonly current: string;
  readonly variants: readonly string[];
  readonly align?: "start" | "center" | "end";
  readonly sharedRef?: TextMorphProps["sharedRef"];
}

/** @deprecated Use `TextMorph` of `text-morph`, with `variants`. */
export function StableWidthText({
  current,
  className,
  ...rest
}: StableWidthTextProps) {
  return (
    <TextMorph
      {...rest}
      text={current}
      className={classes("ui-stable-width-text", className)}
    />
  );
}
