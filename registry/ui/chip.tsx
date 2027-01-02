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
   * The colour: `danger`, `warning` and `success` for states, `accent` for what is chosen, `ai` for an agent, `quiet`
   * for less.
   */
  readonly tone?: ChipTone;
  /** Before the text, such as an icon or an `Avatar`. */
  readonly leading?: ReactNode;
  /** After the text, such as a count. */
  readonly trailing?: ReactNode;
  /** Called by a button at its end that takes it off, such as a filter. Without it there is no button. */
  readonly onRemove?: () => void;
  /** Your own words for the button that takes it off. */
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
