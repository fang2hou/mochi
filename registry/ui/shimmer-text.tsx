import { classes, type PartProps, usePart } from "./part";
import "./rest-unseen";
import "./shimmer-text.css";

export interface ShimmerTextProps extends PartProps<"span"> {
  /** Animates a light sweep across the text. Fades out smoothly in place when turned off. */
  readonly active?: boolean;
}

export function ShimmerText({ active = true, ...rest }: ShimmerTextProps) {
  const props = { ...rest, "data-active": active || undefined };
  return usePart(
    "span",
    classes("ui-shimmer-text", active && "ui-chrome"),
    props,
  );
}
