import type { CSSProperties, ReactNode } from "react";
import { classes } from "./part";
import { pressClass, pressWholeClass } from "./press";
import { wholeNumbers } from "./whole-numbers";
import "./form-control-label.css";

export interface FormControlLabelProps {
  // The check box, the radio or the switch.
  readonly control: ReactNode;
  readonly children: ReactNode;
  readonly description?: ReactNode;
  // A frame around it that shows what is chosen, for a few weighty options.
  readonly card?: boolean;
  // Puts the control behind the text, at the end of the line.
  readonly controlAtEnd?: boolean;
  readonly className?: string;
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
