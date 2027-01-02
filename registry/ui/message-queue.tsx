"use client";

import { ArrowUp, CornerDownRight, Pencil, X } from "lucide-react";
import { type ComponentProps, useEffect, useRef, useState } from "react";
import { useAnnouncement } from "./announcement";
import { IconButton } from "./button";
import { ContentTransition } from "./content-transition";
import { Icon } from "./icon";
import { MessageEditor } from "./message-editor";
import { classes } from "./part";
import { useUiText } from "./ui-text";
import { useJoinedRef } from "./use-joined-ref";
import "./message-queue.css";

export interface QueuedMessage {
  readonly id: string;
  readonly text: string;
}

// A little longer than the row takes to fade and close.
const leaveMs = 280;

export interface MessageQueueProps extends Omit<
  ComponentProps<"ul">,
  "children"
> {
  /**
   * The messages in the order they will be sent. Keep the part in the page while there are none, so that it opens and
   * closes smoothly.
   */
  readonly messages: readonly QueuedMessage[];
  /** Called with the id and the new text when a waiting message was changed. */
  readonly onEdit: (id: string, text: string) => void;
  /** Called with the id when a waiting message is removed. */
  readonly onRemove: (id: string) => void;
  /** Called with the id when a message is to be sent without waiting for the answer. */
  readonly onSendNow: (id: string) => void;
  /** Its name for a screen reader, in place of the built-in one. */
  readonly label?: string;
  /** Your own words for the button that edits a message. */
  readonly editLabel?: string;
  /** Your own words for the button that removes a message. */
  readonly removeLabel?: string;
  /** Your own words for the button that sends at once. */
  readonly sendNowLabel?: string;
  /** Your own words for the button that saves the change. */
  readonly saveLabel?: string;
}

interface Row extends QueuedMessage {
  readonly leaving: boolean;
}

// Rows that are gone stay where they were until their room has closed.
function withLeaving(
  rows: readonly Row[],
  messages: readonly QueuedMessage[],
): readonly Row[] {
  const next: Row[] = messages.map((message) => ({
    ...message,
    leaving: false,
  }));
  for (const [at, row] of rows.entries())
    if (!messages.some(({ id }) => id === row.id))
      next.splice(Math.min(at, next.length), 0, { ...row, leaving: true });
  return next;
}

const isSame = (one: readonly Row[], other: readonly Row[]) =>
  one.length === other.length &&
  one.every(
    (row, at) =>
      row.id === other[at]?.id &&
      row.text === other[at]?.text &&
      row.leaving === other[at]?.leaving,
  );

// Above a `Composer`: what was written while the agent still answers, and is sent after it.
export function MessageQueue({
  messages,
  onEdit,
  onRemove,
  onSendNow,
  label,
  editLabel,
  removeLabel,
  sendNowLabel,
  saveLabel,
  className,
  ref,
  ...rest
}: MessageQueueProps) {
  const text = useUiText(
    {
      ja: {
        label: "送信待ちのメッセージ",
        edit: "編集",
        remove: "取り消し",
        sendNow: "今すぐ送信",
        save: "保存",
      },
      zh: {
        label: "待发送的消息",
        edit: "编辑",
        remove: "移除",
        sendNow: "立即发送",
        save: "保存",
      },
      "zh-Hant": {
        label: "待傳送的訊息",
        edit: "編輯",
        remove: "移除",
        sendNow: "立即傳送",
        save: "儲存",
      },
      ko: {
        label: "보내기 대기 중인 메시지",
        edit: "수정",
        remove: "삭제",
        sendNow: "지금 보내기",
        save: "저장",
      },
      fr: {
        label: "Messages en attente",
        edit: "Modifier",
        remove: "Retirer",
        sendNow: "Envoyer",
        save: "Enregistrer",
      },
      en: {
        label: "Queued messages",
        edit: "Edit",
        remove: "Remove",
        sendNow: "Send now",
        save: "Save",
      },
    },
    {
      label,
      edit: editLabel,
      remove: removeLabel,
      sendNow: sendNowLabel,
      save: saveLabel,
    },
  );
  const [rows, setRows] = useState<readonly Row[]>(() =>
    withLeaving([], messages),
  );
  // Those that come with the list stand there at once.
  const [first] = useState(() => new Set(messages.map(({ id }) => id)));
  const next = withLeaving(rows, messages);
  if (!isSame(rows, next)) setRows(next);
  const hasLeaving = rows.some((row) => row.leaving);
  useEffect(() => {
    if (!hasLeaving) return undefined;
    const timer = window.setTimeout(
      () => setRows((now) => now.filter((row) => !row.leaving)),
      leaveMs,
    );
    return () => window.clearTimeout(timer);
  }, [hasLeaving, rows]);

  const { region, announce } = useAnnouncement();
  const count = useRef(messages.length);
  const said = `${text.label} ${messages.length}`;
  useEffect(() => {
    if (messages.length > count.current) announce(said);
    count.current = messages.length;
  }, [messages.length, said, announce]);

  // The button that was pressed goes with its row; the same one of a neighbour takes the focus.
  const list = useRef<HTMLUListElement>(null);
  const passFocus = (id: string, what: string) => {
    const at = messages.findIndex((message) => message.id === id);
    const neighbour = messages[at + 1] ?? messages[at - 1];
    if (neighbour === undefined) return;
    list.current
      ?.querySelector<HTMLElement>(
        `[data-queued="${CSS.escape(neighbour.id)}"] [data-does="${what}"]`,
      )
      ?.focus({ preventScroll: true });
  };
  const [edited, setEdited] = useState<string>();
  const stopEditing = (id: string) => {
    setEdited(undefined);
    requestAnimationFrame(() =>
      list.current
        ?.querySelector<HTMLElement>(
          `[data-queued="${CSS.escape(id)}"] :not([inert]) > * [data-does="edit"]`,
        )
        ?.focus({ preventScroll: true }),
    );
  };
  return (
    <>
      <ul
        aria-label={text.label}
        {...rest}
        ref={useJoinedRef(list, ref)}
        className={classes("ui-message-queue", className)}
      >
        {rows.map(({ id, text: message, leaving }) => (
          <li
            key={id}
            className="ui-message-queue__item"
            data-queued={id}
            data-first={first.has(id) || undefined}
            data-leaving={leaving || undefined}
            inert={leaving}
          >
            <ContentTransition value={edited === id}>
              {edited === id ? (
                <MessageEditor
                  initial={message}
                  label={text.edit}
                  sendLabel={text.save}
                  onCancel={() => stopEditing(id)}
                  onSend={(changed) => {
                    onEdit(id, changed);
                    stopEditing(id);
                  }}
                />
              ) : (
                <div className="ui-message-queue__row ui-lined ui-holder">
                  <Icon
                    icon={CornerDownRight}
                    className="ui-message-queue__icon"
                  />
                  <span className="ui-message-queue__text ui-ink-box">
                    <span className="ui-message-queue__line">{message}</span>
                  </span>
                  <span className="ui-message-queue__actions">
                    <IconButton
                      label={text.edit}
                      size="compact"
                      tone="plain"
                      tooltipSide="top"
                      data-does="edit"
                      onClick={() => setEdited(id)}
                    >
                      <Icon icon={Pencil} />
                    </IconButton>
                    <IconButton
                      label={text.remove}
                      size="compact"
                      tone="plain"
                      tooltipSide="top"
                      data-does="remove"
                      onClick={() => {
                        passFocus(id, "remove");
                        onRemove(id);
                      }}
                    >
                      <Icon icon={X} />
                    </IconButton>
                    <IconButton
                      label={text.sendNow}
                      size="compact"
                      tone="plain"
                      tooltipSide="top"
                      tooltipAlign="end"
                      data-does="send"
                      onClick={() => {
                        passFocus(id, "send");
                        onSendNow(id);
                      }}
                    >
                      <Icon icon={ArrowUp} />
                    </IconButton>
                  </span>
                </div>
              )}
            </ContentTransition>
          </li>
        ))}
      </ul>
      {region}
    </>
  );
}
