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
  /**
   * Color theme: `danger`, `warning`, or `success` for statuses, `accent` for active selections, `ai` for agents, and
   * `quiet` for subtle tags.
   */
  readonly tone?: ChipTone;
  /** Content before the label, such as an icon or `Avatar`. */
  readonly leading?: ReactNode;
  /** Content after the label, such as a count. */
  readonly trailing?: ReactNode;
  /** Called when the trailing remove button is pressed, such as clearing a filter. Omit it to hide the button. */
  readonly onRemove?: () => void;
  /** Overrides the default label of the remove button. */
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
