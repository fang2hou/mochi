import { Bookmark, type LucideIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "./icon";
import { MarkerReturn } from "./marker-return";
import { InlineMeta } from "./metadata";
import { classes, type PartProps, usePart } from "./part";
import { ShimmerText } from "./shimmer-text";
import { StateSign, type StateTone } from "./state-sign";
import "./marker.css";

export interface MarkerProps extends PartProps<"div"> {
  /** Puts the words between two lines, for a date or where something new begins. */
  readonly line?: boolean;
  /** Puts the filled sign of a state before the words, such as `success` for what is done. */
  readonly tone?: StateTone;
  /** An icon before the words for what is no state, such as a file. */
  readonly icon?: LucideIcon;
  /** In place of a sign or an icon, such as a `Spinner`. */
  readonly leading?: ReactNode;
  /** Says that something goes on: light passes over the words, and a screen reader says them. */
  readonly working?: boolean;
  /** One small button after the words, such as try again. */
  readonly action?: ReactNode;
}

// One line in a conversation that nobody has said.
export function Marker({
  line = false,
  tone,
  icon,
  leading,
  working = false,
  action,
  children,
  ...rest
}: MarkerProps) {
  const mark =
    leading ??
    (icon !== undefined ? (
      <Icon icon={icon} />
    ) : (
      tone !== undefined && <StateSign tone={tone} />
    ));
  const props = {
    role: working ? "status" : undefined,
    ...rest,
    children: (
      <>
        <span className="ui-marker__body">
          {mark !== false && (
            <span className="ui-marker__leading ui-line-sign">{mark}</span>
          )}
          <span className="ui-marker__text ui-ink-box">
            <span>
              {working ? <ShimmerText>{children}</ShimmerText> : children}
            </span>
          </span>
        </span>
        {action}
      </>
    ),
  };
  return usePart(
    "div",
    classes("ui-marker", line && "ui-marker--line ui-chrome"),
    props,
  );
}

export interface CheckpointProps extends Omit<
  ComponentProps<"div">,
  "children" | "role"
> {
  /** What was done up to here, in a few words. */
  readonly name: string;
  /** When that was, such as a `DateLabel`. */
  readonly at?: ReactNode;
  /** Called to take the conversation back to this point. Do it at once and offer the undo in a `toast`. */
  readonly onReturn?: () => void;
  /** Your own words for the button that returns there. */
  readonly returnLabel?: string;
}

// The short form for a point between two turns one can return to.
export function Checkpoint({
  name,
  at,
  onReturn,
  returnLabel,
  ...rest
}: CheckpointProps) {
  return (
    <Marker
      line
      icon={Bookmark}
      role="group"
      aria-label={name}
      {...rest}
      action={
        onReturn !== undefined && (
          <MarkerReturn name={name} label={returnLabel} onReturn={onReturn} />
        )
      }
    >
      <InlineMeta items={at === undefined ? [name] : [name, at]} />
    </Marker>
  );
}
