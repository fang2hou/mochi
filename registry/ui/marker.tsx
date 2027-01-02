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
  /** Centers the label between horizontal divider lines. Use it for dates or section breaks. */
  readonly line?: boolean;
  /** Shows a filled status indicator before the label, such as `success` for completed steps. */
  readonly tone?: StateTone;
  /** Leading icon for non-status markers, such as a file reference. */
  readonly icon?: LucideIcon;
  /** Custom leading element replacing the status indicator or icon, such as a `Spinner`. */
  readonly leading?: ReactNode;
  /** Animates a shimmer across the text and announces the active status to screen readers. */
  readonly working?: boolean;
  /** A compact trailing action button, such as a retry action. */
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
  /** A brief summary of what was completed up to this checkpoint. */
  readonly name: string;
  /** Timestamp display for the checkpoint, such as a `DateLabel`. */
  readonly at?: ReactNode;
  /** Called to rewind the conversation to this checkpoint; apply it immediately and offer undo in a `toast`. */
  readonly onReturn?: () => void;
  /** Overrides the default label of the return button. */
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
