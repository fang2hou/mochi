"use client";

import { Check, Mic, RotateCw, X } from "lucide-react";
import { type ComponentProps, useEffect, useRef } from "react";
import { useAnnouncement } from "./announcement";
import { Button, IconButton } from "./button";
import { TextMorph } from "./text-morph";
import { ElapsedTime } from "./elapsed-time";
import { ContentTransition } from "./content-transition";
import { Icon } from "./icon";
import { classes } from "./part";
import { useUiText } from "./ui-text";
import { useTakeover } from "./use-takeover";
import { AudioVisualizer } from "./audio-visualizer";
import type { Loudness } from "./voice-motion";
import { useJoinedRef } from "./use-joined-ref";
import "./dictation.css";

// `asking`: the browser asks the user for the microphone. `refused`: there is none. `silent`: nothing was heard.
// `broken`: it ended by itself, and the words that came until then are still there.
export type DictationPhase =
  "asking" | "listening" | "refused" | "silent" | "broken";

export type DictationButtonProps = Omit<
  ComponentProps<typeof IconButton>,
  "label" | "children"
> & {
  /** Overrides the default label of the start dictation button. */
  readonly label?: string;
};

// The way in, for `voice` of a `Composer`.
export function DictationButton({ label, ...rest }: DictationButtonProps) {
  const text = useUiText(
    {
      ja: { label: "音声入力" },
      zh: { label: "语音输入" },
      "zh-Hant": { label: "語音輸入" },
      ko: { label: "음성 입력" },
      fr: { label: "Dicter" },
      en: { label: "Dictate" },
    },
    { label },
  );
  return (
    <IconButton
      label={text.label}
      tone="plain"
      size="small"
      tooltipSide="top"
      {...rest}
    >
      <Icon icon={Mic} />
    </IconButton>
  );
}

export interface DictationProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  /**
   * The current dictation state: `asking` for microphone access, `listening`, or stopped as `refused`, `silent`, or
   * `broken`.
   */
  readonly phase: DictationPhase;
  /** Voice volume from 0 to 1, or a getter polled on each animation frame without triggering React renders. */
  readonly level?: Loudness;
  /** When listening started, in milliseconds since the Unix epoch, used to drive the elapsed timer. */
  readonly since?: number;
  /** Called when the dictated words are accepted into the input for editing and sending. */
  readonly onAccept: () => void;
  /** Called when dictation is canceled via the button or Escape, leaving existing text unchanged. */
  readonly onCancel: () => void;
  /** Called when the retry button is pressed to start listening again after stopping. */
  readonly onRetry: () => void;
  /** Indicates that dictated words are available so they can still be kept if dictation breaks off. */
  readonly hasText?: boolean;
  /** Overrides the default accessible name. */
  readonly label?: string;
  /** Overrides the default label of the discard button. */
  readonly cancelLabel?: string;
  /** Overrides the default label of the accept button. */
  readonly acceptLabel?: string;
  /** Overrides the default label of the retry button. */
  readonly retryLabel?: string;
  /** Overrides the default text for the status line while requesting microphone access. */
  readonly askingText?: string;
  /** Overrides the default text for the status line when microphone access was denied. */
  readonly refusedText?: string;
  /** Overrides the default text for the status line when no speech was heard. */
  readonly silentText?: string;
  /** Overrides the default text for the status line when the connection dropped. */
  readonly brokenText?: string;
}

// The row of a `Composer` while it listens: cancel, the voice, the time and accept. It hears nothing itself.
export function Dictation({
  phase,
  level = 0,
  since,
  onAccept,
  onCancel,
  onRetry,
  hasText = false,
  label,
  cancelLabel,
  acceptLabel,
  retryLabel,
  askingText,
  refusedText,
  silentText,
  brokenText,
  className,
  onKeyDown,
  ref,
  ...rest
}: DictationProps) {
  const text = useUiText(
    {
      ja: {
        label: "音声入力",
        cancel: "音声入力をキャンセル",
        accept: "この内容を使う",
        retry: "もう一度試す",
        asking: "マイクの使用を許可してください",
        listening: "聞き取っています",
        refused: "マイクが許可されていません",
        silent: "音声を聞き取れませんでした",
        broken: "音声入力が中断されました",
      },
      zh: {
        label: "语音输入",
        cancel: "取消语音输入",
        accept: "使用这段文字",
        retry: "重试",
        asking: "请允许使用麦克风",
        listening: "正在听",
        refused: "未获得麦克风权限",
        silent: "没有听到声音",
        broken: "语音输入已中断",
      },
      "zh-Hant": {
        label: "語音輸入",
        cancel: "取消語音輸入",
        accept: "使用這段文字",
        retry: "重試",
        asking: "請允許使用麥克風",
        listening: "正在聽",
        refused: "未取得麥克風權限",
        silent: "沒有聽到聲音",
        broken: "語音輸入已中斷",
      },
      ko: {
        label: "음성 입력",
        cancel: "음성 입력 취소",
        accept: "이 내용 사용",
        retry: "다시 시도",
        asking: "마이크 사용을 허용해 주세요",
        listening: "듣고 있습니다",
        refused: "마이크 권한이 없습니다",
        silent: "음성이 들리지 않았습니다",
        broken: "음성 입력이 중단되었습니다",
      },
      fr: {
        label: "Dictée",
        cancel: "Annuler la dictée",
        accept: "Garder le texte",
        retry: "Réessayer",
        asking: "Autorisez l’accès au micro",
        listening: "À l’écoute",
        refused: "Accès au micro refusé",
        silent: "Aucune voix détectée",
        broken: "Dictée interrompue",
      },
      en: {
        label: "Dictation",
        cancel: "Cancel dictation",
        accept: "Keep text",
        retry: "Try again",
        asking: "Allow microphone access",
        listening: "Listening",
        refused: "Microphone access denied",
        silent: "No speech detected",
        broken: "Dictation interrupted",
      },
    },
    {
      label,
      cancel: cancelLabel,
      accept: acceptLabel,
      retry: retryLabel,
      asking: askingText,
      refused: refusedText,
      silent: silentText,
      broken: brokenText,
    },
  );
  const root = useRef<HTMLDivElement>(null);
  useTakeover(root, onCancel);
  const { region, announce } = useAnnouncement();
  const said = text[phase];
  useEffect(() => announce(said), [announce, said]);
  // A button that goes with its phase must not take the focus with it.
  useEffect(() => {
    const { activeElement } = document;
    if (activeElement === document.body || activeElement?.closest("[inert]"))
      root.current?.focus({ preventScroll: true });
  }, [phase]);

  const isOn = phase === "asking" || phase === "listening";
  const canAccept = phase === "listening" || hasText;
  const accept = (
    <IconButton
      label={text.accept}
      tone="secondary"
      size="small"
      tooltipSide="top"
      tooltipAlign="end"
      disabled={!canAccept}
      focusableWhenDisabled
      onClick={onAccept}
    >
      <Icon icon={Check} />
    </IconButton>
  );
  return (
    <div
      role="group"
      aria-label={text.label}
      tabIndex={-1}
      {...rest}
      ref={useJoinedRef(root, ref)}
      className={classes("ui-dictation", className)}
      data-phase={phase}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (
          event.key !== "Enter" ||
          event.target !== event.currentTarget ||
          event.defaultPrevented
        )
          return;
        event.preventDefault();
        if (canAccept) onAccept();
        else if (!isOn) onRetry();
      }}
    >
      <IconButton
        label={text.cancel}
        tone="plain"
        size="small"
        tooltipSide="top"
        onClick={onCancel}
      >
        <Icon icon={X} />
      </IconButton>
      <ContentTransition
        value={isOn}
        animateHeight={false}
        className="ui-dictation__middle"
      >
        {isOn ? (
          <div className="ui-dictation__run ui-chrome">
            <span className="ui-dictation__voice">
              <AudioVisualizer level={phase === "listening" ? level : 0} />
              <span className="ui-dictation__asking">{text.asking}</span>
            </span>
            <span className="ui-dictation__time">
              {since !== undefined && <ElapsedTime since={since} />}
            </span>
            {accept}
          </div>
        ) : (
          <div className="ui-dictation__run">
            <TextMorph className="ui-dictation__end" text={text[phase]} />
            <Button
              tone="quiet"
              size="small"
              leading={<Icon icon={RotateCw} size={14} />}
              onClick={onRetry}
            >
              {text.retry}
            </Button>
            {hasText && accept}
          </div>
        )}
      </ContentTransition>
      {region}
    </div>
  );
}
