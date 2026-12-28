import { Heart, MessagesSquare, Reply, RotateCw, Trash2 } from "lucide-react";
import { HeartFilled } from "lucide-extended-react";
import { type ReactNode, useRef, useState } from "react";
import { Avatar } from "../../registry/ui/avatar";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { ContentTransition } from "../../registry/ui/content-transition";
import { EmptyState } from "../../registry/ui/empty-state";
import { FeedbackButton } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { Marker } from "../../registry/ui/marker";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Textarea } from "../../registry/ui/textarea";
import { Timeline, TimelineItem } from "../../registry/ui/timeline";
import { Toggle } from "../../registry/ui/toggle";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "コメント", zh: "评论", en: "Comments" },
  group: "screens",
  topic: "magazine",
};

export const texts = defineTexts({
  ja: {
    exampleTalk: "返信つきのコメント欄",
    exampleStates: "空、送信失敗、受付終了",
    comments: "コメント",
    sort: "並び順",
    newest: "新着順",
    liked: "いいね順",
    write: "コメントを書く",
    writeHint: "あなたの街ではどうですか？",
    post: "投稿する",
    posting: "投稿中",
    reply: "返信",
    replyTo: (name: string) => `${name}さんに返信`,
    cancel: "キャンセル",
    like: "いいね",
    author: "筆者",
    delete: "削除",
    deleted: "コメントを削除しました",
    undo: "元に戻す",
    me: "吉川菜月",
    by1: "岡田修平",
    text1:
      "うちの町も2年前に変えました。誰も教えてくれなかったことですが、声で挨拶を交わすようになります。",
    nora: "佐伯のぞみ",
    answer1: "執筆中に知りたかったです。続報で引用してもいいですか？",
    answer2: "喜んで。11月にぜひ来てください、一番いい季節です。",
    by2: "瀬川理恵",
    text2:
      "騒音も測ったのでしょうか？道が暗いと車の速度が落ちると読んだことがあります。",
    answer3: "計測はしていませんが、バスの運転手も同じことを言っています。",
    by3: "森本悠太",
    text3:
      "星を400個数えたところでバスが出る。私の子ども時代がそのまま一文になっています。",
    state: "状態",
    stateEmpty: "空",
    stateFailed: "送信失敗",
    stateClosed: "受付終了",
    emptyTitle: "まだコメントはありません",
    emptyText: "記事を読んだ感想を筆者に伝えてみませんか。",
    failedBadge: "未送信",
    tryAgain: "再試行",
    closed: "コメント受付は12月27日に終了",
  },
  zh: {
    exampleTalk: "带回复的评论区",
    exampleStates: "空状态、发送失败与已关闭",
    comments: "评论",
    sort: "排序",
    newest: "最新",
    liked: "最多赞",
    write: "写评论",
    writeHint: "您住的地方是什么样的？",
    post: "发布",
    posting: "发布中",
    reply: "回复",
    replyTo: (name: string) => `回复${name}`,
    cancel: "取消",
    like: "赞",
    author: "作者",
    delete: "删除",
    deleted: "评论已删除",
    undo: "撤销",
    me: "宋佳宁",
    by1: "吴海涛",
    text1:
      "我们村两年前也改了。有件事没人提前告诉过我：大家开始听声音打招呼了。",
    nora: "林知夏",
    answer1: "写稿时要是知道这个细节就好了。后续报道里可以引用您的话吗？",
    answer2: "当然可以。十一月过来看看吧，那时候最舒服。",
    by2: "唐晓雯",
    text2: "镇上测过噪音吗？我读到过，街道暗一点，开车的人也会慢下来。",
    answer3: "没专门测过，不过公交车司机也是这么说的。",
    by3: "陆子昂",
    text3: "数到四百颗星星，班车就要开了。这一句话写尽了我的整个童年。",
    state: "状态",
    stateEmpty: "空状态",
    stateFailed: "未发布",
    stateClosed: "已关闭",
    emptyTitle: "还没有评论",
    emptyText: "和作者聊聊您对这篇文章的看法。",
    failedBadge: "未发布",
    tryAgain: "重试",
    closed: "评论已于12月27日关闭",
  },
  en: {
    exampleTalk: "Comments with replies",
    exampleStates: "Empty, not posted, closed",
    comments: "Comments",
    sort: "Order",
    newest: "Newest",
    liked: "Most liked",
    write: "Write a comment",
    writeHint: "What is it like where you live?",
    post: "Post",
    posting: "Posting",
    reply: "Reply",
    replyTo: (name: string) => `Reply to ${name}`,
    cancel: "Cancel",
    like: "Like",
    author: "Author",
    delete: "Delete",
    deleted: "Comment deleted",
    undo: "Undo",
    me: "Dana Whitfield",
    by1: "Marcus Bell",
    text1:
      "Our village did this two years ago. What nobody tells you: you start greeting people by their voices.",
    nora: "Nora Lindgren",
    answer1:
      "I wish I had known that while writing. May I quote you in the follow-up?",
    answer2: "Gladly. Come by in November, when it is at its best.",
    by2: "Priya Raman",
    text2:
      "Did the town measure noise too? I read that people drive more slowly on darker streets.",
    answer3: "They did not, though the bus drivers say the same.",
    by3: "Leo Castellan",
    text3:
      "Four hundred stars and then the bus leaves. That is my whole childhood in one sentence.",
    state: "State",
    stateEmpty: "Empty",
    stateFailed: "Not posted",
    stateClosed: "Closed",
    emptyTitle: "No comments yet",
    emptyText: "Tell the authors what you think of the story.",
    failedBadge: "Not posted",
    tryAgain: "Try again",
    closed: "Comments closed on December 27",
  },
});

interface Remark {
  readonly id: string;
  readonly by: string;
  readonly face: ReactNode;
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

interface FaceProps {
  readonly ground: string;
  readonly skin: string;
  readonly hair: string;
  readonly shirt: string;
  // The hair behind the head, and what of it falls over the forehead.
  readonly behind?: string;
  readonly over: string;
}

function Face({ ground, skin, hair, shirt, behind, over }: FaceProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden
      style={{ width: "100%", height: "100%" }}
    >
      <path fill={ground} d="M0 0h32v32H0Z" />
      {behind !== undefined && <path fill={hair} d={behind} />}
      <path fill={shirt} d="M4 32c0-6 5-9 12-9s12 3 12 9Z" />
      <path fill={skin} d="M13 18h6v5a3 3 0 0 1-6 0Z" />
      <circle cx="16" cy="14.5" r="6.5" fill={skin} />
      <path fill={hair} d={over} />
    </svg>
  );
}

const nora = (
  <Face
    ground="#d9e4dc"
    skin="#efc9a4"
    hair="#7a4a2b"
    shirt="#3d7a83"
    behind="M8 15c0-6 3-9.5 8-9.5s8 3.5 8 9.5v9H8Z"
    over="M9 14.5C8.5 9 12 6.5 16 6.5s7.5 2.5 7 8c-1.5-1-2.5-2.5-3-4-2 1.5-6 2-8 1.5-.5 1-1.5 2-3 2.5Z"
  />
);

const leo = (
  <Face
    ground="#e6dfc9"
    skin="#d9a57c"
    hair="#3a2a22"
    shirt="#7b9a58"
    over="M8.5 14a3.5 3.5 0 0 1 .5-5.5A4 4 0 0 1 14 5.5a4 4 0 0 1 5 .2 4 4 0 0 1 4.2 3.3A3.5 3.5 0 0 1 23.5 14c-1-1.5-1.5-2.5-3.5-3-2.5.8-5.5.8-8 0-2 .5-2.5 1.5-3.5 3Z"
  />
);

const priya = (
  <Face
    ground="#d8e2ea"
    skin="#b77c55"
    hair="#241d1c"
    shirt="#c9583d"
    behind="M8 15c0-6 3-9.5 8-9.5s8 3.5 8 9.5v9H8Z"
    over="M9 14.5C8.5 9 12 6.5 16 6.5s7.5 2.5 7 8c-1.5-1-2.5-2.5-3-4-2 1.5-6 2-8 1.5-.5 1-1.5 2-3 2.5Z"
  />
);

const marcus = (
  <Face
    ground="#dfe5d3"
    skin="#efc9a4"
    hair="#a7a39b"
    shirt="#35506b"
    over="M9.2 13C9 8.5 12 6.5 16 6.5s7 2 6.8 6.5c-1.5-2.5-3-3.5-6.8-3.5S10.7 10.5 9.2 13Z"
  />
);

const dana = (
  <Face
    ground="#ecd9cd"
    skin="#f0cfae"
    hair="#b5653b"
    shirt="#4a5b69"
    behind="M16 1.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z"
    over="M9 14.5C8.5 9 12 6.5 16 6.5s7.5 2.5 7 8c-1.5-1-2.5-2.5-3-4-2 1.5-6 2-8 1.5-.5 1-1.5 2-3 2.5Z"
  />
);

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
  const t = useTexts(texts);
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
              {t.cancel}
            </Button>
          )}
          <FeedbackButton
            tone={tone}
            size="small"
            disabled={isEmpty}
            feedback={isSending ? "working" : "idle"}
            workingLabel={t.posting}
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
  const t = useTexts(texts);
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
                {t.undo}
              </Button>
            }
          >
            {t.deleted}
          </Marker>
        }
      />
    );
  return (
    <TimelineItem
      by={remark.by}
      leading={
        <Avatar size={isAnswer ? "tiny" : "small"} aria-hidden>
          {remark.face}
        </Avatar>
      }
      at={remark.at}
      trailing={
        remark.role === "author" && <Badge leading={null}>{t.author}</Badge>
      }
      actions={
        <>
          <Toggle
            label={t.like}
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
              {t.reply}
            </Button>
          )}
          {remark.role === "me" && (
            <Button
              tone="ghost"
              size="compact"
              leading={<Icon icon={Trash2} />}
              onClick={() => setIsDeleted(true)}
            >
              {t.delete}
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
                  label={t.replyTo(remark.by)}
                  tone="secondary"
                  action={t.reply}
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
  const t = useTexts(texts);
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
        {t.comments}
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

function Talk() {
  const t = useTexts(texts);
  const [order, setOrder] = useState<"newest" | "liked">("newest");
  const nextId = useRef(1);
  const [remarks, setRemarks] = useState<readonly Remark[]>([
    {
      id: "stars",
      by: t.by3,
      face: leo,
      at: new Date(2026, 11, 15, 21, 48).getTime(),
      text: t.text3,
      likes: 41,
    },
    {
      id: "noise",
      by: t.by2,
      face: priya,
      at: new Date(2026, 11, 14, 12, 6).getTime(),
      text: t.text2,
      likes: 9,
      answers: [
        {
          id: "drivers",
          by: t.nora,
          face: nora,
          at: new Date(2026, 11, 14, 13, 30).getTime(),
          text: t.answer3,
          likes: 6,
          role: "author",
        },
      ],
    },
    {
      id: "voices",
      by: t.by1,
      face: marcus,
      at: new Date(2026, 11, 13, 8, 15).getTime(),
      text: t.text1,
      likes: 67,
      answers: [
        {
          id: "quote",
          by: t.nora,
          face: nora,
          at: new Date(2026, 11, 13, 9, 2).getTime(),
          text: t.answer1,
          likes: 12,
          role: "author",
        },
        {
          id: "gladly",
          by: t.by1,
          face: marcus,
          at: new Date(2026, 11, 13, 9, 40).getTime(),
          text: t.answer2,
          likes: 8,
        },
      ],
    },
  ]);
  const mine = (text: string): Remark => ({
    id: `mine-${nextId.current++}`,
    by: t.me,
    face: dana,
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
          label={t.sort}
          size="compact"
          widths="own"
          options={[
            { value: "newest", label: t.newest },
            { value: "liked", label: t.liked },
          ]}
          value={order}
          onValueChange={setOrder}
        />
      </Head>
      <WriteField
        label={t.write}
        placeholder={t.writeHint}
        tone="primary"
        action={t.post}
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

type State = "empty" | "failed" | "closed";

function SpecialCases() {
  const t = useTexts(texts);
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
        label={t.state}
        style={{ alignSelf: "center" }}
        options={[
          { value: "empty", label: t.stateEmpty },
          { value: "failed", label: t.stateFailed },
          { value: "closed", label: t.stateClosed },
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
              label={t.write}
              placeholder={t.writeHint}
              tone="primary"
              action={t.post}
              onSend={() => setState("closed")}
            />
            <EmptyState
              icon={MessagesSquare}
              title={t.emptyTitle}
              description={t.emptyText}
            />
          </section>
        ) : (
          <section style={column}>
            <Head count={state === "failed" ? 2 : 1} />
            <Timeline line={false}>
              {state === "failed" && (
                <TimelineItem
                  by={t.me}
                  leading={
                    <Avatar size="small" aria-hidden>
                      {dana}
                    </Avatar>
                  }
                  at={new Date(2026, 11, 16, 7, 52).getTime()}
                  trailing={
                    !isPosted && <Badge tone="danger">{t.failedBadge}</Badge>
                  }
                  actions={
                    !isPosted && (
                      <FeedbackButton
                        tone="primary"
                        size="compact"
                        feedback={isRetrying ? "working" : "idle"}
                        workingLabel={t.posting}
                        leading={<Icon icon={RotateCw} />}
                        onClick={() => void retry()}
                      >
                        {t.tryAgain}
                      </FeedbackButton>
                    )
                  }
                >
                  {t.answer2}
                </TimelineItem>
              )}
              <TimelineItem
                by={t.by3}
                leading={
                  <Avatar size="small" aria-hidden>
                    {leo}
                  </Avatar>
                }
                at={new Date(2026, 11, 15, 21, 48).getTime()}
              >
                {t.text3}
              </TimelineItem>
            </Timeline>
            {state === "closed" && <Marker line>{t.closed}</Marker>}
          </section>
        )}
      </ContentTransition>
    </div>
  );
}

export default function CommentsDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleTalk} of={Talk} />
      <Example title={t.exampleStates} of={SpecialCases} />
    </Examples>
  );
}
