var e={texts:{exampleTalk:`답글이 달린 댓글창`,exampleStates:`비어 있음, 등록 실패, 마감`,comments:`댓글`,sort:`정렬`,newest:`최신순`,liked:`공감순`,write:`댓글 쓰기`,writeHint:`사시는 동네는 어떤가요?`,post:`등록`,posting:`등록 중`,reply:`답글`,replyTo:e=>`${e} 님에게 답글`,cancel:`취소`,like:`공감`,author:`글쓴이`,delete:`삭제`,deleted:`댓글을 삭제했어요`,undo:`실행 취소`,me:`노수빈`,by1:`조현기`,text1:`우리 마을도 2년 전에 바꿨어요. 아무도 미리 안 알려 주는 점이 하나 있는데, 목소리만 듣고도 인사를 나누게 돼요.`,nora:`윤서하`,answer1:`글을 쓸 때 알았더라면 좋았겠어요. 후속 기사에 인용해도 될까요?`,answer2:`물론이죠. 11월에 한번 놀러 오세요, 그때가 제일 좋거든요.`,by2:`표유진`,text2:`마을에서 소음도 측정했나요? 길이 어두워지면 차들이 더 천천히 달린다는 글을 읽은 적이 있어요.`,answer3:`따로 측정하진 않았지만 버스 기사님들도 똑같이 말씀하세요.`,by3:`남기훈`,text3:`별을 사백 개 세고 나니 버스가 떠난다니, 제 어린 시절을 한 문장으로 옮겨 놓은 것 같아요.`,state:`상태`,stateEmpty:`비어 있음`,stateFailed:`등록 실패`,stateClosed:`마감`,emptyTitle:`아직 댓글이 없어요`,emptyText:`이 글을 읽은 생각을 글쓴이에게 들려주세요.`,failedBadge:`등록 안 됨`,tryAgain:`다시 시도`,closed:`12월 27일에 댓글 마감`},code:{talk:`import { Heart, Reply, Trash2 } from "lucide-react";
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
              취소
            </Button>
          )}
          <FeedbackButton
            tone={tone}
            size="small"
            disabled={isEmpty}
            feedback={isSending ? "working" : "idle"}
            workingLabel="등록 중"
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
                실행 취소
              </Button>
            }
          >
            댓글을 삭제했어요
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
        remark.role === "author" && <Badge leading={null}>글쓴이</Badge>
      }
      actions={
        <>
          <Toggle
            label="공감"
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
              답글
            </Button>
          )}
          {remark.role === "me" && (
            <Button
              tone="ghost"
              size="compact"
              leading={<Icon icon={Trash2} />}
              onClick={() => setIsDeleted(true)}
            >
              삭제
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
                  label={\`\${remark.by} 님에게 답글\`}
                  tone="secondary"
                  action="답글"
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
        댓글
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
      by: "남기훈",
      face: "matcha",
      at: new Date(2026, 11, 15, 21, 48).getTime(),
      text: "별을 사백 개 세고 나니 버스가 떠난다니, 제 어린 시절을 한 문장으로 옮겨 놓은 것 같아요.",
      likes: 41,
    },
    {
      id: "noise",
      by: "표유진",
      face: "mandarin",
      at: new Date(2026, 11, 14, 12, 6).getTime(),
      text: "마을에서 소음도 측정했나요? 길이 어두워지면 차들이 더 천천히 달린다는 글을 읽은 적이 있어요.",
      likes: 9,
      answers: [
        {
          id: "drivers",
          by: "윤서하",
          face: "sakura",
          at: new Date(2026, 11, 14, 13, 30).getTime(),
          text: "따로 측정하진 않았지만 버스 기사님들도 똑같이 말씀하세요.",
          likes: 6,
          role: "author",
        },
      ],
    },
    {
      id: "voices",
      by: "조현기",
      face: "sesame",
      at: new Date(2026, 11, 13, 8, 15).getTime(),
      text: "우리 마을도 2년 전에 바꿨어요. 아무도 미리 안 알려 주는 점이 하나 있는데, 목소리만 듣고도 인사를 나누게 돼요.",
      likes: 67,
      answers: [
        {
          id: "quote",
          by: "윤서하",
          face: "sakura",
          at: new Date(2026, 11, 13, 9, 2).getTime(),
          text: "글을 쓸 때 알았더라면 좋았겠어요. 후속 기사에 인용해도 될까요?",
          likes: 12,
          role: "author",
        },
        {
          id: "gladly",
          by: "조현기",
          face: "sesame",
          at: new Date(2026, 11, 13, 9, 40).getTime(),
          text: "물론이죠. 11월에 한번 놀러 오세요, 그때가 제일 좋거든요.",
          likes: 8,
        },
      ],
    },
  ]);
  const mine = (text: string): Remark => ({
    id: \`mine-\${nextId.current++}\`,
    by: "노수빈",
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
          label="정렬"
          size="compact"
          widths="own"
          options={[
            { value: "newest", label: "최신순" },
            { value: "liked", label: "공감순" },
          ]}
          value={order}
          onValueChange={setOrder}
        />
      </Head>
      <WriteField
        label="댓글 쓰기"
        placeholder="사시는 동네는 어떤가요?"
        tone="primary"
        action="등록"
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
              취소
            </Button>
          )}
          <FeedbackButton
            tone={tone}
            size="small"
            disabled={isEmpty}
            feedback={isSending ? "working" : "idle"}
            workingLabel="등록 중"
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
        댓글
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
        label="상태"
        style={{ alignSelf: "center" }}
        options={[
          { value: "empty", label: "비어 있음" },
          { value: "failed", label: "등록 실패" },
          { value: "closed", label: "마감" },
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
              label="댓글 쓰기"
              placeholder="사시는 동네는 어떤가요?"
              tone="primary"
              action="등록"
              onSend={() => setState("closed")}
            />
            <EmptyState
              icon={MessagesSquare}
              title="아직 댓글이 없어요"
              description="이 글을 읽은 생각을 글쓴이에게 들려주세요."
            />
          </section>
        ) : (
          <section style={column}>
            <Head count={state === "failed" ? 2 : 1} />
            <Timeline line={false}>
              {state === "failed" && (
                <TimelineItem
                  by="노수빈"
                  face="strawberry"
                  at={new Date(2026, 11, 16, 7, 52).getTime()}
                  trailing={
                    !isPosted && <Badge tone="danger">등록 안 됨</Badge>
                  }
                  actions={
                    !isPosted && (
                      <FeedbackButton
                        tone="primary"
                        size="compact"
                        feedback={isRetrying ? "working" : "idle"}
                        workingLabel="등록 중"
                        leading={<Icon icon={RotateCw} />}
                        onClick={() => void retry()}
                      >
                        다시 시도
                      </FeedbackButton>
                    )
                  }
                >
                  물론이죠. 11월에 한번 놀러 오세요, 그때가 제일 좋거든요.
                </TimelineItem>
              )}
              <TimelineItem
                by="남기훈"
                face="matcha"
                at={new Date(2026, 11, 15, 21, 48).getTime()}
              >
                별을 사백 개 세고 나니 버스가 떠난다니, 제 어린 시절을 한
                문장으로 옮겨 놓은 것 같아요.
              </TimelineItem>
            </Timeline>
            {state === "closed" && <Marker line>12월 27일에 댓글 마감</Marker>}
          </section>
        )}
      </ContentTransition>
    </div>
  );
}`}};export{e as default};