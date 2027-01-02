import type { CSSProperties, ReactNode } from "react";
import { classes } from "./part";
import { pressClass, pressWholeClass } from "./press";
import { wholeNumbers } from "./whole-numbers";
import "./form-control-label.css";

export interface FormControlLabelProps {
  /** The `Checkbox`, `Radio`, or `Switch` associated with this label. */
  readonly control: ReactNode;
  /** The label text next to the control; clicking it also toggles the control. */
  readonly children: ReactNode;
  /** Secondary helper text shown on a muted line below the label. */
  readonly description?: ReactNode;
  /** Wraps the item in a bordered card that highlights when selected. Use it for a small set of prominent choices. */
  readonly card?: boolean;
  /** Places the control after the text at the end of the row. */
  readonly controlAtEnd?: boolean;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** Inline styles applied to the root element. */
  readonly style?: CSSProperties;
}

// A control with its text; a press on either of them works it.
export function FormControlLabel({
  control,
  children,
  description,
  card = false,
  controlAtEnd = false,
  className,
  style,
}: FormControlLabelProps) {
  return (
    <label
      className={classes(
        `ui-form-control-label ui-touch ${pressWholeClass}`,
        card
          ? `ui-form-control-label--card ui-lined ${pressClass}`
          : "ui-neighbour",
        controlAtEnd && "ui-form-control-label--end",
        className,
      )}
      style={style}
    >
      <span className="ui-form-control-label__control">{control}</span>
      <span className="ui-form-control-label__text">
        <span className="ui-form-control-label__label">{children}</span>
        {description !== undefined && (
          <span className="ui-form-control-label__description">
            {wholeNumbers(description)}
          </span>
        )}
      </span>
    </label>
  );
}
