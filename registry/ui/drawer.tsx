"use client";

import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import { X } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  use,
  useCallback,
} from "react";
import { IconButton } from "./button";
import "./drawer.css";
import { followPull, leaveToList, type PullSide } from "./drawer-pull";
import { Icon } from "./icon";
import {
  type PortalContainer,
  TriggerHost,
  usePopupFocus,
  useOverlaysDisabled,
  usePortalContainer,
  useTriggerRef,
} from "./portal-host";
import { ScrollArea } from "./scroll-area";
import { type UiTexts, useUiText } from "./ui-text";
import { classes } from "./part";

type Styled<Props> = Readonly<Omit<Props, "className">> & {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
};

const texts: UiTexts<"close"> = {
  ja: { close: "閉じる" },
  zh: { close: "关闭" },
  "zh-Hant": { close: "關閉" },
  ko: { close: "닫기" },
  fr: { close: "Fermer" },
  en: { close: "Close" },
};

export type DrawerSide = PullSide;

const swipeBySide = {
  right: "right",
  left: "left",
  bottom: "down",
  top: "up",
} as const;

const SideContext = createContext<DrawerSide>("right");

export type DrawerProps = Readonly<
  Omit<ComponentProps<typeof BaseDrawer.Root>, "children" | "swipeDirection">
> & {
  /** The edge the drawer slides in from and swipes back toward; `bottom` renders a mobile sheet. */
  readonly side?: DrawerSide;
  /** The trigger and the `DrawerContent`. */
  readonly children?: ReactNode;
};

export function Drawer({ side = "right", children, ...rest }: DrawerProps) {
  return (
    <BaseDrawer.Root
      swipeDirection={swipeBySide[side]}
      {...rest}
      {...useOverlaysDisabled()}
    >
      <TriggerHost>
        <SideContext value={side}>{children}</SideContext>
      </TriggerHost>
    </BaseDrawer.Root>
  );
}

export type DrawerTriggerProps = Readonly<
  ComponentProps<typeof BaseDrawer.Trigger>
>;

export function DrawerTrigger({ ref, ...rest }: DrawerTriggerProps) {
  return <BaseDrawer.Trigger ref={useTriggerRef(ref)} {...rest} />;
}

export type DrawerSize = "regular" | "large";

export type DrawerContentProps = Styled<
  ComponentProps<typeof BaseDrawer.Popup>
> & {
  /**
   * `large` fits detailed forms or tables: 640 px wide on the side (vs. 420) and 960 px as a bottom sheet (vs. 640).
   */
  readonly size?: DrawerSize;
  /** The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`. */
  readonly container?: PortalContainer;
  /** Adds CSS classes to the backdrop overlay behind the popup. */
  readonly backdropClassName?: string;
};

export function DrawerContent({
  ref,
  size = "regular",
  container,
  className,
  backdropClassName,
  initialFocus,
  children,
  ...rest
}: DrawerContentProps) {
  const [hold, popup] = usePopupFocus(ref);
  const side = use(SideContext);
  const sheet = side === "bottom" || side === "top";
  const pull = useCallback(
    (content: HTMLElement | null) => {
      const drawer = content?.closest<HTMLElement>(".ui-drawer");
      if (!drawer) return undefined;
      const letPull = followPull(drawer, side, [
        ...drawer.querySelectorAll<HTMLElement>(".ui-drawer__far > span"),
      ]);
      const letList = sheet ? undefined : leaveToList(drawer);
      return () => {
        letPull();
        letList?.();
      };
    },
    [side, sheet],
  );
  return (
    <BaseDrawer.Portal container={usePortalContainer(container)}>
      <BaseDrawer.Backdrop
        className={classes("ui-drawer__backdrop", backdropClassName)}
      />
      <BaseDrawer.Viewport
        className={`ui-drawer__viewport ui-drawer__viewport--${side}`}
      >
        <BaseDrawer.Popup
          ref={hold}
          initialFocus={initialFocus ?? popup}
          className={classes(
            "ui-drawer ui-lined",
            `ui-drawer--${side}`,
            !sheet && "ui-drawer--afloat",
            size === "large" && "ui-drawer--large",
            className,
          )}
          {...rest}
        >
          {sheet && <span aria-hidden className="ui-drawer__handle" />}
          {!sheet && (
            <span aria-hidden className="ui-drawer__far ui-drawer__far--ground">
              <span />
            </span>
          )}
          <BaseDrawer.Content ref={pull} className="ui-drawer__content">
            {children}
          </BaseDrawer.Content>
          {!sheet && (
            <span aria-hidden className="ui-drawer__far ui-drawer__far--line">
              <span className="ui-lined" />
            </span>
          )}
        </BaseDrawer.Popup>
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  );
}

export type DrawerHeaderProps = Readonly<ComponentProps<"header">>;

export function DrawerHeader({ className, ...rest }: DrawerHeaderProps) {
  return (
    <header className={classes("ui-drawer__header", className)} {...rest} />
  );
}

export type DrawerTitleProps = Styled<ComponentProps<typeof BaseDrawer.Title>>;

export function DrawerTitle({ className, ...rest }: DrawerTitleProps) {
  return (
    <BaseDrawer.Title
      className={classes("ui-drawer__title", className)}
      {...rest}
    />
  );
}

export type DrawerDescriptionProps = Styled<
  ComponentProps<typeof BaseDrawer.Description>
>;

export function DrawerDescription({
  className,
  ...rest
}: DrawerDescriptionProps) {
  return (
    <BaseDrawer.Description
      className={classes("ui-drawer__description", className)}
      {...rest}
    />
  );
}

export type DrawerBodyProps = Readonly<ComponentProps<"div">>;

// What scrolls between the header and the footer; the bar lies at the edge of the drawer.
export function DrawerBody({
  ref,
  className,
  children,
  ...rest
}: DrawerBodyProps) {
  return (
    <ScrollArea
      className="ui-drawer__scroll"
      viewportRef={ref}
      viewportClassName={classes("ui-drawer__body", className)}
      viewportProps={rest}
    >
      {children}
    </ScrollArea>
  );
}

export type DrawerFooterProps = Readonly<ComponentProps<"footer">>;

export function DrawerFooter({ className, ...rest }: DrawerFooterProps) {
  return (
    <footer
      className={classes(
        "ui-drawer__footer ui-button-row ui-button-row--end",
        className,
      )}
      {...rest}
    />
  );
}

export type DrawerCloseProps = Styled<
  ComponentProps<typeof BaseDrawer.Close>
> & {
  /** The accessible name of the close button. When using `render`, you provide the button and its label yourself. */
  readonly label?: string;
};

export function DrawerClose({
  label,
  render,
  className,
  children,
  ...rest
}: DrawerCloseProps) {
  const text = useUiText(texts, { close: label });
  if (render !== undefined)
    return (
      <BaseDrawer.Close render={render} className={className} {...rest}>
        {children}
      </BaseDrawer.Close>
    );
  return (
    <BaseDrawer.Close
      render={
        <IconButton label={text.close} tone="plain" tooltipAlign="end">
          {children ?? <Icon icon={X} size={20} />}
        </IconButton>
      }
      className={classes("ui-drawer__close", className)}
      {...rest}
    />
  );
}
