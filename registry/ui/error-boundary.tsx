"use client";

import { Component, type ReactNode } from "react";
import { Button } from "./button";
import { Card } from "./card";
import { ErrorBanner } from "./notice";
import { reportError } from "./error-reports";
import { CenteredPage } from "./page";
import { Toast, ToastStack } from "./toast";
import { type UiTexts, useUiText } from "./ui-text";

const texts: UiTexts<"broken" | "retry"> = {
  ja: { broken: "{name}を表示できませんでした", retry: "もう一度試す" },
  zh: { broken: "无法显示{name}", retry: "重试" },
  "zh-Hant": { broken: "無法顯示{name}", retry: "重試" },
  ko: { broken: "{name} 표시 중 문제가 발생했습니다", retry: "다시 시도" },
  fr: { broken: "Impossible d’afficher {name}", retry: "Réessayer" },
  en: { broken: "Couldn’t display {name}", retry: "Try again" },
};

export type ErrorBoundaryFrame =
  "bar" | "card" | "dialog" | "screen" | ((notice: ReactNode) => ReactNode);

interface ErrorFallbackProps {
  /** What the part is called, for the sentence that it cannot be shown. */
  readonly name: string;
  /** What stands around the notice: a `bar`, a `card` or a whole `screen`; a `dialog` leaves a toast. A function draws your own. */
  readonly frame: ErrorBoundaryFrame;
  /** Your own sentence in place of the built-in one. */
  readonly message?: string | undefined;
  /** Your own words for the button that tries again. */
  readonly retryLabel?: string | undefined;
}

export interface ErrorBoundaryProps extends ErrorFallbackProps {
  /** Names the part in the log of errors. */
  readonly id: string;
  /** A function that draws the content, so that an error in it stays in here. */
  readonly children: () => ReactNode;
  /** Called after an error in the content has been caught. */
  readonly onError?: () => void;
  /** Called when the user tries again, such as to load the data anew. */
  readonly onRetry?: () => void;
}

// Keeps an error in one part of a screen from taking the others down.
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  { readonly broken: boolean }
> {
  override state = { broken: false };

  static getDerivedStateFromError() {
    return { broken: true };
  }

  override componentDidCatch(error: unknown): void {
    const { id, onError } = this.props;
    reportError("boundary", error, id);
    onError?.();
  }

  readonly #retry = () => {
    this.props.onRetry?.();
    this.setState({ broken: false });
  };

  override render(): ReactNode {
    const { name, frame, message, retryLabel, children } = this.props;
    if (!this.state.broken) return <Drawn draw={children} />;
    return (
      <ErrorFallback
        name={name}
        frame={frame}
        message={message}
        retryLabel={retryLabel}
        onRetry={this.#retry}
      />
    );
  }
}

function Drawn({ draw }: { readonly draw: () => ReactNode }) {
  return draw();
}

function ErrorFallback({
  name,
  frame,
  message,
  retryLabel,
  onRetry,
}: ErrorFallbackProps & { readonly onRetry: () => void }) {
  const text = useUiText(texts, { broken: message, retry: retryLabel });
  const sentence = text.broken.replace("{name}", () => name);
  if (frame === "dialog")
    return (
      <ToastStack>
        <Toast urgent onClose={onRetry}>
          {sentence}
        </Toast>
      </ToastStack>
    );
  const notice = (
    <ErrorBanner
      actions={
        <Button tone="ghost" size="compact" onClick={onRetry}>
          {text.retry}
        </Button>
      }
    >
      {sentence}
    </ErrorBanner>
  );
  if (typeof frame === "function") return frame(notice);
  switch (frame) {
    case "bar":
      return notice;
    case "card":
      return <Card>{notice}</Card>;
    case "screen":
      return (
        <CenteredPage>
          <Card size="large">{notice}</Card>
        </CenteredPage>
      );
  }
}
