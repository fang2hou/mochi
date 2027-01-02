"use client";

import { Toast as BaseToast } from "@base-ui/react/toast";
import { X } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type PointerEvent,
  type ReactNode,
  use,
  useEffect,
  useId,
  useRef,
} from "react";
import { Button, IconButton } from "./button";
import { successGlow } from "./success-glow";
import { Icon } from "./icon";
import { type PortalContainer, usePortalContainer } from "./portal-host";
import { StateSign } from "./state-sign";
import "./notice.css";
import "./toast.css";
import { type UiTexts, useUiText } from "./ui-text";
import { classes } from "./part";

const texts: UiTexts<"close"> = {
  ja: { close: "通知を閉じる" },
  zh: { close: "关闭通知" },
  "zh-Hant": { close: "關閉通知" },
  ko: { close: "알림 닫기" },
  fr: { close: "Fermer la notification" },
  en: { close: "Dismiss notification" },
};

export type ToastTone = "neutral" | "success" | "danger";

export interface ToastData {
  // Anything in place of the one action button, such as a button of the app's own.
  readonly action?: ReactNode;
  readonly closable?: boolean;
}

export type ToastOptions = Parameters<
  ReturnType<typeof BaseToast.useToastManager<ToastData>>["add"]
>[0];

export const useToast = () => BaseToast.useToastManager<ToastData>();

// For code outside React: pass the result to `ToastProvider` as `toastManager`.
export const createToaster = BaseToast.createToastManager;

const toneOf = (type: string | undefined): ToastTone =>
  type === "success"
    ? "success"
    : type === "danger" || type === "error"
      ? "danger"
      : "neutral";

const arrivedMs = 240;

// The browser knows whether the user has just done something; a toast that comes by itself does not glow.
function SuccessSign() {
  const place = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (place.current !== null && navigator.userActivation?.isActive)
      successGlow(place.current, { after: arrivedMs });
  }, []);
  return (
    <span ref={place} className="ui-toast__light">
      <StateSign tone="success" />
    </span>
  );
}

// A mouse marks the words, a finger on them pushes the toast away.
const leaveWordsToMouse = (event: PointerEvent<HTMLElement>) =>
  event.currentTarget.toggleAttribute(
    "data-base-ui-swipe-ignore",
    event.pointerType === "mouse",
  );

function Toasts({ closeLabel }: { readonly closeLabel: string | undefined }) {
  const { toasts } = useToast();
  const text = useUiText(texts, { close: closeLabel });
  return toasts.map((toast) => {
    const tone = toneOf(toast.type);
    const sign = (
      <span className="ui-notice__sign ui-toast__sign">
        {tone === "success" ? <SuccessSign /> : <StateSign tone={tone} />}
      </span>
    );
    const hasTitle = toast.title !== undefined;
    return (
      <BaseToast.Root key={toast.id} toast={toast} className="ui-toast">
        <BaseToast.Content
          className="ui-notice ui-lined ui-toast__content"
          data-tone={tone}
          data-emphasis="quiet"
        >
          <div className="ui-notice__head">
            <div className="ui-notice__row">
              <div
                className="ui-notice__text"
                onPointerDownCapture={leaveWordsToMouse}
              >
                {hasTitle && (
                  <BaseToast.Title className="ui-notice__title">
                    {sign}
                    {toast.title}
                  </BaseToast.Title>
                )}
                {toast.description !== undefined && (
                  <BaseToast.Description className="ui-notice__body">
                    {!hasTitle && sign}
                    {toast.description}
                  </BaseToast.Description>
                )}
              </div>
              {(toast.data?.action !== undefined ||
                toast.actionProps !== undefined) && (
                <div className="ui-notice__actions">
                  {toast.data?.action}
                  {toast.actionProps !== undefined && (
                    <BaseToast.Action
                      render={<Button tone="ghost" size="compact" />}
                    />
                  )}
                </div>
              )}
            </div>
            {toast.data?.closable !== false && (
              <BaseToast.Close
                className="ui-notice__close"
                render={
                  <IconButton
                    label={text.close}
                    tone="plain"
                    size="compact"
                    tooltipSide="top"
                    tooltipAlign="end"
                  >
                    <Icon icon={X} />
                  </IconButton>
                }
              />
            )}
          </div>
        </BaseToast.Content>
      </BaseToast.Root>
    );
  });
}

const InsideProvider = createContext(false);

export type ToastProviderProps = Readonly<
  ComponentProps<typeof BaseToast.Provider>
> & {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** Overrides the default label of the toast close button. */
  readonly closeLabel?: string;
  /** The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`. */
  readonly container?: PortalContainer | null;
};

export function ToastProvider({
  children,
  className,
  closeLabel,
  container,
  ...rest
}: ToastProviderProps) {
  return (
    <BaseToast.Provider {...rest}>
      <InsideProvider value>{children}</InsideProvider>
      <BaseToast.Portal container={usePortalContainer(container)}>
        <BaseToast.Viewport className={classes("ui-toast-stack", className)}>
          <Toasts closeLabel={closeLabel} />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
}

export interface ToastStackProps {
  /** The active `Toast` elements to render. */
  readonly children: ReactNode;
  /** The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`. */
  readonly container?: PortalContainer | null;
}

// Works with no provider above it; under one, its toasts join that stack and never lie over it.
export function ToastStack({ children, container }: ToastStackProps) {
  const inside = use(InsideProvider);
  if (inside && container === undefined) return children;
  return <ToastProvider container={container}>{children}</ToastProvider>;
}

export interface ToastProps {
  /** Body text below the title, or the entire message when no title is set. */
  readonly children: ReactNode;
  /** A brief heading summarizing the notification. */
  readonly title?: ReactNode;
  /** Use `success` for completed actions, `danger` for errors, or `neutral` for general updates. */
  readonly tone?: ToastTone;
  /** Announces the toast immediately to screen readers. Use it for critical alerts that cannot wait. */
  readonly urgent?: boolean;
  /** A compact action button, such as undo. */
  readonly action?: ReactNode;
  /** Called when the close button is clicked. Omit it to hide the button and keep the toast visible while mounted. */
  readonly onClose?: () => void;
}

// A toast that is shown for as long as it is rendered.
export function Toast({
  children,
  title,
  tone = "neutral",
  urgent = false,
  action,
  onClose,
}: ToastProps) {
  const id = useId();
  const manager = useToast();
  const latest = useRef({ manager, onClose });
  const shown = useRef(false);
  const closable = onClose !== undefined;

  useEffect(() => {
    latest.current = { manager, onClose };
  });

  useEffect(() => {
    const options = {
      title,
      description: children,
      type: tone === "neutral" ? undefined : tone,
      priority: urgent ? "high" : "low",
      data: { action, closable },
    } as const;
    if (shown.current) {
      latest.current.manager.update(id, options);
      return;
    }
    shown.current = true;
    latest.current.manager.add({
      ...options,
      id,
      timeout: 0,
      onClose: () => {
        if (shown.current) latest.current.onClose?.();
      },
    });
  }, [id, title, children, tone, urgent, action, closable]);

  useEffect(
    () => () => {
      shown.current = false;
      latest.current.manager.close(id);
    },
    [id],
  );

  return null;
}
