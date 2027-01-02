"use client";

import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import type { LucideIcon } from "lucide-react";
import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  useRef,
} from "react";
import { Button, type ButtonTone } from "./button";
import {
  DialogCloseButton,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogIcon,
  DialogTitle,
  useEasedHeight,
} from "./dialog";
import { Icon } from "./icon";
import {
  type PortalContainer,
  TriggerHost,
  usePopupFocus,
  useOverlaysDisabled,
  usePortalContainer,
  useTriggerRef,
} from "./portal-host";
import {
  type Emphasis,
  insideStrongGround,
  strongGround,
} from "./strong-ground";
import { type UiTexts, useUiText } from "./ui-text";
import "./alert-dialog.css";

export {
  DialogBody as AlertDialogBody,
  DialogClose as AlertDialogClose,
  DialogCloseButton as AlertDialogCloseButton,
  DialogDescription as AlertDialogDescription,
  DialogFooter as AlertDialogFooter,
  DialogHeader as AlertDialogHeader,
  DialogIcon as AlertDialogIcon,
  DialogTitle as AlertDialogTitle,
} from "./dialog";
import { classes } from "./part";

const texts: UiTexts<"cancel"> = {
  ja: { cancel: "キャンセル" },
  zh: { cancel: "取消" },
  "zh-Hant": { cancel: "取消" },
  ko: { cancel: "취소" },
  fr: { cancel: "Annuler" },
  en: { cancel: "Cancel" },
};

export type AlertDialogProps = Readonly<
  ComponentProps<typeof BaseAlertDialog.Root>
> & {
  /**
   * Prevents closing with Escape or the close button, so only `open` can close it. Use it for steps that must be
   * completed.
   */
  readonly locked?: boolean;
};

export function AlertDialog({
  locked = false,
  onOpenChange,
  ...rest
}: AlertDialogProps) {
  return (
    <TriggerHost>
      <BaseAlertDialog.Root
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

export type AlertDialogTriggerProps = Readonly<
  ComponentProps<typeof BaseAlertDialog.Trigger>
>;

export function AlertDialogTrigger({ ref, ...rest }: AlertDialogTriggerProps) {
  return <BaseAlertDialog.Trigger ref={useTriggerRef(ref)} {...rest} />;
}

export type AlertDialogContentProps = Readonly<
  Omit<ComponentProps<typeof BaseAlertDialog.Popup>, "className">
> & {
  /**
   * Sets the visual weight: `strong` applies a dark background, while ordinary deletions stay `quiet`. Use `strong` for
   * irreversible decisions with serious consequences.
   */
  readonly emphasis?: Emphasis;
  /**
   * Sets the background color when `emphasis="strong"`: `warning` for risky actions, or `danger` for destructive ones.
   */
  readonly tone?: "neutral" | "warning" | "danger";
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`. */
  readonly container?: PortalContainer;
  /** Adds CSS classes to the backdrop overlay behind the popup. */
  readonly backdropClassName?: string;
};

export function AlertDialogContent({
  ref,
  emphasis = "quiet",
  tone = "neutral",
  className,
  container,
  backdropClassName,
  initialFocus,
  children,
  ...rest
}: AlertDialogContentProps) {
  const isStrong = emphasis === "strong";
  const [hold, popup] = usePopupFocus(ref);
  return (
    <BaseAlertDialog.Portal container={usePortalContainer(container)}>
      <BaseAlertDialog.Backdrop
        forceRender
        className={classes("ui-dialog__backdrop", backdropClassName)}
      />
      <BaseAlertDialog.Popup
        ref={useEasedHeight(hold)}
        initialFocus={initialFocus ?? popup}
        className={classes(
          "ui-dialog ui-dialog--small",
          isStrong && strongGround,
          className,
        )}
        data-tone={isStrong ? tone : undefined}
        {...rest}
      >
        {isStrong ? (
          <div className={insideStrongGround(tone)}>{children}</div>
        ) : (
          children
        )}
      </BaseAlertDialog.Popup>
    </BaseAlertDialog.Portal>
  );
}

export interface ConfirmDialogProps {
  /** Shows the dialog when `true`. Reset it to `false` inside `onConfirm` and `onCancel`. */
  readonly open: boolean;
  /** A concise confirmation question naming the target item. */
  readonly title: ReactNode;
  /** Explanatory content below the title describing what happens on confirmation. */
  readonly body?: ReactNode;
  /** The confirm button label, ideally a specific action verb such as “Delete”. */
  readonly confirmLabel: ReactNode;
  /** Called when the user confirms. Close the dialog via `open` once the action finishes. */
  readonly onConfirm: () => void;
  /** Called when the user cancels, clicks the close button, or presses Escape. */
  readonly onCancel: () => void;
  /** An icon representing the action, displayed above the title. */
  readonly icon?: LucideIcon;
  /** The confirm button color: `danger` for deletions, `warning` for risky actions, or `primary` otherwise. */
  readonly tone?: Extract<ButtonTone, "primary" | "danger" | "warning">;
  /** Sets the visual weight: `quiet` for standard deletions, or `strong` only for severe, irreversible consequences. */
  readonly emphasis?: Emphasis;
  /** Overrides the default label of the cancel button. */
  readonly cancelLabel?: string;
  /** Overrides the default label of the close button. */
  readonly closeLabel?: string;
  /** Prevents closing and disables buttons while the confirmed action is in progress. */
  readonly locked?: boolean;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** Inline styles applied to the root element. */
  readonly style?: CSSProperties;
  /** The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`. */
  readonly container?: PortalContainer;
}

const iconToneByTone = {
  primary: "accent",
  danger: "danger",
  warning: "warning",
} as const;

export function ConfirmDialog({
  open,
  title,
  body,
  confirmLabel,
  onConfirm,
  onCancel,
  icon,
  tone = "primary",
  emphasis,
  cancelLabel,
  closeLabel,
  locked = false,
  className,
  style,
  container,
}: ConfirmDialogProps) {
  const text = useUiText(texts, { cancel: cancelLabel });
  const cancel = useRef<HTMLButtonElement>(null);
  return (
    <AlertDialog
      open={open}
      locked={locked}
      onOpenChange={(next) => {
        if (!next) onCancel();
      }}
    >
      <AlertDialogContent
        emphasis={emphasis}
        tone={tone === "primary" ? "neutral" : tone}
        className={className}
        style={style}
        container={container}
        initialFocus={cancel}
      >
        <DialogHeader>
          {icon && (
            <DialogIcon tone={iconToneByTone[tone]}>
              <Icon icon={icon} size={20} />
            </DialogIcon>
          )}
          <DialogTitle>{title}</DialogTitle>
          {body !== undefined && (
            <DialogDescription render={<div />}>{body}</DialogDescription>
          )}
          <DialogCloseButton label={closeLabel} disabled={locked} />
        </DialogHeader>
        <DialogFooter>
          <Button
            ref={cancel}
            tone="ghost"
            disabled={locked}
            onClick={onCancel}
          >
            {text.cancel}
          </Button>
          <Button
            tone={tone}
            leading={icon && <Icon icon={icon} />}
            disabled={locked}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </DialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
