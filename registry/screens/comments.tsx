"use client";

import { Heart, Reply, Trash2 } from "lucide-react";
import { HeartFilled } from "lucide-extended-react";
import { type ReactNode, useRef, useState } from "react";
import { type AvatarFace } from "@/registry/mochi/ui/avatar";
import { Badge } from "@/registry/mochi/ui/badge";
import { Button } from "@/registry/mochi/ui/button";
import { ContentTransition } from "@/registry/mochi/ui/content-transition";
import { FeedbackButton } from "@/registry/mochi/ui/feedback";
import { Icon } from "@/registry/mochi/ui/icon";
import { Marker } from "@/registry/mochi/ui/marker";
import { SegmentedControl } from "@/registry/mochi/ui/segmented-control";
import { Textarea } from "@/registry/mochi/ui/textarea";
import { Timeline, TimelineItem } from "@/registry/mochi/ui/timeline";
import { Toggle } from "@/registry/mochi/ui/toggle";

interface Remark {
  readonly id: string;
  readonly by: string;
  readonly face: AvatarFace;
  readonly at: number;
  readonly text: string;
  readonly likes: number;
  readonly role?: "author" | "me";
  readonly answers?: readonly Remark[];
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-12)",
} as const;

interface WriteFieldProps {
  readonly label: string;
  readonly placeholder?: string;
  readonly tone: "primary" | "secondary";
  readonly action: string;
  readonly autoFocus?: boolean;
  readonly onSend: (text: string) => void;
  readonly onCancel?: () => void;
}

function WriteField({
  label,
  placeholder,
  tone,
  action,
  autoFocus,
  onSend,
  onCancel,
}: WriteFieldProps) {
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const isEmpty = draft.trim() === "";
  const send = async () => {
    if (isEmpty || isSending) return;
    setIsSending(true);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 700);
    });
    setIsSending(false);
    setDraft("");
    onSend(draft.trim());
  };
  return (
    <Textarea
      aria-label={label}
      placeholder={placeholder ?? label}
      autoFocus={autoFocus}
      minRows={2}
      value={draft}
      onValueChange={setDraft}
      onSubmit={() => void send()}
      footer={
        <span
          style={{
            display: "flex",
            gap: "var(--space-4)",
            marginInlineStart: "auto",
          }}
        >
          {onCancel !== undefined && (
            <Button tone="ghost" size="small" onClick={onCancel}>
              Cancel
            </Button>
          )}
          <FeedbackButton
            tone={tone}
            size="small"
            disabled={isEmpty}
            feedback={isSending ? "working" : "idle"}
            workingLabel="Posting"
            onClick={() => void send()}
          >
            {action}
          </FeedbackButton>
        </span>
      }
    />
  );
}

interface RemarkItemProps {
  readonly remark: Remark;
  readonly isAnswer?: boolean;
  readonly onAnswer?: (text: string) => void;
}

function RemarkItem({ remark, isAnswer = false, onAnswer }: RemarkItemProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isAnswering, setIsAnswering] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);
  const answers = remark.answers ?? [];
  if (isDeleted)
    return (
      <TimelineItem
        leading={<Icon icon={Trash2} />}
        title={
          <Marker
            action={
              <Button
                tone="ghost"
                size="compact"
                onClick={() => setIsDeleted(false)}
              >
                Undo
              </Button>
            }
          >
            Comment deleted
          </Marker>
        }
      />
    );
  return (
    <TimelineItem
      by={remark.by}
      face={remark.face}
      at={remark.at}
      trailing={
        remark.role === "author" && <Badge leading={null}>Author</Badge>
      }
      actions={
        <>
          <Toggle
            label="Like"
            tone="plain"
            size="compact"
            count={remark.likes + (isLiked ? 1 : 0)}
            pressed={isLiked}
            onPressedChange={setIsLiked}
            leading={<Icon icon={Heart} />}
            pressedIcon={<Icon icon={HeartFilled} />}
          />
          {!isAnswer && onAnswer !== undefined && (
            <Button
              tone="ghost"
              size="compact"
              leading={<Icon icon={Reply} />}
              onClick={() => setIsAnswering(true)}
            >
              Reply
            </Button>
          )}
          {remark.role === "me" && (
            <Button
              tone="ghost"
              size="compact"
              leading={<Icon icon={Trash2} />}
              onClick={() => setIsDeleted(true)}
            >
              Delete
            </Button>
          )}
        </>
      }
      replies={
        answers.length === 0 && !isAnswering ? undefined : (
          <>
            {answers.map((answer) => (
              <RemarkItem key={answer.id} remark={answer} isAnswer />
            ))}
            {isAnswering && (
              <li style={{ gridColumn: "1 / -1" }}>
                <WriteField
                  label={`Reply to ${remark.by}`}
                  tone="secondary"
                  action="Reply"
                  autoFocus
                  onCancel={() => setIsAnswering(false)}
                  onSend={(text) => {
                    setIsAnswering(false);
                    onAnswer?.(text);
                  }}
                />
              </li>
            )}
          </>
        )
      }
    >
      {remark.text}
    </TimelineItem>
  );
}

interface HeadProps {
  readonly count: number;
  readonly children?: ReactNode;
}

function Head({ count, children }: HeadProps) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "var(--space-4) var(--space-8)",
      }}
    >
      <h2
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: "var(--space-4)",
          margin: 0,
          color: "var(--color-text-strong)",
          fontSize: "var(--text-title)",
          lineHeight: "var(--leading-title)",
        }}
      >
        Comments
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-body)",
            fontWeight: 500,
          }}
        >
          {count}
        </span>
      </h2>
      {children}
    </div>
  );
}

export function Talk() {
  const [order, setOrder] = useState<"newest" | "liked">("newest");
  const nextId = useRef(1);
  const [remarks, setRemarks] = useState<readonly Remark[]>([
    {
      id: "stars",
      by: "Leo Castellan",
      face: "matcha",
      at: new Date(2026, 11, 15, 21, 48).getTime(),
      text: "Four hundred stars and then the bus leaves. That is my whole childhood in one sentence.",
      likes: 41,
    },
    {
      id: "noise",
      by: "Priya Raman",
      face: "mandarin",
      at: new Date(2026, 11, 14, 12, 6).getTime(),
      text: "Did the town measure noise too? I read that people drive more slowly on darker streets.",
      likes: 9,
      answers: [
        {
          id: "drivers",
          by: "Nora Lindgren",
          face: "sakura",
          at: new Date(2026, 11, 14, 13, 30).getTime(),
          text: "They did not, though the bus drivers say the same.",
          likes: 6,
          role: "author",
        },
      ],
    },
    {
      id: "voices",
      by: "Marcus Bell",
      face: "sesame",
      at: new Date(2026, 11, 13, 8, 15).getTime(),
      text: "Our village did this two years ago. What nobody tells you: you start greeting people by their voices.",
      likes: 67,
      answers: [
        {
          id: "quote",
          by: "Nora Lindgren",
          face: "sakura",
          at: new Date(2026, 11, 13, 9, 2).getTime(),
          text: "I wish I had known that while writing. May I quote you in the follow-up?",
          likes: 12,
          role: "author",
        },
        {
          id: "gladly",
          by: "Marcus Bell",
          face: "sesame",
          at: new Date(2026, 11, 13, 9, 40).getTime(),
          text: "Gladly. Come by in November, when it is at its best.",
          likes: 8,
        },
      ],
    },
  ]);
  const mine = (text: string): Remark => ({
    id: `mine-${nextId.current++}`,
    by: "Dana Whitfield",
    face: "strawberry",
    at: Date.now(),
    text,
    likes: 0,
    role: "me",
  });
  const count = remarks.reduce(
    (sum, { answers = [] }) => sum + 1 + answers.length,
    0,
  );
  const sorted = remarks.toSorted((one, other) =>
    order === "liked" ? other.likes - one.likes : other.at - one.at,
  );
  return (
    <section style={{ ...column, width: 600 }}>
      <Head count={count}>
        <SegmentedControl
          label="Order"
          size="compact"
          widths="own"
          options={[
            { value: "newest", label: "Newest" },
            { value: "liked", label: "Most liked" },
          ]}
          value={order}
          onValueChange={setOrder}
        />
      </Head>
      <WriteField
        label="Write a comment"
        placeholder="What is it like where you live?"
        tone="primary"
        action="Post"
        onSend={(text) => setRemarks((now) => [mine(text), ...now])}
      />
      <ContentTransition value={order}>
        <Timeline line={false}>
          {sorted.map((remark) => (
            <RemarkItem
              key={remark.id}
              remark={remark}
              onAnswer={(text) =>
                setRemarks((now) =>
                  now.map((each) =>
                    each.id === remark.id
                      ? {
                          ...each,
                          answers: [...(each.answers ?? []), mine(text)],
                        }
                      : each,
                  ),
                )
              }
            />
          ))}
        </Timeline>
      </ContentTransition>
    </section>
  );
}
