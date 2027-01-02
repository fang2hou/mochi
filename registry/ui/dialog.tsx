"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  type Ref,
  type RefCallback,
  useCallback,
} from "react";
import { IconButton } from "./button";
import "./dialog.css";
import { Icon } from "./icon";
import {
  type PortalContainer,
  TriggerHost,
  usePopupFocus,
  useOverlaysDisabled,
  usePortalContainer,
  useTriggerRef,
} from "./portal-host";
import { ScrollArea, type ScrollAreaProps } from "./scroll-area";
import { type UiTexts, useUiText } from "./ui-text";
import { classes } from "./part";
import { useJoinedRef } from "./use-joined-ref";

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

const milliseconds = (token: string) =>
  Number.parseFloat(token) * (token.trim().endsWith("ms") ? 1 : 1000);

const boxOf = (element: HTMLElement, view: Window) => {
  const style = view.getComputedStyle(element);
  return {
    width: `${element.offsetWidth}px`,
    height: `${element.offsetHeight}px`,
    borderRadius: style.borderTopLeftRadius,
    "--ui-dialog-padding": style.getPropertyValue("--ui-dialog-padding"),
    "--ui-dialog-gap": style.getPropertyValue("--ui-dialog-gap"),
  };
};

// A dialog whose content or size changes while it is open eases to its new box instead of jumping. With the window it
// goes along at once.
export function useEasedHeight<Target extends HTMLElement>(
  ref: Ref<Target> | undefined,
): RefCallback<Target> {
  const ease = useCallback((element: Target | null) => {
    if (element === null) return undefined;
    const view = element.ownerDocument.defaultView ?? window;
    const room = () => `${view.innerWidth} ${view.innerHeight}`;
    let settled: ReturnType<typeof boxOf> | undefined;
    let settledIn = room();
    let easing = false;
    const observer = new view.ResizeObserver(() => {
      if (easing) return;
      const from = settled;
      const to = boxOf(element, view);
      const resized = settledIn !== room();
      settled = to;
      settledIn = room();
      if (
        from === undefined ||
        resized ||
        (from.width === to.width && from.height === to.height) ||
        view.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      const style = view.getComputedStyle(element);
      easing = true;
      const motion = element.animate(
        [from, to].map((box) => ({
          ...box,
          maxHeight: "none",
          overflow: "clip",
        })),
        {
          duration: milliseconds(
            style.getPropertyValue("--duration-screen") || "240ms",
          ),
          easing: style.getPropertyValue("--ease-arrive").trim() || "ease-out",
        },
      );
      const done = () => {
        easing = false;
      };
      motion.addEventListener("finish", done);
      motion.addEventListener("cancel", done);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return useJoinedRef(ease, ref);
}

// A press outside leaves it open, or a slip would lose what was typed; `disablePointerDismissal={false}` has it close.
export type DialogProps = Readonly<ComponentProps<typeof BaseDialog.Root>> & {
  /**
   * Prevents closing with Escape or the close button, so only `open` can close it. Use it for steps that must be
   * completed.
   */
  readonly locked?: boolean;
};

export function Dialog({
  locked = false,
  disablePointerDismissal = true,
  onOpenChange,
  ...rest
}: DialogProps) {
  return (
    <TriggerHost>
      <BaseDialog.Root
        disablePointerDismissal={disablePointerDismissal}
        onOpenChange={(open, details) => {
          if (locked && !open) {
            details.cancel();
            return;
          }
          onOpenChange?.(open, details);
        }}
        {...rest}
        {...useOverlaysDisabled()}
      />
    </TriggerHost>
  );
}

export type DialogTriggerProps = Readonly<
  ComponentProps<typeof BaseDialog.Trigger>
>;

export function DialogTrigger({ ref, ...rest }: DialogTriggerProps) {
  return <BaseDialog.Trigger ref={useTriggerRef(ref)} {...rest} />;
}

export type DialogSize = "small" | "regular" | "large" | "wide" | "full";

export type DialogContentProps = Styled<
  ComponentProps<typeof BaseDialog.Popup>
> & {
  /** `small` for brief prompts, `large` for long forms, `wide` for two columns, and `full` to fill the window. */
  readonly size?: DialogSize;
  /**
   * Keeps a constant height regardless of content, always on for `full`. Use it for tabs, steps, or dynamic previews.
   */
  readonly fixedHeight?: boolean;
  /** The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`. */
  readonly container?: PortalContainer;
  /** Keeps the content mounted in the DOM while closed so typed input is preserved. */
  readonly keepMounted?: boolean;
  /** Adds CSS classes to the backdrop overlay behind the popup. */
  readonly backdropClassName?: string;
};

export function DialogContent({
  ref,
  size = "regular",
  fixedHeight = false,
  className,
  container,
  keepMounted,
  backdropClassName,
  initialFocus,
  ...rest
}: DialogContentProps) {
  const [hold, popup] = usePopupFocus(ref);
  return (
    <BaseDialog.Portal
      container={usePortalContainer(container)}
      keepMounted={keepMounted}
    >
      <BaseDialog.Backdrop
        forceRender
        className={classes("ui-dialog__backdrop", backdropClassName)}
      />
      <BaseDialog.Popup
        ref={useEasedHeight(hold)}
        initialFocus={initialFocus ?? popup}
        className={classes("ui-dialog", `ui-dialog--${size}`, className)}
        data-fixed-height={fixedHeight || undefined}
        {...rest}
      />
    </BaseDialog.Portal>
  );
}

export type DialogHeaderProps = Styled<ComponentProps<"header">>;

// Lays out an optional DialogIcon, the title with its description, and the close button.
export function DialogHeader({ className, ...rest }: DialogHeaderProps) {
  return (
    <header className={classes("ui-dialog__header", className)} {...rest} />
  );
}

export type DialogIconProps = Styled<ComponentProps<"span">> & {
  /**
   * The icon color: `danger` for destructive actions, `warning` for risks, `ai` for agent actions, or `accent`
   * otherwise.
   */
  readonly tone?: "accent" | "ai" | "danger" | "warning";
};

export function DialogIcon({
  tone = "accent",
  className,
  ...rest
}: DialogIconProps) {
  return (
    <span
      className={classes(
        "ui-dialog__icon",
        `ui-dialog__icon--${tone}`,
        className,
      )}
      {...rest}
    />
  );
}

export type DialogTitleProps = Styled<
  ComponentProps<typeof BaseDialog.Title>
> & {
  /** The title size. Use `large` for standalone full-topic dialogs such as welcome screens. */
  readonly size?: "regular" | "large";
};

export function DialogTitle({
  size = "regular",
  className,
  ...rest
}: DialogTitleProps) {
  return (
    <BaseDialog.Title
      className={classes(
        "ui-dialog__title",
        size === "large" && "ui-dialog__title--large",
        className,
      )}
      {...rest}
    />
  );
}

export type DialogDescriptionProps = Styled<
  ComponentProps<typeof BaseDialog.Description>
>;

export function DialogDescription({
  className,
  ...rest
}: DialogDescriptionProps) {
  return (
    <BaseDialog.Description
      className={classes("ui-dialog__description", className)}
      {...rest}
    />
  );
}

export type DialogBodyProps = Styled<ComponentProps<"div">> & {
  /**
   * Removes the padding so content reaches the dialog edges. Use it for tables, full-bleed images, or independently
   * scrolling columns.
   */
  readonly flush?: boolean;
  /** Defines divided columns using a `grid-template-columns` value, stacking vertically on narrow viewports. */
  readonly columns?: string;
};

// The part that gives way when the dialog is taller than the window.
export function DialogBody({
  flush = false,
  columns,
  className,
  style,
  ...rest
}: DialogBodyProps) {
  return (
    <div
      className={classes("ui-dialog__body", className)}
      data-flush={flush || undefined}
      data-columns={columns === undefined ? undefined : ""}
      style={{ "--ui-dialog-columns": columns, ...style } as CSSProperties}
      {...rest}
    />
  );
}

export type DialogScrollProps = ScrollAreaProps;

// What scrolls between the header and the footer, or one column of a flush body. The bar lies at the edge, the content
// keeps the padding of the dialog.
export function DialogScroll({ className, ...rest }: DialogScrollProps) {
  return (
    <ScrollArea className={classes("ui-dialog__scroll", className)} {...rest} />
  );
}

export type DialogFooterProps = Styled<ComponentProps<"footer">>;

export function DialogFooter({ className, ...rest }: DialogFooterProps) {
  return (
    <footer
      className={classes(
        "ui-dialog__footer ui-button-row ui-button-row--end",
        className,
      )}
      {...rest}
    />
  );
}

export type DialogCloseProps = Readonly<
  ComponentProps<typeof BaseDialog.Close>
>;

// Closes on press; give it a look with `render={<Button tone="ghost" />}`.
export function DialogClose(props: DialogCloseProps) {
  return <BaseDialog.Close {...props} />;
}

export type DialogCloseButtonProps = Styled<
  Omit<ComponentProps<typeof BaseDialog.Close>, "render">
> & {
  /** Overrides the default label of the close button. */
  readonly label?: string;
  /** Custom icon inside the button. Defaults to an X icon. */
  readonly children?: ReactNode;
};

export function DialogCloseButton({
  label,
  className,
  children,
  ...rest
}: DialogCloseButtonProps) {
  const text = useUiText(texts, { close: label });
  return (
    <BaseDialog.Close
      render={
        <IconButton label={text.close} tone="plain" tooltipAlign="end">
          {children ?? <Icon icon={X} size={20} />}
        </IconButton>
      }
      className={classes("ui-dialog__close", className)}
      {...rest}
    />
  );
}
