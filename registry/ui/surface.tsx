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
   * The ground: `surface` for a card, `subtle` and `sunken` for what lies deeper, `ai` for an agent, the others for
   * states.
   */
  readonly tone?: SurfaceTone;
  /** The roundness of its corners, by what it is: a `control`, a `section`, a `card`, a `dialog` or a `sheet`. */
  readonly radius?: SurfaceRadius;
  /** Draws a line around it, for a ground like the one it lies on. */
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
