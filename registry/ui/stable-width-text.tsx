import type { ComponentProps } from "react";
import { TextMorph, type TextMorphProps } from "./text-morph";
import { classes } from "./part";
import "./stable-width-text.css";

export interface StableWidthTextProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  readonly current: string;
  readonly variants: readonly string[];
  readonly align?: "start" | "center" | "end";
  readonly sharedRef?: TextMorphProps["sharedRef"];
}

export function StableWidthText({
  current,
  variants,
  align = "start",
  sharedRef,
  className,
  ...rest
}: StableWidthTextProps) {
  return (
    <span
      {...rest}
      className={classes("ui-stable-width-text", className)}
      data-align={align}
    >
      <TextMorph text={current} sharedRef={sharedRef} inPlace />
      {[...new Set(variants)].map((text) => (
        <span key={text} className="ui-stable-width-text__room" aria-hidden>
          {text}
        </span>
      ))}
    </span>
  );
}
