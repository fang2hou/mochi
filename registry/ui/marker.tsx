import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Icon } from "./icon";
import { classes, type PartProps, usePart } from "./part";
import { ShimmerText } from "./shimmer-text";
import { StateSign, type StateTone } from "./state-sign";
import "./marker.css";

export interface MarkerProps extends PartProps<"div"> {
  // Between two lines, for a date or where something new begins.
  readonly line?: boolean;
  // The filled sign of a state, such as `success` for what is done.
  readonly tone?: StateTone;
  // For what is no state, such as a file.
  readonly icon?: LucideIcon;
  // Instead of a sign or an icon, such as a `Spinner`.
  readonly leading?: ReactNode;
  // Something goes on: light passes over the words, and a screen reader says them.
  readonly working?: boolean;
  // One small button, such as try again.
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
          {mark !== false && <span className="ui-marker__leading">{mark}</span>}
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
