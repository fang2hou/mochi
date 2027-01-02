"use client";

import type { ComponentProps, KeyboardEvent, PointerEvent } from "react";
import type { LineHand } from "./line-hand";
import type { LineLimits, LinePlace } from "./panel-sizes";
import { classes } from "./part";
import { followPointer } from "./pointer-drag";
import "./panel-line.css";

export type PanelsOrientation = "horizontal" | "vertical";

export const stepPx = 8;
export const largeStepPx = 32;

const isRightToLeft = (element: Element) =>
  getComputedStyle(element).direction === "rtl";

function followHand(
  event: PointerEvent<HTMLElement>,
  orientation: PanelsOrientation,
  hand: LineHand,
  onHeldChange: ((held: boolean) => void) | undefined,
) {
  const across = orientation === "horizontal";
  const sign = across && isRightToLeft(event.currentTarget) ? -1 : 1;
  const hold = hand.take();
  followPointer(event, {
    cursor: across ? "col-resize" : "row-resize",
    draw: (x, y) => hold.draw((across ? x : y) * sign),
    drop: () => {
      hold.drop();
      onHeldChange?.(false);
    },
  });
  onHeldChange?.(true);
}

const signs: Readonly<
  Record<PanelsOrientation, Readonly<Record<string, number>>>
> = {
  horizontal: { ArrowLeft: -1, ArrowRight: 1 },
  vertical: { ArrowUp: -1, ArrowDown: 1 },
};

function moveByKey(
  event: KeyboardEvent<HTMLElement>,
  orientation: PanelsOrientation,
  hand: LineHand,
): boolean {
  if (event.altKey || event.ctrlKey || event.metaKey) return false;
  const sign = signs[orientation][event.key];
  if (sign !== undefined) {
    const turned =
      orientation === "horizontal" && isRightToLeft(event.currentTarget);
    const px = event.shiftKey ? largeStepPx : stepPx;
    hand.step(sign * px * (turned ? -1 : 1), event.repeat);
    return true;
  }
  if (event.key === "Home") hand.toEnd("least");
  else if (event.key === "End") hand.toEnd("most");
  else if (event.key === "Enter") hand.toggle();
  else return false;
  return true;
}

// Where the line stands, for a screen reader.
export function sayPlace(
  line: HTMLElement,
  { least, most, foldsAt = {} }: LineLimits,
  { size }: LinePlace,
): void {
  const values = {
    "aria-valuemin": foldsAt.before ?? least,
    "aria-valuemax": foldsAt.after ?? most,
    "aria-valuenow": size,
  };
  for (const [name, value] of Object.entries(values))
    line.setAttribute(name, `${Math.round(value)}`);
  line.setAttribute("aria-valuetext", `${Math.round(size)} px`);
}

export interface PanelResizeHandleProps extends Omit<
  ComponentProps<"div">,
  "children" | "role"
> {
  /** Returns the drag handler that resizes adjacent panels on pointer capture, or `undefined` when locked. */
  readonly hand: () => LineHand | undefined;
  /** Panel arrangement: `horizontal` places panels side by side, and `vertical` stacks them. */
  readonly orientation?: PanelsOrientation;
  /** Renders a visible divider line; disable it when distinct panel backgrounds already separate them. */
  readonly showLine?: boolean;
  /** Disables interaction and renders it in a muted state. */
  readonly disabled?: boolean;
  /** Called with `true` when dragging starts and `false` when released. */
  readonly onHeldChange?: (held: boolean) => void;
}

// The line between two panels, by hand and by key. It knows nothing of the panels; `hand` does.
export function PanelResizeHandle({
  hand,
  orientation = "horizontal",
  showLine = true,
  disabled = false,
  onHeldChange,
  className,
  onPointerDown,
  onMouseDown,
  onKeyDown,
  onDoubleClick,
  ...rest
}: PanelResizeHandleProps) {
  return (
    <div
      role="separator"
      tabIndex={disabled ? undefined : 0}
      aria-orientation={
        orientation === "horizontal" ? "vertical" : "horizontal"
      }
      aria-disabled={disabled || undefined}
      data-panels={orientation}
      data-line={showLine || undefined}
      className={classes("ui-panel-line", className)}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        const mover = hand();
        if (disabled || event.button !== 0 || !event.isPrimary || !mover)
          return;
        followHand(event, orientation, mover, onHeldChange);
      }}
      onMouseDown={(event) => {
        onMouseDown?.(event);
        // Neither text is marked from here nor does a field lose the focus.
        event.preventDefault();
      }}
      onDoubleClick={(event) => {
        onDoubleClick?.(event);
        if (!disabled) hand()?.toNormal();
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        const mover = hand();
        if (disabled || event.defaultPrevented || !mover) return;
        if (moveByKey(event, orientation, mover)) event.preventDefault();
      }}
      {...rest}
    >
      <span aria-hidden className="ui-panel-line__grip" />
    </div>
  );
}
