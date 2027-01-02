"use client";

import { ArrowUp } from "lucide-react";
import {
  type ClipboardEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { VoiceIcon } from "./agent-icons";
import { IconButton } from "./button";
import { sendsMessage } from "./composer-keys";
import { Icon, StopGlyph } from "./icon";
import { classes } from "./part";
import { presenceProps, usePresence } from "./presence";
import { Transcript } from "./transcript";
import { Textarea, type TextareaProps } from "./textarea";
import { useFileDrop } from "./use-file-drop";
import { useUiText } from "./ui-text";
import { useJoinedRef } from "./use-joined-ref";
import "./composer.css";

export interface ComposerProps extends Omit<
  TextareaProps,
  "header" | "footer" | "cover" | "inert" | "onSubmit" | "aria-label"
> {
  /** Called with the message text on Enter or send button press; clear controlled `value` in your handler. */
  readonly onSend: (value: string) => void;
  /** Indicates the agent is generating: switches the primary button to stop and disables Enter submission. */
  readonly working?: boolean;
  /** Called when the stop button is pressed while `working` is `true`. */
  readonly onStop?: () => void;
  /**
   * Called with a follow-up message submitted while the agent works to queue it next. Omit it to disable sending while
   * busy.
   */
  readonly onQueue?: (value: string) => void;
  /** Called to start live voice mode, shown on the action button whenever the input is empty. */
  readonly onTalk?: () => void;
  /** Content rendered above the text input, such as an `AttachmentList`. */
  readonly attachments?: ReactNode;
  /**
   * Called with files pasted or dropped onto the composer. By default, standard browser paste and drop behavior
   * applies.
   */
  readonly onFiles?: (files: readonly File[]) => void;
  /** Controls placed at the start of the bottom toolbar, such as an attachment button or model menu. */
  readonly tools?: ReactNode;
  /** Voice control placed beside the send button, such as a `DictationButton`. */
  readonly voice?: ReactNode;
  /** Temporarily replaces the bottom toolbar row (for example with `Dictation`), making the text read-only. */
  readonly row?: ReactNode;
  /**
   * In-progress speech recognition transcript rendered in a muted style after committed text; active only when `row` is
   * set.
   */
  readonly uncertain?: string;
  /**
   * Overrides whether submission is enabled when text alone cannot tell, such as with attachments or pending uploads.
   */
  readonly sendable?: boolean;
  /** Overrides the default accessible name. */
  readonly label?: string;
  /** Overrides the default label of the send button. */
  readonly sendLabel?: string;
  /** Overrides the default label of the stop button. */
  readonly stopLabel?: string;
  /** Overrides the default label of the queue message button. */
  readonly queueLabel?: string;
  /** Overrides the default label of the voice conversation button. */
  readonly talkLabel?: string;
  /** Overrides the default text for the dropzone overlay while dragging files over the composer. */
  readonly dropLabel?: string;
}

export function Composer({
  value,
  defaultValue = "",
  onValueChange,
  onSend,
  working = false,
  onStop,
  onQueue,
  onTalk,
  attachments,
  onFiles,
  tools,
  voice,
  row,
  uncertain = "",
  sendable,
  label,
  sendLabel,
  stopLabel,
  queueLabel,
  talkLabel,
  dropLabel,
  placeholder,
  disabled = false,
  minRows = 1,
  maxRows = 8,
  className,
  style,
  onKeyDown,
  onPaste,
  ref,
  ...rest
}: ComposerProps) {
  const text = useUiText(
    {
      ja: {
        label: "エージェントへのメッセージ",
        placeholder: "メッセージを入力",
        send: "送信",
        stop: "停止",
        queue: "送信待ちに追加",
        talk: "音声会話",
        drop: "ここにドロップして添付",
      },
      zh: {
        label: "发给 Agent 的消息",
        placeholder: "输入消息或指令",
        send: "发送",
        stop: "停止",
        queue: "排队发送",
        talk: "语音对话",
        drop: "松开即可添加文件",
      },
      "zh-Hant": {
        label: "輸入訊息",
        placeholder: "輸入訊息或指令",
        send: "傳送",
        stop: "停止",
        queue: "稍後傳送",
        talk: "語音對話",
        drop: "放開即可加入檔案",
      },
      ko: {
        label: "메시지 입력",
        placeholder: "질문이나 요청 입력",
        send: "보내기",
        stop: "중지",
        queue: "나중에 보내기",
        talk: "음성 대화 시작",
        drop: "여기에 파일을 놓아 첨부",
      },
      fr: {
        label: "Message",
        placeholder: "Poser une question",
        send: "Envoyer",
        stop: "Arrêter",
        queue: "Envoyer plus tard",
        talk: "Démarrer la discussion vocale",
        drop: "Déposer des fichiers à joindre",
      },
      en: {
        label: "Message",
        placeholder: "Ask anything",
        send: "Send",
        stop: "Stop",
        queue: "Queue message",
        talk: "Start voice chat",
        drop: "Drop files to attach",
      },
    },
    {
      label,
      placeholder,
      send: sendLabel,
      stop: stopLabel,
      queue: queueLabel,
      talk: talkLabel,
      drop: dropLabel,
    },
  );
  const [own, setOwn] = useState(defaultValue);
  const written = value ?? own;
  const field = useRef<HTMLTextAreaElement>(null);
  const hold = useJoinedRef(field, ref);
  const isCovered = row !== undefined && row !== null && row !== false;
  const isFilled = sendable ?? written.trim() !== "";
  const isEmpty = written.trim() === "" && !isFilled;
  const action = !working
    ? isEmpty && onTalk !== undefined
      ? "talk"
      : "send"
    : isFilled && onQueue !== undefined
      ? "queue"
      : "stop";
  const canSend = !disabled && isFilled && !isCovered;
  const stopping = usePresence(action === "queue", "--duration-fade-out");

  const change = (next: string) => {
    setOwn(next);
    onValueChange?.(next);
  };
  const send = () => {
    if (!canSend || (working && onQueue === undefined)) return;
    (working ? onQueue : onSend)?.(written.trim());
    if (value === undefined) change("");
    field.current?.focus();
  };
  const sendOnEnter = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || !sendsMessage(event)) return;
    event.preventDefault();
    send();
  };
  // The second click of a double click on send would land on what the button is by then.
  const press = (event: MouseEvent) => {
    if (action === "send" || action === "queue") send();
    else if (event.detail <= 1) (action === "stop" ? onStop : onTalk)?.();
  };
  // The button that removed a file by key is gone, and the focus with it.
  const keepFocus = (event: MouseEvent) => {
    if (
      event.detail === 0 &&
      event.target instanceof Element &&
      event.target.closest("[data-attachment-remove]") !== null
    )
      field.current?.focus();
  };
  // The words that come last stay in sight.
  useLayoutEffect(() => {
    if (!isCovered) return;
    const view = field.current?.closest(".ui-scroll-area__viewport");
    if (view) view.scrollTop = view.scrollHeight;
  }, [isCovered, written, uncertain]);
  const takesFiles = onFiles !== undefined && !disabled;
  // A cell copied from a sheet comes as text and as a picture of it; the text is what was meant.
  const pasteFiles = (event: ClipboardEvent<HTMLTextAreaElement>) => {
    onPaste?.(event);
    const { files, types } = event.clipboardData;
    if (!takesFiles || files.length === 0 || types.includes("text/plain"))
      return;
    event.preventDefault();
    onFiles([...files]);
  };
  const drop = useFileDrop(
    takesFiles
      ? (files) => {
          onFiles(files);
          field.current?.focus();
        }
      : undefined,
  );
  return (
    <div className={classes("ui-composer", className)} style={style} {...drop}>
      <Textarea
        {...rest}
        ref={hold}
        className="ui-composer__box"
        inert={isCovered}
        aria-label={text.label}
        placeholder={text.placeholder}
        enterKeyHint="send"
        value={isCovered ? written + uncertain : written}
        onValueChange={change}
        onKeyDown={sendOnEnter}
        onPaste={pasteFiles}
        disabled={disabled}
        minRows={minRows}
        maxRows={maxRows}
        header={
          attachments !== undefined && (
            <div className="ui-composer__attachments" onClick={keepFocus}>
              {attachments}
            </div>
          )
        }
        cover={
          isCovered &&
          (written + uncertain === "" ? (
            <span className="ui-composer__hint ui-chrome">
              {text.placeholder}
            </span>
          ) : (
            <Transcript text={written} rest={uncertain} />
          ))
        }
        footer={
          <>
            <span
              className="ui-composer__row"
              data-away={isCovered || undefined}
              inert={isCovered}
            >
              <span className="ui-composer__tools">{tools}</span>
              {stopping.mounted && (
                <IconButton
                  label={text.stop}
                  tone="secondary"
                  size="small"
                  tooltipSide="top"
                  className="ui-composer__stop"
                  {...presenceProps(stopping.closing)}
                  onClick={onStop}
                >
                  <StopGlyph size={16} />
                </IconButton>
              )}
              {voice}
              <IconButton
                label={text[action]}
                tone="primary"
                size="small"
                tooltipSide="top"
                tooltipAlign="end"
                className="ui-composer__send"
                data-action={action}
                disabled={
                  disabled ||
                  (action !== "stop" && action !== "talk" && !canSend)
                }
                focusableWhenDisabled
                onClick={press}
              >
                <Icon icon={ArrowUp} className="ui-composer__arrow" />
                <StopGlyph size={16} className="ui-composer__square" />
                {onTalk !== undefined && (
                  <Icon icon={VoiceIcon} className="ui-composer__waves" />
                )}
              </IconButton>
            </span>
            {row}
          </>
        }
      />
      <span className="ui-composer__drop ui-chrome" aria-hidden>
        {text.drop}
      </span>
    </div>
  );
}
