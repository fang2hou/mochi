var e={texts:{exampleTalk:`含回覆的留言串`,exampleStates:`空白、送出失敗與已關閉`,comments:`留言`,sort:`排序`,newest:`最新`,liked:`最多讚`,write:`撰寫留言`,writeHint:`您住的地方是什麼樣子？`,post:`送出`,posting:`送出中`,reply:`回覆`,replyTo:e=>`回覆${e}`,cancel:`取消`,like:`讚`,author:`作者`,delete:`刪除`,deleted:`已刪除留言`,undo:`復原`,me:`黃品妍`,by1:`吳冠宇`,text1:`我們社區兩年前也改了。有件事沒人先提醒過：大家開始聽聲音認人打招呼了。`,nora:`林宥彤`,answer1:`寫稿時要是知道這件事就好了。後續報導可以引用您的話嗎？`,answer2:`當然好。十一月過來走走吧，那時候最迷人。`,by2:`鄭詠心`,text2:`鎮上有順便測噪音嗎？我讀過報導說街道暗一點，開車也會跟著慢下來。`,answer3:`沒有特別測，不過公車司機也是這麼說的。`,by3:`劉子軒`,text3:`數到四百顆星星，公車就要開了。這一句話根本就是我的整個童年。`,state:`狀態`,stateEmpty:`空白`,stateFailed:`送出失敗`,stateClosed:`已關閉`,emptyTitle:`目前還沒有留言`,emptyText:`和作者分享您對這篇文章的想法。`,failedBadge:`未送出`,tryAgain:`重試`,closed:`留言已於12月27日關閉`},code:{talk:`import { Heart, Reply, Trash2 } from "lucide-react";
import { HeartFilled } from "lucide-extended-react";
import { type ReactNode, useRef, useState } from "react";
import { type AvatarFace } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ContentTransition } from "./ui/content-transition";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { SegmentedControl } from "./ui/segmented-control";
import { Textarea } from "./ui/textarea";
import { Timeline, TimelineItem } from "./ui/timeline";
import { Toggle } from "./ui/toggle";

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
              取消
            </Button>
          )}
          <FeedbackButton
            tone={tone}
            size="small"
            disabled={isEmpty}
            feedback={isSending ? "working" : "idle"}
            workingLabel="送出中"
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
                復原
              </Button>
            }
          >
            已刪除留言
          </Marker>
        }
      />
    );
  return (
    <TimelineItem
      by={remark.by}
      face={remark.face}
      at={remark.at}
      trailing={remark.role === "author" && <Badge leading={null}>作者</Badge>}
      actions={
        <>
          <Toggle
            label="讚"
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
              回覆
            </Button>
          )}
          {remark.role === "me" && (
            <Button
              tone="ghost"
              size="compact"
              leading={<Icon icon={Trash2} />}
              onClick={() => setIsDeleted(true)}
            >
              刪除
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
                  label={\`回覆\${remark.by}\`}
                  tone="secondary"
                  action="回覆"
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
        留言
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
      by: "劉子軒",
      face: "matcha",
      at: new Date(2026, 11, 15, 21, 48).getTime(),
      text: "數到四百顆星星，公車就要開了。這一句話根本就是我的整個童年。",
      likes: 41,
    },
    {
      id: "noise",
      by: "鄭詠心",
      face: "mandarin",
      at: new Date(2026, 11, 14, 12, 6).getTime(),
      text: "鎮上有順便測噪音嗎？我讀過報導說街道暗一點，開車也會跟著慢下來。",
      likes: 9,
      answers: [
        {
          id: "drivers",
          by: "林宥彤",
          face: "sakura",
          at: new Date(2026, 11, 14, 13, 30).getTime(),
          text: "沒有特別測，不過公車司機也是這麼說的。",
          likes: 6,
          role: "author",
        },
      ],
    },
    {
      id: "voices",
      by: "吳冠宇",
      face: "sesame",
      at: new Date(2026, 11, 13, 8, 15).getTime(),
      text: "我們社區兩年前也改了。有件事沒人先提醒過：大家開始聽聲音認人打招呼了。",
      likes: 67,
      answers: [
        {
          id: "quote",
          by: "林宥彤",
          face: "sakura",
          at: new Date(2026, 11, 13, 9, 2).getTime(),
          text: "寫稿時要是知道這件事就好了。後續報導可以引用您的話嗎？",
          likes: 12,
          role: "author",
        },
        {
          id: "gladly",
          by: "吳冠宇",
          face: "sesame",
          at: new Date(2026, 11, 13, 9, 40).getTime(),
          text: "當然好。十一月過來走走吧，那時候最迷人。",
          likes: 8,
        },
      ],
    },
  ]);
  const mine = (text: string): Remark => ({
    id: \`mine-\${nextId.current++}\`,
    by: "黃品妍",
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
          label="排序"
          size="compact"
          widths="own"
          options={[
            { value: "newest", label: "最新" },
            { value: "liked", label: "最多讚" },
          ]}
          value={order}
          onValueChange={setOrder}
        />
      </Head>
      <WriteField
        label="撰寫留言"
        placeholder="您住的地方是什麼樣子？"
        tone="primary"
        action="送出"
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
}`,"special-cases":`import { MessagesSquare, RotateCw } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { SegmentedControl } from "./ui/segmented-control";
import { Textarea } from "./ui/textarea";
import { Timeline, TimelineItem } from "./ui/timeline";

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
              取消
            </Button>
          )}
          <FeedbackButton
            tone={tone}
            size="small"
            disabled={isEmpty}
            feedback={isSending ? "working" : "idle"}
            workingLabel="送出中"
            onClick={() => void send()}
          >
            {action}
          </FeedbackButton>
        </span>
      }
    />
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
        留言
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

type State = "empty" | "failed" | "closed";

export function SpecialCases() {
  const [state, setState] = useState<State>("failed");
  const [isRetrying, setIsRetrying] = useState(false);
  const [isPosted, setIsPosted] = useState(false);
  const retry = async () => {
    setIsRetrying(true);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 1200);
    });
    setIsRetrying(false);
    setIsPosted(true);
  };
  return (
    <div style={{ ...column, width: 600 }}>
      <SegmentedControl
        label="狀態"
        style={{ alignSelf: "center" }}
        options={[
          { value: "empty", label: "空白" },
          { value: "failed", label: "送出失敗" },
          { value: "closed", label: "已關閉" },
        ]}
        value={state}
        onValueChange={(next) => {
          setState(next);
          setIsPosted(false);
        }}
      />
      <ContentTransition value={state}>
        {state === "empty" ? (
          <section style={column}>
            <Head count={0} />
            <WriteField
              label="撰寫留言"
              placeholder="您住的地方是什麼樣子？"
              tone="primary"
              action="送出"
              onSend={() => setState("closed")}
            />
            <EmptyState
              icon={MessagesSquare}
              title="目前還沒有留言"
              description="和作者分享您對這篇文章的想法。"
            />
          </section>
        ) : (
          <section style={column}>
            <Head count={state === "failed" ? 2 : 1} />
            <Timeline line={false}>
              {state === "failed" && (
                <TimelineItem
                  by="黃品妍"
                  face="strawberry"
                  at={new Date(2026, 11, 16, 7, 52).getTime()}
                  trailing={!isPosted && <Badge tone="danger">未送出</Badge>}
                  actions={
                    !isPosted && (
                      <FeedbackButton
                        tone="primary"
                        size="compact"
                        feedback={isRetrying ? "working" : "idle"}
                        workingLabel="送出中"
                        leading={<Icon icon={RotateCw} />}
                        onClick={() => void retry()}
                      >
                        重試
                      </FeedbackButton>
                    )
                  }
                >
                  當然好。十一月過來走走吧，那時候最迷人。
                </TimelineItem>
              )}
              <TimelineItem
                by="劉子軒"
                face="matcha"
                at={new Date(2026, 11, 15, 21, 48).getTime()}
              >
                數到四百顆星星，公車就要開了。這一句話根本就是我的整個童年。
              </TimelineItem>
            </Timeline>
            {state === "closed" && <Marker line>留言已於12月27日關閉</Marker>}
          </section>
        )}
      </ContentTransition>
    </div>
  );
}`}};export{e as default};