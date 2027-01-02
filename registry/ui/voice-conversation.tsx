"use client";

import { Hand, MicOff, X } from "lucide-react";
import {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import { useAnnouncement } from "./announcement";
import { Button } from "./button";
import { ContentTransition } from "./content-transition";
import { still } from "./glide";
import { Icon } from "./icon";
import { classes } from "./part";
import { tokenMs } from "./presence";
import { Transcript } from "./transcript";
import { Toggle } from "./toggle";
import { useUiText } from "./ui-text";
import { useTakeover } from "./use-takeover";
import { VoiceAvatar, type VoiceState } from "./voice-avatar";
import { AudioVisualizer } from "./audio-visualizer";
import type { Loudness } from "./voice-motion";
import { useJoinedRef } from "./use-joined-ref";
import "./voice-conversation.css";

export type { VoiceState } from "./voice-avatar";

export interface VoiceCaption {
  // Another one fades over; under the same one the words go on.
  readonly id: string;
  readonly from: "user" | "agent";
  readonly text: string;
  // Of the user the words that are still uncertain, of the agent those it is about to say.
  readonly rest?: string;
}

export interface VoiceConversationProps extends Omit<
  ComponentProps<"section">,
  "children"
> {
  /** The agent's current voice activity: `connecting`, `listening`, `thinking`, or `speaking`. */
  readonly state: VoiceState;
  /**
   * Voice loudness from 0 to 1 (tracking the user while listening and the agent while speaking) or a function sampled
   * every frame.
   */
  readonly level?: Loudness;
  /** Live caption text and speaker, kept to one or two sentences at a time to match spoken pacing. */
  readonly caption?: VoiceCaption;
  /** Mutes the microphone. */
  readonly muted: boolean;
  /** Called with the updated mute state when the microphone is toggled. */
  readonly onMutedChange: (muted: boolean) => void;
  /** Called when the user clicks the interrupt button while the agent is speaking. */
  readonly onInterrupt: () => void;
  /** Called when the user ends the session via the end button or Escape. */
  readonly onEnd: () => void;
  /** Custom avatar visual replacing the default mochi, such as an agent portrait. */
  readonly face?: ReactNode;
  /** Overrides the default accessible name. */
  readonly label?: string;
  /** Overrides the default label of the mute button. */
  readonly muteLabel?: string;
  /** Overrides the default label of the interrupt button. */
  readonly interruptLabel?: string;
  /** Overrides the default label of the end-conversation button. */
  readonly endLabel?: string;
  /** Overrides the default text for the status line while connecting. */
  readonly connectingText?: string;
  /** Overrides the default text for the status line while listening. */
  readonly listeningText?: string;
  /** Overrides the default text for the status line while thinking. */
  readonly thinkingText?: string;
  /** Overrides the default text for the status line while speaking. */
  readonly speakingText?: string;
  /** Overrides the default text for the status line while muted. */
  readonly mutedText?: string;
}

// In the middle. The words of the user come one after another, so what is there glides aside for them.
function Caption({ from, text, rest }: VoiceCaption) {
  const words = useRef<HTMLParagraphElement>(null);
  const width = useRef<number>(undefined);
  useLayoutEffect(() => {
    const own = words.current;
    if (own === null || from !== "user") return;
    const now = own.offsetWidth;
    const aside = (now - (width.current ?? now)) / 2;
    width.current = now;
    if (aside === 0 || still()) return;
    const start = getComputedStyle(own).direction === "rtl" ? -aside : aside;
    own.animate(
      { translate: [`${start}px`, "0px"] },
      {
        duration: tokenMs("--duration-screen", document),
        easing: "ease-out",
        composite: "add",
      },
    );
  }, [from, text, rest]);
  return (
    <p ref={words} className="ui-voice-conversation__words" data-from={from}>
      <Transcript text={text} rest={rest} />
    </p>
  );
}

// To talk with an agent instead of writing. It fills the box it stands in, such as the place of a `ChatThread`, and
// hears and says nothing itself.
export function VoiceConversation({
  state,
  level = 0,
  caption,
  muted,
  onMutedChange,
  onInterrupt,
  onEnd,
  face,
  label,
  muteLabel,
  interruptLabel,
  endLabel,
  connectingText,
  listeningText,
  thinkingText,
  speakingText,
  mutedText,
  className,
  ref,
  ...rest
}: VoiceConversationProps) {
  const text = useUiText(
    {
      ja: {
        label: "音声会話",
        mute: "ミュート",
        interrupt: "応答を止める",
        end: "会話を終了",
        connecting: "接続しています",
        listening: "聞いています",
        thinking: "考えています",
        speaking: "話しています",
        muted: "ミュート中です",
      },
      zh: {
        label: "语音对话",
        mute: "静音",
        interrupt: "停止回复",
        end: "结束",
        connecting: "正在连接",
        listening: "正在听",
        thinking: "正在思考",
        speaking: "正在说话",
        muted: "已静音",
      },
      "zh-Hant": {
        label: "語音對話",
        mute: "靜音",
        interrupt: "中斷回覆",
        end: "結束",
        connecting: "正在連線",
        listening: "正在聽",
        thinking: "正在思考",
        speaking: "正在說話",
        muted: "已靜音",
      },
      ko: {
        label: "음성 대화",
        mute: "음소거",
        interrupt: "응답 중단",
        end: "종료",
        connecting: "연결 중",
        listening: "듣고 있습니다",
        thinking: "생각하고 있습니다",
        speaking: "말하고 있습니다",
        muted: "음소거됨",
      },
      fr: {
        label: "Discussion vocale",
        mute: "Couper le micro",
        interrupt: "Interrompre",
        end: "Terminer",
        connecting: "Connexion",
        listening: "À l’écoute",
        thinking: "Réflexion",
        speaking: "Réponse en cours",
        muted: "Micro coupé",
      },
      en: {
        label: "Voice conversation",
        mute: "Mute",
        interrupt: "Stop response",
        end: "End",
        connecting: "Connecting",
        listening: "Listening",
        thinking: "Thinking",
        speaking: "Speaking",
        muted: "Muted",
      },
    },
    {
      label,
      mute: muteLabel,
      interrupt: interruptLabel,
      end: endLabel,
      connecting: connectingText,
      listening: listeningText,
      thinking: thinkingText,
      speaking: speakingText,
      muted: mutedText,
    },
  );
  const root = useRef<HTMLElement>(null);
  useTakeover(root, onEnd);
  const { region, announce } = useAnnouncement();
  const said = muted && state === "listening" ? text.muted : text[state];
  useEffect(() => announce(said), [announce, said]);
  return (
    <section
      aria-label={text.label}
      tabIndex={-1}
      {...rest}
      ref={useJoinedRef(root, ref)}
      className={classes("ui-voice-conversation", className)}
      data-state={state}
    >
      <div className="ui-voice-conversation__stage">
        {face ?? (
          <VoiceAvatar
            state={state}
            level={level}
            muted={muted}
            className="ui-voice-conversation__face"
          />
        )}
        <AudioVisualizer
          level={state === "listening" && muted ? 0 : level}
          className="ui-voice-conversation__level"
        />
        <ContentTransition
          value={caption?.id ?? ""}
          animateHeight={false}
          className="ui-voice-conversation__caption"
        >
          {caption !== undefined && <Caption {...caption} />}
        </ContentTransition>
      </div>
      <div className="ui-voice-conversation__controls">
        <Toggle
          tone="quiet"
          pressed={muted}
          onPressedChange={onMutedChange}
          leading={<Icon icon={MicOff} />}
        >
          {text.mute}
        </Toggle>
        <Button
          tone="quiet"
          disabled={state !== "speaking"}
          focusableWhenDisabled
          leading={<Icon icon={Hand} />}
          onClick={onInterrupt}
        >
          {text.interrupt}
        </Button>
        <Button tone="primary" leading={<Icon icon={X} />} onClick={onEnd}>
          {text.end}
        </Button>
      </div>
      {region}
    </section>
  );
}
