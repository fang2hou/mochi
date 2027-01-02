import type { ComponentProps, ReactNode } from "react";
import { classes } from "./part";
import { SmallMochi } from "./small-mochi";
import { TextMorph } from "./text-morph";
import "./transit-gate.css";

export type TransitGateState = "closed" | "touching" | "open" | "refused";

export interface TransitGateProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  /** What the gate does: `closed`, `touching` while the card is read, `open`, or `refused`. */
  readonly state: TransitGateState;
  /** What the gate says: that it waits, the fare, or why it stays closed. */
  readonly text: string;
  /** A second, quieter line, such as what is left on the card. */
  readonly note?: string;
  /** The card that is held to the gate, a `TransitCard`. */
  readonly children: ReactNode;
}

// The moment at the gate: the card goes up to the light, the light answers, the bar sinks and the mochi goes on. An app
// sets the state as its reader tells it; nothing here talks to one.
export function TransitGate({
  state,
  text,
  note = "",
  className,
  children,
  ...rest
}: TransitGateProps) {
  return (
    <div
      {...rest}
      className={classes("ui-transit-gate", className)}
      data-state={state}
    >
      <div className="ui-transit-gate__way" aria-hidden>
        <span className="ui-transit-gate__bar" />
        <SmallMochi className="ui-transit-gate__passenger" />
      </div>
      <div className="ui-transit-gate__reader">
        <svg
          aria-hidden
          className="ui-transit-gate__light"
          viewBox="0 0 48 48"
          fill="none"
        >
          <circle cx="24" cy="24" r="22" />
          <rect x="14" y="17.5" width="20" height="13" rx="3.5" />
          <path d="M18.5 26h4" />
        </svg>
        <p className="ui-transit-gate__text ui-ink-box" role="status">
          <strong>
            <TextMorph text={text} />
          </strong>
          {note !== "" && (
            <span>
              <TextMorph text={note} />
            </span>
          )}
        </p>
      </div>
      <div className="ui-transit-gate__card">{children}</div>
    </div>
  );
}
