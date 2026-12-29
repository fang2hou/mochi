"use client";

import type { Placement, VirtualElement } from "@floating-ui/dom";
import {
  type CSSProperties,
  type ReactNode,
  type RefObject,
  useRef,
} from "react";
import { classes } from "./part";
import { Popover, PopoverContent } from "./popover";
import type { PortalContainer } from "./portal-host";
import "./anchored-popover.css";

export interface AnchoredPopoverProps {
  readonly open: boolean;
  readonly anchor: RefObject<HTMLElement | VirtualElement | null>;
  readonly onClose: () => void;
  readonly children: ReactNode;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly id?: string;
  readonly role?: string;
  readonly label?: string;
  readonly placement?: Placement;
  readonly gap?: number;
  readonly disablePointerDismissal?: boolean;
  readonly focusOnOpen?: boolean;
  readonly returnFocus?: boolean;
  readonly lockSide?: boolean;
  readonly staysOnAxis?: boolean;
  readonly container?: PortalContainer;
}

/** @deprecated Use `Popover` of `popover`, with `anchor` on its `PopoverContent`. */
export function AnchoredPopover({
  open,
  anchor,
  onClose,
  className,
  role = "dialog",
  label,
  placement = "bottom-start",
  gap,
  disablePointerDismissal,
  focusOnOpen = false,
  returnFocus = true,
  staysOnAxis = false,
  ...rest
}: AnchoredPopoverProps) {
  const popup = useRef<HTMLDivElement>(null);
  const [side, align = "center"] = placement.split("-") as [
    "top" | "bottom" | "left" | "right",
    ("start" | "end")?,
  ];
  return (
    <Popover
      open={open}
      disablePointerDismissal={disablePointerDismissal}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <PopoverContent
        {...rest}
        ref={popup}
        role={role}
        aria-label={label}
        className={classes("ui-anchored-popover", className)}
        anchor={() => anchor.current}
        side={side}
        align={align}
        sideOffset={gap}
        collisionAvoidance={
          staysOnAxis ? { fallbackAxisSide: "none" } : undefined
        }
        initialFocus={focusOnOpen ? popup : undefined}
        finalFocus={returnFocus ? undefined : false}
      />
    </Popover>
  );
}
