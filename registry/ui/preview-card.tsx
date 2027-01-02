"use client";

import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import type { ComponentProps, ReactNode } from "react";
import { InlineMeta, type InlineMetaProps } from "./metadata";
import { viewportMargin } from "./floating-placement";
import {
  type PortalContainer,
  TriggerHost,
  usePopupSide,
  usePortalContainer,
  useTriggerRef,
} from "./portal-host";
import { popMotion } from "./presence";
import { classes, type PartProps, usePart } from "./part";
import "./preview-card.css";

export type PreviewCardProps = Readonly<
  ComponentProps<typeof BasePreviewCard.Root>
>;

export function PreviewCard(props: PreviewCardProps) {
  return (
    <TriggerHost>
      <BasePreviewCard.Root {...props} />
    </TriggerHost>
  );
}

export type PreviewCardTriggerProps = Readonly<
  Omit<ComponentProps<typeof BasePreviewCard.Trigger>, "className">
> & {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
};

export function PreviewCardTrigger({
  ref,
  className,
  ...rest
}: PreviewCardTriggerProps) {
  return (
    <BasePreviewCard.Trigger
      ref={useTriggerRef(ref)}
      className={classes("ui-preview-card__trigger ui-touch", className)}
      {...rest}
    />
  );
}

type PositionerProps = ComponentProps<typeof BasePreviewCard.Positioner>;

export type PreviewCardContentProps = Readonly<
  Omit<ComponentProps<typeof BasePreviewCard.Popup>, "className">
> & {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** Preferred side of the trigger to open on, flipping automatically when space is insufficient. */
  readonly side?: PositionerProps["side"];
  /** Alignment along the trigger edge, or centered. */
  readonly align?: PositionerProps["align"];
  /** Gap between the trigger and popup, in pixels. */
  readonly sideOffset?: PositionerProps["sideOffset"];
  /** Shifts the popup along the alignment axis, in pixels. */
  readonly alignOffset?: PositionerProps["alignOffset"];
  /** Custom positioning target overriding the trigger, accepting an element, ref, virtual element, or getter. */
  readonly anchor?: PositionerProps["anchor"];
  /** The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`. */
  readonly container?: PortalContainer | null;
};

export function PreviewCardContent({
  className,
  side = "bottom",
  align = "start",
  sideOffset = 6,
  alignOffset,
  anchor,
  container,
  ...rest
}: PreviewCardContentProps) {
  const [drawnOn, hold] = usePopupSide(anchor);
  return (
    <BasePreviewCard.Portal container={usePortalContainer(container)}>
      <BasePreviewCard.Positioner
        ref={hold}
        className={classes("ui-preview-card__positioner", drawnOn)}
        positionMethod="fixed"
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        anchor={anchor}
        collisionPadding={viewportMargin}
      >
        <BasePreviewCard.Popup
          className={classes("ui-preview-card", popMotion, className)}
          {...rest}
        />
      </BasePreviewCard.Positioner>
    </BasePreviewCard.Portal>
  );
}

export interface PreviewCardHeaderProps extends ComponentProps<"div"> {
  /** Leading visual for the item on the left, typically an `Avatar`. */
  readonly mark?: ReactNode;
}

// The title with its quiet line, beside the mark.
export function PreviewCardHeader({
  mark,
  className,
  children,
  ...rest
}: PreviewCardHeaderProps) {
  return (
    <div {...rest} className={classes("ui-preview-card__head", className)}>
      {mark}
      <div className="ui-preview-card__lines ui-ink-box">{children}</div>
    </div>
  );
}

export function PreviewCardTitle(props: PartProps<"div">) {
  return usePart("p", "ui-preview-card__title", props);
}

// The one or two facts one looks for first, all in one weight.
export function PreviewCardMeta({
  className,
  ...rest
}: Omit<InlineMetaProps, "uniform">) {
  return (
    <InlineMeta
      uniform
      className={classes("ui-preview-card__detail", className)}
      {...rest}
    />
  );
}

// A few lines; what is longer ends in an ellipsis and stands behind the link.
export function PreviewCardText(props: PartProps<"div">) {
  return usePart("p", "ui-preview-card__text", props);
}
