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
  /** Called with the text on Enter or by the button. With `value` the app empties the field itself. */
  readonly onSend: (value: string) => void;
  /** Says that the agent is working: the button stops it, and Enter waits. */
  readonly working?: boolean;
  /** Called by the button that stops the agent while it is `working`. */
  readonly onStop?: () => void;
  /**
   * Called with what is written while the agent works, to be sent after its answer. Without it nothing can be sent
   * meanwhile.
   */
  readonly onQueue?: (value: string) => void;
  /** Called to begin a spoken conversation. The button offers it as long as there is nothing to send. */
  readonly onTalk?: () => void;
  /** Over the text, such as an `AttachmentList`. */
  readonly attachments?: ReactNode;
  /**
   * Called with files that are pasted into the text or dropped on the box. Without it the browser does what it always
   * does.
   */
  readonly onFiles?: (files: readonly File[]) => void;
  /** At the start of the row below the text, such as a button to attach a file or a menu. */
  readonly tools?: ReactNode;
  /** Beside the send button, such as a `DictationButton`. */
  readonly voice?: ReactNode;
  /**
   * Takes the place of the whole row for a while, such as `Dictation`. The text is then shown and cannot be written.
   */
  readonly row?: ReactNode;
  /** Words that are still being recognised, quieter and after the text. Only with `row`. */
  readonly uncertain?: string;
  /**
   * Says whether there is something to send, where the text alone does not tell, such as a file or one still on its
   * way.
   */
  readonly sendable?: boolean;
  /** Its name for a screen reader, in place of the built-in one. */
  readonly label?: string;
  /** Your own words for the button that sends. */
  readonly sendLabel?: string;
  /** Your own words for the button that stops the agent. */
  readonly stopLabel?: string;
  /** Your own words for the button that puts the text into the queue. */
  readonly queueLabel?: string;
  /** Your own words for the button that begins to talk. */
  readonly talkLabel?: string;
  /** Your own words for the hint while a file is held over the box. */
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
