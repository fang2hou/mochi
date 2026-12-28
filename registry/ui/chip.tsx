import { type ReactNode, useId } from "react";
import { ChipRemove } from "./chip-remove";
import { classes, type PartProps, usePart } from "./part";
import "./chip.css";

export type ChipTone =
  | "neutral"
  | "quiet"
  | "accent"
  | "danger"
  | "warning"
  | "success"
  | "ai"
  | "white";

export interface ChipProps extends PartProps<"span"> {
  readonly tone?: ChipTone;
  readonly leading?: ReactNode;
  readonly trailing?: ReactNode;
  // Puts a button at its end that takes it off, such as a filter.
  readonly onRemove?: () => void;
  readonly removeLabel?: string;
}

export function Chip({
  tone = "neutral",
  leading,
  trailing,
  onRemove,
  removeLabel,
  children,
  ...rest
}: ChipProps) {
  const id = useId();
  const props = {
    ...rest,
    children: (
      <>
        {leading}
        <span id={onRemove && `${id}name`} className="ui-tabular ui-shortened">
          {children}
        </span>
        {trailing}
        {onRemove !== undefined && (
          <ChipRemove
            id={`${id}remove`}
            aria-labelledby={`${id}remove ${id}name`}
            label={removeLabel}
            onRemove={onRemove}
          />
        )}
      </>
    ),
  };
  return usePart(
    "span",
    classes(
      "ui-chip ui-word",
      `ui-chip--${tone}`,
      onRemove !== undefined && "ui-holder",
    ),
    props,
  );
}
