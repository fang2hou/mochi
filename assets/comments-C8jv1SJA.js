import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{n as t,t as n}from"./heart-filled-D2xLbsQC.js";import{t as r}from"./messages-square-xUJLCpJh.js";import{t as i}from"./reply-DnNURyfh.js";import{$l as a,$u as o,Bl as s,Ji as c,Ul as l,Wd as u,Wn as d,Yi as f,b as p,br as m,fd as h,lr as g,lu as _,x as v,zo as y}from"./index-CM4ERr-A.js";import{t as b}from"./empty-state-DSipR97r.js";import{n as x}from"./marker-fp0ZlFmq.js";import{n as S,t as C}from"./timeline-yWQmLUin.js";import{t as w}from"./toggle-BHpKPTWW.js";var T=e(u(),1),E=_(),D={title:{ja:`コメント`,zh:`评论`,en:`Comments`},group:`screens`,topic:`reading`},O=f({ja:{exampleTalk:`返信つきのコメント欄`,exampleStates:`空、送信失敗、受付終了`,comments:`コメント`,sort:`並び順`,newest:`新着順`,liked:`いいね順`,write:`コメントを書く`,writeHint:`あなたの街ではどうですか？`,post:`投稿する`,posting:`投稿中`,reply:`返信`,replyTo:e=>`${e}さんに返信`,cancel:`キャンセル`,like:`いいね`,author:`筆者`,delete:`削除`,deleted:`コメントを削除しました`,undo:`元に戻す`,me:`吉川菜月`,by1:`岡田修平`,text1:`うちの町も2年前に変えました。誰も教えてくれなかったことですが、声で挨拶を交わすようになります。`,nora:`佐伯のぞみ`,answer1:`執筆中に知りたかったです。続報で引用してもいいですか？`,answer2:`喜んで。11月にぜひ来てください、一番いい季節です。`,by2:`瀬川理恵`,text2:`騒音も測ったのでしょうか？道が暗いと車の速度が落ちると読んだことがあります。`,answer3:`計測はしていませんが、バスの運転手も同じことを言っています。`,by3:`森本悠太`,text3:`星を400個数えたところでバスが出る。私の子ども時代がそのまま一文になっています。`,state:`状態`,stateEmpty:`空`,stateFailed:`送信失敗`,stateClosed:`受付終了`,emptyTitle:`まだコメントはありません`,emptyText:`記事を読んだ感想を筆者に伝えてみませんか。`,failedBadge:`未送信`,tryAgain:`再試行`,closed:`コメント受付は12月27日に終了`},zh:{exampleTalk:`带回复的评论区`,exampleStates:`空状态、发送失败与已关闭`,comments:`评论`,sort:`排序`,newest:`最新`,liked:`最多赞`,write:`写评论`,writeHint:`您住的地方是什么样的？`,post:`发布`,posting:`发布中`,reply:`回复`,replyTo:e=>`回复${e}`,cancel:`取消`,like:`赞`,author:`作者`,delete:`删除`,deleted:`评论已删除`,undo:`撤销`,me:`宋佳宁`,by1:`吴海涛`,text1:`我们村两年前也改了。有件事没人提前告诉过我：大家开始听声音打招呼了。`,nora:`林知夏`,answer1:`写稿时要是知道这个细节就好了。后续报道里可以引用您的话吗？`,answer2:`当然可以。十一月过来看看吧，那时候最舒服。`,by2:`唐晓雯`,text2:`镇上测过噪音吗？我读到过，街道暗一点，开车的人也会慢下来。`,answer3:`没专门测过，不过公交车司机也是这么说的。`,by3:`陆子昂`,text3:`数到四百颗星星，班车就要开了。这一句话写尽了我的整个童年。`,state:`状态`,stateEmpty:`空状态`,stateFailed:`未发布`,stateClosed:`已关闭`,emptyTitle:`还没有评论`,emptyText:`和作者聊聊您对这篇文章的看法。`,failedBadge:`未发布`,tryAgain:`重试`,closed:`评论已于12月27日关闭`},en:{exampleTalk:`Comments with replies`,exampleStates:`Empty, not posted, closed`,comments:`Comments`,sort:`Order`,newest:`Newest`,liked:`Most liked`,write:`Write a comment`,writeHint:`What is it like where you live?`,post:`Post`,posting:`Posting`,reply:`Reply`,replyTo:e=>`Reply to ${e}`,cancel:`Cancel`,like:`Like`,author:`Author`,delete:`Delete`,deleted:`Comment deleted`,undo:`Undo`,me:`Dana Whitfield`,by1:`Marcus Bell`,text1:`Our village did this two years ago. What nobody tells you: you start greeting people by their voices.`,nora:`Nora Lindgren`,answer1:`I wish I had known that while writing. May I quote you in the follow-up?`,answer2:`Gladly. Come by in November, when it is at its best.`,by2:`Priya Raman`,text2:`Did the town measure noise too? I read that people drive more slowly on darker streets.`,answer3:`They did not, though the bus drivers say the same.`,by3:`Leo Castellan`,text3:`Four hundred stars and then the bus leaves. That is my whole childhood in one sentence.`,state:`State`,stateEmpty:`Empty`,stateFailed:`Not posted`,stateClosed:`Closed`,emptyTitle:`No comments yet`,emptyText:`Tell the authors what you think of the story.`,failedBadge:`Not posted`,tryAgain:`Try again`,closed:`Comments closed on December 27`}},`comments.texts`),k={display:`flex`,flexDirection:`column`,gap:`var(--space-12)`};function A({label:e,placeholder:t,tone:n,action:r,autoFocus:i,onSend:o,onCancel:s}){let l=c(O),[u,f]=(0,T.useState)(``),[p,h]=(0,T.useState)(!1),g=u.trim()===``,_=async()=>{g||p||(h(!0),await new Promise(e=>{window.setTimeout(e,700)}),h(!1),f(``),o(u.trim()))};return(0,E.jsx)(d,{"aria-label":e,placeholder:t??e,autoFocus:i,minRows:2,value:u,onValueChange:f,onSubmit:()=>void _(),footer:(0,E.jsxs)(`span`,{style:{display:`flex`,gap:`var(--space-4)`,marginInlineStart:`auto`},children:[s!==void 0&&(0,E.jsx)(a,{tone:`ghost`,size:`small`,onClick:s,children:l.cancel}),(0,E.jsx)(m,{tone:n,size:`small`,disabled:g,feedback:p?`working`:`idle`,workingLabel:l.posting,onClick:()=>void _(),children:r})]})})}function j({remark:e,isAnswer:r=!1,onAnswer:l}){let u=c(O),[d,f]=(0,T.useState)(!1),[p,m]=(0,T.useState)(!1),[h,_]=(0,T.useState)(!1),v=e.answers??[];return h?(0,E.jsx)(S,{leading:(0,E.jsx)(s,{icon:o}),title:(0,E.jsx)(x,{action:(0,E.jsx)(a,{tone:`ghost`,size:`compact`,onClick:()=>_(!1),children:u.undo}),children:u.deleted})}):(0,E.jsx)(S,{by:e.by,face:e.face,at:e.at,trailing:e.role===`author`&&(0,E.jsx)(g,{leading:null,children:u.author}),actions:(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(w,{label:u.like,tone:`plain`,size:`compact`,count:e.likes+ +!!d,pressed:d,onPressedChange:f,leading:(0,E.jsx)(s,{icon:t}),pressedIcon:(0,E.jsx)(s,{icon:n})}),!r&&l!==void 0&&(0,E.jsx)(a,{tone:`ghost`,size:`compact`,leading:(0,E.jsx)(s,{icon:i}),onClick:()=>m(!0),children:u.reply}),e.role===`me`&&(0,E.jsx)(a,{tone:`ghost`,size:`compact`,leading:(0,E.jsx)(s,{icon:o}),onClick:()=>_(!0),children:u.delete})]}),replies:v.length===0&&!p?void 0:(0,E.jsxs)(E.Fragment,{children:[v.map(e=>(0,E.jsx)(j,{remark:e,isAnswer:!0},e.id)),p&&(0,E.jsx)(`li`,{style:{gridColumn:`1 / -1`},children:(0,E.jsx)(A,{label:u.replyTo(e.by),tone:`secondary`,action:u.reply,autoFocus:!0,onCancel:()=>m(!1),onSend:e=>{m(!1),l?.(e)}})})]}),children:e.text})}function M({count:e,children:t}){let n=c(O);return(0,E.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--space-4) var(--space-8)`},children:[(0,E.jsxs)(`h2`,{style:{display:`flex`,alignItems:`baseline`,gap:`var(--space-4)`,margin:0,color:`var(--color-text-strong)`,fontSize:`var(--text-title)`,lineHeight:`var(--leading-title)`},children:[n.comments,(0,E.jsx)(`span`,{style:{color:`var(--color-text-3)`,fontSize:`var(--text-body)`,fontWeight:500},children:e})]}),t]})}function N(){let e=c(O),[t,n]=(0,T.useState)(`newest`),r=(0,T.useRef)(1),[i,a]=(0,T.useState)([{id:`stars`,by:e.by3,face:`matcha`,at:new Date(2026,11,15,21,48).getTime(),text:e.text3,likes:41},{id:`noise`,by:e.by2,face:`mandarin`,at:new Date(2026,11,14,12,6).getTime(),text:e.text2,likes:9,answers:[{id:`drivers`,by:e.nora,face:`sakura`,at:new Date(2026,11,14,13,30).getTime(),text:e.answer3,likes:6,role:`author`}]},{id:`voices`,by:e.by1,face:`sesame`,at:new Date(2026,11,13,8,15).getTime(),text:e.text1,likes:67,answers:[{id:`quote`,by:e.nora,face:`sakura`,at:new Date(2026,11,13,9,2).getTime(),text:e.answer1,likes:12,role:`author`},{id:`gladly`,by:e.by1,face:`sesame`,at:new Date(2026,11,13,9,40).getTime(),text:e.answer2,likes:8}]}]),o=t=>({id:`mine-${r.current++}`,by:e.me,face:`strawberry`,at:Date.now(),text:t,likes:0,role:`me`}),s=i.reduce((e,{answers:t=[]})=>e+1+t.length,0),u=i.toSorted((e,n)=>t===`liked`?n.likes-e.likes:n.at-e.at);return(0,E.jsxs)(`section`,{style:{...k,width:600},children:[(0,E.jsx)(M,{count:s,children:(0,E.jsx)(y,{label:e.sort,size:`compact`,widths:`own`,options:[{value:`newest`,label:e.newest},{value:`liked`,label:e.liked}],value:t,onValueChange:n})}),(0,E.jsx)(A,{label:e.write,placeholder:e.writeHint,tone:`primary`,action:e.post,onSend:e=>a(t=>[o(e),...t])}),(0,E.jsx)(l,{value:t,children:(0,E.jsx)(C,{line:!1,children:u.map(e=>(0,E.jsx)(j,{remark:e,onAnswer:t=>a(n=>n.map(n=>n.id===e.id?{...n,answers:[...n.answers??[],o(t)]}:n))},e.id))})})]})}function P(){let e=c(O),[t,n]=(0,T.useState)(`failed`),[i,a]=(0,T.useState)(!1),[o,u]=(0,T.useState)(!1),d=async()=>{a(!0),await new Promise(e=>{window.setTimeout(e,1200)}),a(!1),u(!0)};return(0,E.jsxs)(`div`,{style:{...k,width:600},children:[(0,E.jsx)(y,{label:e.state,style:{alignSelf:`center`},options:[{value:`empty`,label:e.stateEmpty},{value:`failed`,label:e.stateFailed},{value:`closed`,label:e.stateClosed}],value:t,onValueChange:e=>{n(e),u(!1)}}),(0,E.jsx)(l,{value:t,children:t===`empty`?(0,E.jsxs)(`section`,{style:k,children:[(0,E.jsx)(M,{count:0}),(0,E.jsx)(A,{label:e.write,placeholder:e.writeHint,tone:`primary`,action:e.post,onSend:()=>n(`closed`)}),(0,E.jsx)(b,{icon:r,title:e.emptyTitle,description:e.emptyText})]}):(0,E.jsxs)(`section`,{style:k,children:[(0,E.jsx)(M,{count:t===`failed`?2:1}),(0,E.jsxs)(C,{line:!1,children:[t===`failed`&&(0,E.jsx)(S,{by:e.me,face:`strawberry`,at:new Date(2026,11,16,7,52).getTime(),trailing:!o&&(0,E.jsx)(g,{tone:`danger`,children:e.failedBadge}),actions:!o&&(0,E.jsx)(m,{tone:`primary`,size:`compact`,feedback:i?`working`:`idle`,workingLabel:e.posting,leading:(0,E.jsx)(s,{icon:h}),onClick:()=>void d(),children:e.tryAgain}),children:e.answer2}),(0,E.jsx)(S,{by:e.by3,face:`matcha`,at:new Date(2026,11,15,21,48).getTime(),children:e.text3})]}),t===`closed`&&(0,E.jsx)(x,{line:!0,children:e.closed})]})})]})}function F(){let e=c(O);return(0,E.jsxs)(v,{children:[(0,E.jsx)(p,{id:`talk`,code:{ja:`import { Heart, Reply, Trash2 } from "lucide-react";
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
              キャンセル
            </Button>
          )}
          <FeedbackButton
            tone={tone}
            size="small"
            disabled={isEmpty}
            feedback={isSending ? "working" : "idle"}
            workingLabel="投稿中"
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
                元に戻す
              </Button>
            }
          >
            コメントを削除しました
          </Marker>
        }
      />
    );
  return (
    <TimelineItem
      by={remark.by}
      face={remark.face}
      at={remark.at}
      trailing={remark.role === "author" && <Badge leading={null}>筆者</Badge>}
      actions={
        <>
          <Toggle
            label="いいね"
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
              返信
            </Button>
          )}
          {remark.role === "me" && (
            <Button
              tone="ghost"
              size="compact"
              leading={<Icon icon={Trash2} />}
              onClick={() => setIsDeleted(true)}
            >
              削除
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
                  label={\`\${remark.by}さんに返信\`}
                  tone="secondary"
                  action="返信"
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
        コメント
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
      by: "森本悠太",
      face: "matcha",
      at: new Date(2026, 11, 15, 21, 48).getTime(),
      text: "星を400個数えたところでバスが出る。私の子ども時代がそのまま一文になっています。",
      likes: 41,
    },
    {
      id: "noise",
      by: "瀬川理恵",
      face: "mandarin",
      at: new Date(2026, 11, 14, 12, 6).getTime(),
      text: "騒音も測ったのでしょうか？道が暗いと車の速度が落ちると読んだことがあります。",
      likes: 9,
      answers: [
        {
          id: "drivers",
          by: "佐伯のぞみ",
          face: "sakura",
          at: new Date(2026, 11, 14, 13, 30).getTime(),
          text: "計測はしていませんが、バスの運転手も同じことを言っています。",
          likes: 6,
          role: "author",
        },
      ],
    },
    {
      id: "voices",
      by: "岡田修平",
      face: "sesame",
      at: new Date(2026, 11, 13, 8, 15).getTime(),
      text: "うちの町も2年前に変えました。誰も教えてくれなかったことですが、声で挨拶を交わすようになります。",
      likes: 67,
      answers: [
        {
          id: "quote",
          by: "佐伯のぞみ",
          face: "sakura",
          at: new Date(2026, 11, 13, 9, 2).getTime(),
          text: "執筆中に知りたかったです。続報で引用してもいいですか？",
          likes: 12,
          role: "author",
        },
        {
          id: "gladly",
          by: "岡田修平",
          face: "sesame",
          at: new Date(2026, 11, 13, 9, 40).getTime(),
          text: "喜んで。11月にぜひ来てください、一番いい季節です。",
          likes: 8,
        },
      ],
    },
  ]);
  const mine = (text: string): Remark => ({
    id: \`mine-\${nextId.current++}\`,
    by: "吉川菜月",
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
          label="並び順"
          size="compact"
          widths="own"
          options={[
            { value: "newest", label: "新着順" },
            { value: "liked", label: "いいね順" },
          ]}
          value={order}
          onValueChange={setOrder}
        />
      </Head>
      <WriteField
        label="コメントを書く"
        placeholder="あなたの街ではどうですか？"
        tone="primary"
        action="投稿する"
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
}`,zh:`import { Heart, Reply, Trash2 } from "lucide-react";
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
            workingLabel="发布中"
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
                撤销
              </Button>
            }
          >
            评论已删除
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
            label="赞"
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
              回复
            </Button>
          )}
          {remark.role === "me" && (
            <Button
              tone="ghost"
              size="compact"
              leading={<Icon icon={Trash2} />}
              onClick={() => setIsDeleted(true)}
            >
              删除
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
                  label={\`回复\${remark.by}\`}
                  tone="secondary"
                  action="回复"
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
        评论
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
      by: "陆子昂",
      face: "matcha",
      at: new Date(2026, 11, 15, 21, 48).getTime(),
      text: "数到四百颗星星，班车就要开了。这一句话写尽了我的整个童年。",
      likes: 41,
    },
    {
      id: "noise",
      by: "唐晓雯",
      face: "mandarin",
      at: new Date(2026, 11, 14, 12, 6).getTime(),
      text: "镇上测过噪音吗？我读到过，街道暗一点，开车的人也会慢下来。",
      likes: 9,
      answers: [
        {
          id: "drivers",
          by: "林知夏",
          face: "sakura",
          at: new Date(2026, 11, 14, 13, 30).getTime(),
          text: "没专门测过，不过公交车司机也是这么说的。",
          likes: 6,
          role: "author",
        },
      ],
    },
    {
      id: "voices",
      by: "吴海涛",
      face: "sesame",
      at: new Date(2026, 11, 13, 8, 15).getTime(),
      text: "我们村两年前也改了。有件事没人提前告诉过我：大家开始听声音打招呼了。",
      likes: 67,
      answers: [
        {
          id: "quote",
          by: "林知夏",
          face: "sakura",
          at: new Date(2026, 11, 13, 9, 2).getTime(),
          text: "写稿时要是知道这个细节就好了。后续报道里可以引用您的话吗？",
          likes: 12,
          role: "author",
        },
        {
          id: "gladly",
          by: "吴海涛",
          face: "sesame",
          at: new Date(2026, 11, 13, 9, 40).getTime(),
          text: "当然可以。十一月过来看看吧，那时候最舒服。",
          likes: 8,
        },
      ],
    },
  ]);
  const mine = (text: string): Remark => ({
    id: \`mine-\${nextId.current++}\`,
    by: "宋佳宁",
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
            { value: "liked", label: "最多赞" },
          ]}
          value={order}
          onValueChange={setOrder}
        />
      </Head>
      <WriteField
        label="写评论"
        placeholder="您住的地方是什么样的？"
        tone="primary"
        action="发布"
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
}`,en:`import { Heart, Reply, Trash2 } from "lucide-react";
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
                  label={\`Reply to \${remark.by}\`}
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
    id: \`mine-\${nextId.current++}\`,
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
}`,key:`comments.code.talk`},needs:{parts:[`avatar`,`badge`,`button`,`content-transition`,`feedback`,`icon`,`marker`,`segmented-control`,`textarea`,`timeline`,`toggle`],packages:[`lucide-extended-react`]},title:e.exampleTalk,of:N}),(0,E.jsx)(p,{id:`special-cases`,code:{ja:`import { MessagesSquare, RotateCw } from "lucide-react";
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
              キャンセル
            </Button>
          )}
          <FeedbackButton
            tone={tone}
            size="small"
            disabled={isEmpty}
            feedback={isSending ? "working" : "idle"}
            workingLabel="投稿中"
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
        コメント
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
        label="状態"
        style={{ alignSelf: "center" }}
        options={[
          { value: "empty", label: "空" },
          { value: "failed", label: "送信失敗" },
          { value: "closed", label: "受付終了" },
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
              label="コメントを書く"
              placeholder="あなたの街ではどうですか？"
              tone="primary"
              action="投稿する"
              onSend={() => setState("closed")}
            />
            <EmptyState
              icon={MessagesSquare}
              title="まだコメントはありません"
              description="記事を読んだ感想を筆者に伝えてみませんか。"
            />
          </section>
        ) : (
          <section style={column}>
            <Head count={state === "failed" ? 2 : 1} />
            <Timeline line={false}>
              {state === "failed" && (
                <TimelineItem
                  by="吉川菜月"
                  face="strawberry"
                  at={new Date(2026, 11, 16, 7, 52).getTime()}
                  trailing={!isPosted && <Badge tone="danger">未送信</Badge>}
                  actions={
                    !isPosted && (
                      <FeedbackButton
                        tone="primary"
                        size="compact"
                        feedback={isRetrying ? "working" : "idle"}
                        workingLabel="投稿中"
                        leading={<Icon icon={RotateCw} />}
                        onClick={() => void retry()}
                      >
                        再試行
                      </FeedbackButton>
                    )
                  }
                >
                  喜んで。11月にぜひ来てください、一番いい季節です。
                </TimelineItem>
              )}
              <TimelineItem
                by="森本悠太"
                face="matcha"
                at={new Date(2026, 11, 15, 21, 48).getTime()}
              >
                星を400個数えたところでバスが出る。私の子ども時代がそのまま一文になっています。
              </TimelineItem>
            </Timeline>
            {state === "closed" && (
              <Marker line>コメント受付は12月27日に終了</Marker>
            )}
          </section>
        )}
      </ContentTransition>
    </div>
  );
}`,zh:`import { MessagesSquare, RotateCw } from "lucide-react";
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
            workingLabel="发布中"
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
        评论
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
        label="状态"
        style={{ alignSelf: "center" }}
        options={[
          { value: "empty", label: "空状态" },
          { value: "failed", label: "未发布" },
          { value: "closed", label: "已关闭" },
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
              label="写评论"
              placeholder="您住的地方是什么样的？"
              tone="primary"
              action="发布"
              onSend={() => setState("closed")}
            />
            <EmptyState
              icon={MessagesSquare}
              title="还没有评论"
              description="和作者聊聊您对这篇文章的看法。"
            />
          </section>
        ) : (
          <section style={column}>
            <Head count={state === "failed" ? 2 : 1} />
            <Timeline line={false}>
              {state === "failed" && (
                <TimelineItem
                  by="宋佳宁"
                  face="strawberry"
                  at={new Date(2026, 11, 16, 7, 52).getTime()}
                  trailing={!isPosted && <Badge tone="danger">未发布</Badge>}
                  actions={
                    !isPosted && (
                      <FeedbackButton
                        tone="primary"
                        size="compact"
                        feedback={isRetrying ? "working" : "idle"}
                        workingLabel="发布中"
                        leading={<Icon icon={RotateCw} />}
                        onClick={() => void retry()}
                      >
                        重试
                      </FeedbackButton>
                    )
                  }
                >
                  当然可以。十一月过来看看吧，那时候最舒服。
                </TimelineItem>
              )}
              <TimelineItem
                by="陆子昂"
                face="matcha"
                at={new Date(2026, 11, 15, 21, 48).getTime()}
              >
                数到四百颗星星，班车就要开了。这一句话写尽了我的整个童年。
              </TimelineItem>
            </Timeline>
            {state === "closed" && <Marker line>评论已于12月27日关闭</Marker>}
          </section>
        )}
      </ContentTransition>
    </div>
  );
}`,en:`import { MessagesSquare, RotateCw } from "lucide-react";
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
        label="State"
        style={{ alignSelf: "center" }}
        options={[
          { value: "empty", label: "Empty" },
          { value: "failed", label: "Not posted" },
          { value: "closed", label: "Closed" },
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
              label="Write a comment"
              placeholder="What is it like where you live?"
              tone="primary"
              action="Post"
              onSend={() => setState("closed")}
            />
            <EmptyState
              icon={MessagesSquare}
              title="No comments yet"
              description="Tell the authors what you think of the story."
            />
          </section>
        ) : (
          <section style={column}>
            <Head count={state === "failed" ? 2 : 1} />
            <Timeline line={false}>
              {state === "failed" && (
                <TimelineItem
                  by="Dana Whitfield"
                  face="strawberry"
                  at={new Date(2026, 11, 16, 7, 52).getTime()}
                  trailing={
                    !isPosted && <Badge tone="danger">Not posted</Badge>
                  }
                  actions={
                    !isPosted && (
                      <FeedbackButton
                        tone="primary"
                        size="compact"
                        feedback={isRetrying ? "working" : "idle"}
                        workingLabel="Posting"
                        leading={<Icon icon={RotateCw} />}
                        onClick={() => void retry()}
                      >
                        Try again
                      </FeedbackButton>
                    )
                  }
                >
                  Gladly. Come by in November, when it is at its best.
                </TimelineItem>
              )}
              <TimelineItem
                by="Leo Castellan"
                face="matcha"
                at={new Date(2026, 11, 15, 21, 48).getTime()}
              >
                Four hundred stars and then the bus leaves. That is my whole
                childhood in one sentence.
              </TimelineItem>
            </Timeline>
            {state === "closed" && (
              <Marker line>Comments closed on December 27</Marker>
            )}
          </section>
        )}
      </ContentTransition>
    </div>
  );
}`,key:`comments.code.special-cases`},needs:{parts:[`badge`,`button`,`content-transition`,`empty-state`,`feedback`,`icon`,`marker`,`segmented-control`,`textarea`,`timeline`],packages:[]},title:e.exampleStates,of:P})]})}export{F as default,D as meta,O as texts};