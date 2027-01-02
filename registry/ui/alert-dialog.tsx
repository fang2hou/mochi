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
  /** Neither Escape nor a close button closes it, only `open` does. For a step that must be finished. */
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
   * `strong` gives it a deep ground, for a decision with heavy consequences that cannot be taken back. An ordinary
   * delete stays `quiet`.
   */
  readonly emphasis?: Emphasis;
  /** The colour of the deep ground with `emphasis="strong"`: `warning` for a risk, `danger` for a loss. */
  readonly tone?: "neutral" | "warning" | "danger";
  /** Adds classes to its outermost element. */
  readonly className?: string;
  /** Where it is put in the page, such as a shadow root. Without it that is the end of the body. */
  readonly container?: PortalContainer;
  /** Adds classes to the layer that dims the page behind it. */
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
  /** Shows the dialog. Set it back to `false` in `onConfirm` and `onCancel`. */
  readonly open: boolean;
  /** The question, short and with the thing it is about. */
  readonly title: ReactNode;
  /** What follows from a yes, below the title. */
  readonly body?: ReactNode;
  /** The text of the button that does it, best the verb itself, such as “Delete”. */
  readonly confirmLabel: ReactNode;
  /** Called when the user confirms. Close the dialog by `open` once the work is done. */
  readonly onConfirm: () => void;
  /** Called when the user cancels, closes the dialog or presses Escape. */
  readonly onCancel: () => void;
  /** An icon for what is asked, over the title. */
  readonly icon?: LucideIcon;
  /**
   * The colour of the confirming button: `danger` for what deletes, `warning` for what is risky, otherwise `primary`.
   */
  readonly tone?: Extract<ButtonTone, "primary" | "danger" | "warning">;
  /** `strong` only where the consequence is heavy and cannot be taken back. An ordinary delete stays `quiet`. */
  readonly emphasis?: Emphasis;
  /** Your own words for the button that cancels. */
  readonly cancelLabel?: string;
  /** Your own words for the button that closes the dialog. */
  readonly closeLabel?: string;
  /** Keeps the dialog open and its buttons at rest while the confirmed work runs. */
  readonly locked?: boolean;
  /** Adds classes to its outermost element. */
  readonly className?: string;
  /** Inline styles for its outermost element. */
  readonly style?: CSSProperties;
  /** Where it is put in the page, such as a shadow root. Without it that is the end of the body. */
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
