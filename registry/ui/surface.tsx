import { classes, type PartProps, usePart } from "./part";
import "./surface.css";

export type SurfaceTone =
  | "surface"
  | "subtle"
  | "sunken"
  | "accent"
  | "ai"
  | "success"
  | "warning"
  | "danger";
export type SurfaceRadius = "control" | "section" | "card" | "dialog" | "sheet";

export interface SurfaceProps extends PartProps<"div"> {
  /**
   * The background color: `surface` for standard cards, `subtle` or `sunken` for recessed areas, `ai` for agent
   * content, and status tones for alerts.
   */
  readonly tone?: SurfaceTone;
  /** Corner radius matched to the surface role: `control`, `section`, `card`, `dialog`, or `sheet`. */
  readonly radius?: SurfaceRadius;
  /** Draws a border around the container. Use it when matching the surrounding background color. */
  readonly outlined?: boolean;
}

// A painted area with squircle corners. It tells the scroll areas in it which colour to fade into.
export function Surface({
  tone = "surface",
  radius = "card",
  outlined = false,
  ...rest
}: SurfaceProps) {
  const attributes = {
    "data-tone": tone,
    "data-radius": radius,
    "data-outlined": outlined ? "" : undefined,
  };
  return usePart("div", classes("ui-surface-area", outlined && "ui-lined"), {
    ...attributes,
    ...rest,
  });
}
