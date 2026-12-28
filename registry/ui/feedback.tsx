"use client";

import {
  type ComponentProps,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button, type ButtonProps } from "./button";
import { successGlow } from "./success-glow";
import { classes } from "./part";
import { ShimmerText } from "./shimmer-text";
import { Spinner } from "./spinner";
import { useUiText } from "./ui-text";
import "./rest-unseen";
import "./feedback.css";

export type Feedback = "idle" | "working" | "done";

const doneHoldMs = 1600;
const checkDrawnMs = 340;

export interface FeedbackOptions {
  // Is given what the task has thrown, for the page to say so. Without it the error goes to the console.
  readonly onError?: (error: unknown) => void;
}

export function useFeedback({
  onError = console.error,
}: FeedbackOptions = {}): {
  readonly state: Feedback;
  readonly run: (task: () => Promise<boolean | void>) => Promise<void>;
} {
  const [state, setState] = useState<Feedback>("idle");
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const told = useRef(onError);
  useEffect(() => {
    told.current = onError;
  }, [onError]);
  const run = useCallback(async (task: () => Promise<boolean | void>) => {
    window.clearTimeout(timer.current);
    setState("working");
    let succeeded = false;
    try {
      succeeded = (await task()) !== false;
    } catch (error) {
      told.current(error);
    }
    setState(succeeded ? "done" : "idle");
    if (succeeded)
      timer.current = window.setTimeout(() => setState("idle"), doneHoldMs);
  }, []);
  return { state, run };
}

export interface ThinkingProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  readonly label?: string;
}

export function Thinking({ label, className, ...rest }: ThinkingProps) {
  return (
    <span {...rest} className={classes("ui-thinking ui-chrome", className)}>
      {label}
      <span className="ui-thinking__dots" aria-hidden>
        <span />
        <span />
        <span />
      </span>
    </span>
  );
}

interface GlyphProps extends Omit<ComponentProps<"svg">, "children"> {
  readonly size?: 16 | 20;
}

export function DrawnCheck({ size = 20, className, ...rest }: GlyphProps) {
  return (
    <svg
      aria-hidden
      {...rest}
      className={classes("ui-icon", "ui-drawn-check", className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={size === 20 ? 2.4 : 2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12.5 9 17.5 20 6.5" pathLength={1} />
    </svg>
  );
}

export type FeedbackButtonProps = ButtonProps & {
  readonly feedback: Feedback;
  readonly workingLabel?: string;
  readonly doneLabel?: string;
};

export function FeedbackButton({
  feedback,
  workingLabel,
  doneLabel,
  leading,
  trailing,
  children,
  className,
  onClick,
  ...rest
}: FeedbackButtonProps) {
  const text = useUiText({
    ja: { working: "処理中", done: "完了しました" },
    zh: { working: "处理中", done: "已完成" },
    "zh-Hant": { working: "處理中", done: "已完成" },
    ko: { working: "처리 중", done: "완료" },
    fr: { working: "En cours", done: "Terminé" },
    en: { working: "Working", done: "Done" },
  });
  const busy = feedback !== "idle";
  const pressed = useRef<HTMLElement>(null);
  useEffect(() => {
    if (feedback === "working") return;
    if (feedback === "done" && pressed.current !== null)
      successGlow(pressed.current, {
        after: checkDrawnMs,
        holds: '[data-feedback="done"]',
      });
    pressed.current = null;
  }, [feedback]);
  return (
    <Button
      {...rest}
      className={classes("ui-feedback-button", className)}
      data-feedback={feedback}
      aria-busy={feedback === "working" || undefined}
      aria-label={
        feedback === "working"
          ? (workingLabel ?? text.working)
          : feedback === "done"
            ? (doneLabel ?? text.done)
            : rest["aria-label"]
      }
      onClick={(event) => {
        if (busy) {
          event.preventDefault();
          return;
        }
        pressed.current = event.currentTarget;
        onClick?.(event);
      }}
    >
      <span
        className="ui-feedback-button__face"
        data-face="content"
        aria-hidden={busy || undefined}
      >
        {leading !== undefined && (
          <span className="ui-feedback-button__lead">
            {leading}
            {feedback === "working" && <Spinner />}
          </span>
        )}
        {children !== undefined && (
          <ShimmerText active={feedback === "working"}>{children}</ShimmerText>
        )}
        {trailing}
      </span>
      <span className="ui-feedback-button__face" data-face="done" aria-hidden>
        {feedback === "done" && <DrawnCheck />}
      </span>
    </Button>
  );
}
