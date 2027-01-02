import { classes, type PartProps, usePart } from "./part";
import "./rest-unseen";
import "./shimmer-text.css";

export interface ShimmerTextProps extends PartProps<"span"> {
  /** Lets the light pass over the words. Once it is off, the light fades where it is. */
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
