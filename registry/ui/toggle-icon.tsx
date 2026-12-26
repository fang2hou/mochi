import type { ReactNode } from "react";
import "./toggle-icon.css";

export interface ToggleIconProps {
  readonly off: ReactNode;
  readonly on: ReactNode;
}

// Two icons in one place, right inside a button with `aria-pressed`: the outline while it is off, the filled one while
// it is on.
export function ToggleIcon({ off, on }: ToggleIconProps) {
  return (
    <span className="ui-toggle-icon">
      {off}
      {on}
    </span>
  );
}
