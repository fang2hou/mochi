"use client";

import { RotateCw, ThumbsDown, ThumbsUp } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type RefObject,
  use,
  useEffect,
  useId,
  useMemo,
  useRef,
} from "react";
import { useAnnouncement } from "./announcement";
import { IconButton } from "./button";
import { CopyButton, type CopyButtonProps } from "./copy-button";
import { Thinking } from "./feedback";
import { Icon } from "./icon";
import { classes } from "./part";
import { ToggleIcon } from "./toggle-icon";
import { ThumbsDownFilledIcon, ThumbsUpFilledIcon } from "./thumb-icons";
import { useUiText } from "./ui-text";
import { useJoinedRef } from "./use-joined-ref";
import "./rest-unseen";
import "./prose.css";
import "./message.css";

export type MessageFrom = "user" | "agent";

interface MessageState {
  readonly streaming: boolean;
  readonly content: RefObject<HTMLDivElement | null>;
}

const MessageContext = createContext<MessageState | undefined>(undefined);

function useMessage(): MessageState {
  const state = use(MessageContext);
  if (state === undefined)
    throw new Error("The parts of a message stand inside <Message>");
  return state;
}

const blocks = "p, li, h1, h2, h3, h4, h5, h6, pre, tr, dt, dd";

// What is said and copied: the words, without the marks of the sources between them.
function wordsOf(element: Element): string {
  const words = [...element.childNodes].map((node) => {
    if (!(node instanceof Element)) return node.textContent ?? "";
    if (node.matches("[data-unspoken], [aria-hidden='true'], button"))
      return "";
    return node.matches(blocks) ? `${wordsOf(node)}\n` : wordsOf(node);
  });
  return words.join("");
}

// The turns of a conversation under each other.
export function Conversation({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={classes("ui-conversation", className)} />;
}

export interface MessageProps extends ComponentProps<"article"> {
  /** The message author: `user` aligns right on a filled bubble, and `agent` sits directly on the page. */
  readonly from: MessageFrom;
  /** Indicates that the response is still streaming; screen readers announce it once complete. */
  readonly streaming?: boolean;
  /** Overrides the default speaker name announced by screen readers. */
  readonly speaker?: string;
  /** Overrides the default text for the streaming status announced by screen readers. */
  readonly streamingLabel?: string;
}

// One turn. Files (`AttachmentList`) go above its content, `MessageActions` below.
export function Message({
  from,
  streaming = false,
  speaker,
  streamingLabel,
  className,
  children,
  ...rest
}: MessageProps) {
  const text = useUiText(
    {
      ja: {
        user: "あなた",
        agent: "エージェント",
        writing: "回答を作成しています",
      },
      zh: { user: "你", agent: "Agent", writing: "正在生成回答" },
      "zh-Hant": { user: "你", agent: "Agent", writing: "正在產生回覆" },
      ko: {
        user: "나",
        agent: "에이전트",
        writing: "답변 작성 중",
      },
      fr: { user: "Vous", agent: "Agent", writing: "Rédaction de la réponse" },
      en: { user: "You", agent: "Agent", writing: "Writing response" },
    },
    { writing: streamingLabel },
  );
  const speakerId = useId();
  const content = useRef<HTMLDivElement>(null);
  const { region, announce } = useAnnouncement();
  const wasWriting = useRef(false);
  useEffect(() => {
    if (streaming) announce(text.writing);
    else if (wasWriting.current && content.current !== null)
      announce(wordsOf(content.current).trim());
    wasWriting.current = streaming;
  }, [streaming, announce, text.writing]);
  const state = useMemo(() => ({ streaming, content }), [streaming]);
  return (
    <article
      aria-labelledby={speakerId}
      aria-busy={streaming || undefined}
      {...rest}
      className={classes("ui-message", className)}
      data-from={from}
      data-streaming={streaming || undefined}
    >
      <span id={speakerId} className="ui-spoken">
        {speaker ?? text[from]}
      </span>
      <MessageContext value={state}>{children}</MessageContext>
      {region}
    </article>
  );
}

// The words, or whatever your Markdown renderer makes of them. Until the first one arrives, three dots hold the line.
export function MessageContent({
  className,
  children,
  ref,
  ...rest
}: ComponentProps<"div">) {
  const { streaming, content } = useMessage();
  const isEmpty =
    children === undefined ||
    children === null ||
    children === false ||
    children === "";
  return (
    <div
      {...rest}
      ref={useJoinedRef(content, ref)}
      className={classes("ui-message__content ui-prose ui-content", className)}
      data-size="compact"
    >
      {isEmpty && streaming ? (
        <p>
          <Thinking aria-hidden />
        </p>
      ) : typeof children === "string" ? (
        <p>{children}</p>
      ) : (
        children
      )}
    </div>
  );
}

// Keeps its room while the answer is written and fades in once it is whole.
export function MessageActions({ className, ...rest }: ComponentProps<"div">) {
  const { streaming } = useMessage();
  return (
    <div
      {...rest}
      className={classes("ui-message__actions", className)}
      inert={streaming}
    />
  );
}

export type MessageCopyButtonProps = Omit<CopyButtonProps, "text"> & {
  /** Custom string or getter to copy. Defaults to copying the rendered message text. */
  readonly text?: CopyButtonProps["text"];
};

export function MessageCopyButton({ text, ...rest }: MessageCopyButtonProps) {
  const { content } = useMessage();
  return (
    <CopyButton
      {...rest}
      text={
        text ??
        (() =>
          content.current === null ? "" : wordsOf(content.current).trim())
      }
    />
  );
}

export type MessageRetryButtonProps = Omit<
  ComponentProps<typeof IconButton>,
  "label" | "children"
> & {
  /** Overrides the default label of the regenerate button. */
  readonly label?: string;
};

export function MessageRetryButton({
  label,
  ...rest
}: MessageRetryButtonProps) {
  const text = useUiText(
    {
      ja: { label: "回答をやり直す" },
      zh: { label: "重新生成" },
      "zh-Hant": { label: "重試" },
      ko: { label: "다시 답변받기" },
      fr: { label: "Réessayer" },
      en: { label: "Try again" },
    },
    { label },
  );
  return (
    <IconButton label={text.label} size="compact" tone="plain" {...rest}>
      <Icon icon={RotateCw} />
    </IconButton>
  );
}

export type Rating = "good" | "bad";

export interface MessageRatingProps {
  /** The current rating: `good`, `bad`, or `undefined` when unrated. */
  readonly value: Rating | undefined;
  /** Called with the selected rating, or `undefined` when clicking the active rating clears it. */
  readonly onValueChange: (value: Rating | undefined) => void;
  /** Overrides the default label of the good-answer button. */
  readonly goodLabel?: string;
  /** Overrides the default label of the bad-answer button. */
  readonly badLabel?: string;
}

const ratings = [
  ["good", ThumbsUp, ThumbsUpFilledIcon],
  ["bad", ThumbsDown, ThumbsDownFilledIcon],
] as const;

export function MessageRating({
  value,
  onValueChange,
  goodLabel,
  badLabel,
}: MessageRatingProps) {
  const text = useUiText(
    {
      ja: { good: "役に立った", bad: "役に立たなかった" },
      zh: { good: "回答有帮助", bad: "回答没帮助" },
      "zh-Hant": { good: "回覆有幫助", bad: "回覆沒幫助" },
      ko: { good: "도움이 됐어요", bad: "도움이 안 됐어요" },
      fr: { good: "Réponse utile", bad: "Réponse peu utile" },
      en: { good: "Helpful response", bad: "Unhelpful response" },
    },
    { good: goodLabel, bad: badLabel },
  );
  return ratings.map(([rating, icon, filled]) => (
    <IconButton
      key={rating}
      label={text[rating]}
      size="compact"
      tone="plain"
      aria-pressed={value === rating}
      onClick={() => onValueChange(value === rating ? undefined : rating)}
    >
      <ToggleIcon off={<Icon icon={icon} />} on={<Icon icon={filled} />} />
    </IconButton>
  ));
}
