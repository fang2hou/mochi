"use client";

import {
  type ComponentProps,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useAnnouncement } from "./announcement";
import { Button, type ButtonProps } from "./button";
import { successGlow } from "./success-glow";
import { classes } from "./part";
import { ShimmerText } from "./shimmer-text";
import { Spinner } from "./spinner";
import { StateSign } from "./state-sign";
import { useUiText } from "./ui-text";
import "./rest-unseen";
import "./feedback.css";

export type Feedback = "idle" | "working" | "done" | "failed";

const doneHoldMs = 1600;
// Longer than the check: nobody waits for it.
const failedHoldMs = 3000;
const checkDrawnMs = 340;

export interface FeedbackOptions {
  // Is given what the task has thrown, for the page to say why. Without it the error goes to the console.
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
  // A task that throws has failed; one that answers `false` has ended without a word, for the page says it itself.
  const run = useCallback(async (task: () => Promise<boolean | void>) => {
    window.clearTimeout(timer.current);
    setState("working");
    let end: Feedback;
    try {
      end = (await task()) === false ? "idle" : "done";
    } catch (error) {
      end = "failed";
      told.current(error);
    }
    setState(end);
    if (end !== "idle")
      timer.current = window.setTimeout(
        () => setState("idle"),
        end === "done" ? doneHoldMs : failedHoldMs,
      );
  }, []);
  return { state, run };
}

export interface ThinkingProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  /** Status text shown with a shimmer effect, such as “Thinking”. */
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
  /** The checkmark size, in pixels. */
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

// By itself, so the button is not drawn anew for its words.
function Said({ text }: { readonly text: string | undefined }) {
  const { region, announce } = useAnnouncement();
  useEffect(() => {
    if (text !== undefined) announce(text);
  }, [text, announce]);
  return region;
}

export type FeedbackButtonProps = ButtonProps & {
  /**
   * The current state: `working` shows a spinner, `done` draws a check, `failed` shows failure, and `idle` shows the
   * normal button.
   */
  readonly feedback: Feedback;
  /** Overrides the default text for the working state. */
  readonly workingLabel?: string;
  /** Overrides the default text for the completed state. */
  readonly doneLabel?: string;
  /** Overrides the default text for the failed state. */
  readonly failedLabel?: string;
};

export function FeedbackButton({
  feedback,
  workingLabel,
  doneLabel,
  failedLabel,
  leading,
  trailing,
  children,
  className,
  onClick,
  ...rest
}: FeedbackButtonProps) {
  const text = useUiText(
    {
      ja: {
        working: "処理中",
        done: "完了しました",
        failed: "失敗しました",
      },
      zh: { working: "处理中", done: "已完成", failed: "操作失败" },
      "zh-Hant": { working: "處理中", done: "已完成", failed: "操作失敗" },
      ko: { working: "처리 중", done: "완료", failed: "실패" },
      fr: { working: "En cours", done: "Terminé", failed: "Échec" },
      en: { working: "Working", done: "Done", failed: "Failed" },
    },
    { working: workingLabel, done: doneLabel, failed: failedLabel },
  );
  const busy = feedback === "working" || feedback === "done";
  const said = feedback === "idle" ? undefined : text[feedback];
  // Beside the button only once there is something to say, and not for a state it came with.
  const [first] = useState(feedback);
  const [isHeard, setIsHeard] = useState(false);
  if (!isHeard && feedback !== first) setIsHeard(true);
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
  const button = (
    <Button
      {...rest}
      className={classes("ui-feedback-button", className)}
      data-feedback={feedback}
      aria-busy={feedback === "working" || undefined}
      aria-label={said ?? rest["aria-label"]}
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
        aria-hidden={said !== undefined || undefined}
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
      <span className="ui-feedback-button__face" data-face="failed" aria-hidden>
        {feedback === "failed" && <StateSign tone="danger" size={20} />}
      </span>
    </Button>
  );
  return (
    <>
      {button}
      {isHeard && <Said text={said} />}
    </>
  );
}
