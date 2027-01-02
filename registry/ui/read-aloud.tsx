"use client";

import { Play, Volume2 } from "lucide-react";
import { type ComponentProps, useEffect, useRef } from "react";
import { useAnnouncement } from "./announcement";
import { IconButton } from "./button";
import { Icon, StopGlyph } from "./icon";
import { classes } from "./part";
import { presenceProps, usePresence } from "./presence";
import { useUiText } from "./ui-text";
import "./rest-unseen";
import "./read-aloud.css";

export type Reading = "stopped" | "playing" | "paused";

export interface ReadAloudProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  /** The playback state of the voice: `stopped`, `playing`, or `paused`. */
  readonly state: Reading;
  /** Called with the requested playback state so the app can start, pause, or stop audio. */
  readonly onStateChange: (state: Reading) => void;
  /** Disables interaction and renders it in a muted state. */
  readonly disabled?: boolean;
  /** Centers the controls within their container. Use it when the component appears on its own. */
  readonly centered?: boolean;
  /** Overrides the default label of the read-aloud button. */
  readonly readLabel?: string;
  /** Overrides the default label of the pause button. */
  readonly pauseLabel?: string;
  /** Overrides the default label of the resume button. */
  readonly resumeLabel?: string;
  /** Overrides the default label of the stop button. */
  readonly stopLabel?: string;
}

// The last of the `MessageActions`: reads the answer aloud, pauses and goes on. Stop comes beside it, in room that is
// kept for it from the start. The voice itself belongs to the app.
export function ReadAloud({
  state,
  onStateChange,
  disabled = false,
  centered = false,
  readLabel,
  pauseLabel,
  resumeLabel,
  stopLabel,
  className,
  ...rest
}: ReadAloudProps) {
  const text = useUiText(
    {
      ja: {
        read: "読み上げる",
        pause: "一時停止",
        resume: "読み上げを再開",
        stop: "読み上げを停止",
        playing: "読み上げています",
        paused: "一時停止しました",
        stopped: "読み上げを停止しました",
      },
      zh: {
        read: "朗读",
        pause: "暂停朗读",
        resume: "继续朗读",
        stop: "停止朗读",
        playing: "正在朗读",
        paused: "已暂停朗读",
        stopped: "已停止朗读",
      },
      "zh-Hant": {
        read: "朗讀",
        pause: "暫停朗讀",
        resume: "繼續朗讀",
        stop: "停止朗讀",
        playing: "正在朗讀",
        paused: "已暫停朗讀",
        stopped: "已停止朗讀",
      },
      ko: {
        read: "소리 내어 읽기",
        pause: "읽기 일시 정지",
        resume: "이어서 읽기",
        stop: "읽기 중지",
        playing: "읽고 있습니다",
        paused: "일시 정지했습니다",
        stopped: "읽기를 중지했습니다",
      },
      fr: {
        read: "Lire à voix haute",
        pause: "Mettre la lecture en pause",
        resume: "Reprendre la lecture",
        stop: "Arrêter la lecture",
        playing: "Lecture en cours",
        paused: "En pause",
        stopped: "Lecture arrêtée",
      },
      en: {
        read: "Read aloud",
        pause: "Pause reading",
        resume: "Resume reading",
        stop: "Stop reading",
        playing: "Reading aloud",
        paused: "Paused",
        stopped: "Stopped reading",
      },
    },
    {
      read: readLabel,
      pause: pauseLabel,
      resume: resumeLabel,
      stop: stopLabel,
    },
  );
  const { region, announce } = useAnnouncement();
  const before = useRef(state);
  const said = text[state];
  useEffect(() => {
    if (before.current !== state) announce(said);
    before.current = state;
  }, [state, said, announce]);
  const main = useRef<HTMLButtonElement>(null);
  const isOn = state !== "stopped";
  const { mounted, closing } = usePresence(isOn, "--duration-fade-out");
  return (
    <span
      {...rest}
      className={classes("ui-read-aloud", className)}
      data-reading={state}
      data-centered={centered || undefined}
    >
      <IconButton
        ref={main}
        label={
          state === "playing"
            ? text.pause
            : state === "paused"
              ? text.resume
              : text.read
        }
        size="compact"
        tone="plain"
        className="ui-read-aloud__main"
        disabled={disabled}
        onClick={() =>
          onStateChange(state === "playing" ? "paused" : "playing")
        }
      >
        <span className="ui-read-aloud__body" />
        <span className="ui-read-aloud__signs">
          <Icon icon={Volume2} className="ui-read-aloud__speaker" />
          <span className="ui-read-aloud__bars">
            <span className="ui-read-aloud__bar" />
            <span className="ui-read-aloud__bar" />
          </span>
          <Icon icon={Play} className="ui-read-aloud__play" />
        </span>
      </IconButton>
      {mounted && (
        <IconButton
          label={text.stop}
          size="compact"
          tone="secondary"
          className="ui-read-aloud__stop"
          {...presenceProps(closing)}
          onClick={() => {
            main.current?.focus({ preventScroll: true });
            onStateChange("stopped");
          }}
        >
          <StopGlyph size={16} />
        </IconButton>
      )}
      {region}
    </span>
  );
}
