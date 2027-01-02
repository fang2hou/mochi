import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Cd as t,Gd as n,Gt as r,Hl as i,Tn as a,Un as o,Xi as s,Zi as c,b as l,ci as u,di as d,dn as f,du as p,gi as m,li as h,md as g,nu as _,oi as v,pn as y,qd as b,si as x,tu as S,ui as C,x as w,xi as T}from"./index-GCj3aPmc.js";import{t as E}from"./calendar-days-CYB-IDfW.js";import{t as D}from"./file-chart-column-D7I_FVeF.js";import{t as O}from"./folder-open-DQFggp72.js";import{t as k}from"./notebook-pen-Bdvd3bGM.js";import{t as A}from"./plus-Zf8LtvQe.js";import{n as j,t as M}from"./chat-thread-CuboYsjp.js";import{n as N}from"./marker-JKUJuyp0.js";import{i as P,n as F,t as I}from"./page-header-CicQxbkg.js";var L={name:`blocks`,size:24,node:[[`path`,{d:`M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2`,key:`1ah6g2`}],[`rect`,{x:`14`,y:`2`,width:`8`,height:`8`,rx:`1`,key:`88lufb`}]]};L.node;var R=n(L),z=e(b(),1),B=p(),V={title:{ja:`チャット内の接続`,zh:`对话中连接`,en:`Connections in chat`},group:`screens`,topic:`connecting`},H=c({ja:{exampleWorking:`作業の途中で接続する`,exampleChoice:`この会話だけで使う機能`,chatTitle:`佐藤さんとの打ち合わせ`,again:`最初から`,write:`メッセージを入力`,question:`今週、佐藤さんと1時間話せる時間を探して、会議室を予約して。`,needs:`お二人の空き時間を確認するため、カレンダーへの接続が必要です。`,reads:`閲覧できる内容`,readsValue:`予定、参加者、会議室`,changes:`変更できる内容`,changesValue:`確認のうえで予定を作成`,duration:`有効期間`,durationValue:`接続を解除するまで`,connect:`接続`,notNow:`今はしない`,agreed:`同意しました`,declined:`未接続`,without:`承知しました。ご都合のよい候補日時を2〜3つ教えていただければ、佐藤さんへの連絡文を作成します。`,waiting:`ログインを待っています`,cancel:`キャンセル`,cancelled:`ログインがキャンセルされました`,tryAgain:`再試行`,connectedAs:e=>`${e}でカレンダーに接続しました`,stepDays:`二人の予定を照合`,stepRoom:`空いている会議室を検索`,answer:`木曜日の14:00〜15:00ならお二人とも空いており、けやき会議室も使えます。招待を送りますか？`,choose:`サービスとスキル`,chooseCount:e=>`サービスとスキル、${e}件が有効`,services:`サービス`,skills:`スキル`,calendar:`カレンダー`,mail:`メール`,drive:`クラウドドライブ`,report:`週次レポート`,minutes:`議事録作成`,connectMore:`サービスを接続`},zh:{exampleWorking:`在任务进行中连接`,exampleChoice:`仅限当前对话`,chatTitle:`与陈明的会议`,again:`重新开始`,write:`输入消息`,question:`帮我找本周和陈明都有空的一小时，并预订一间会议室。`,needs:`为了查看你们双方的空闲时间，我需要连接你的日历。`,reads:`可查看`,readsValue:`日程、参与者和会议室`,changes:`可更改`,changesValue:`征得你同意后创建日程`,duration:`有效期`,durationValue:`直到你断开连接`,connect:`连接`,notNow:`暂不连接`,agreed:`已同意`,declined:`未连接`,without:`没关系。请告诉我两三个你方便的时间段，我来给陈明发消息。`,waiting:`正在等待你完成登录`,cancel:`取消`,cancelled:`登录已取消`,tryAgain:`重试`,connectedAs:e=>`已使用 ${e} 连接日历`,stepDays:`比对双方日程`,stepRoom:`查找空闲会议室`,answer:`周四14:00至15:00你们都有空，梧桐会议室也空着。要我发送邀请吗？`,choose:`服务与技能`,chooseCount:e=>`服务与技能，已启用${e}项`,services:`服务`,skills:`技能`,calendar:`日历`,mail:`邮件`,drive:`云盘`,report:`周报`,minutes:`会议纪要`,connectMore:`连接新服务`},en:{exampleWorking:`Connecting mid-task`,exampleChoice:`For a single conversation`,chatTitle:`Meeting with Owen`,again:`Start over`,write:`Write a message`,question:`Find an hour with Owen this week and book a room.`,needs:`To check when you’re both free, I need access to your calendar.`,reads:`Can see`,readsValue:`Events, guests, and rooms`,changes:`Can change`,changesValue:`Create events after asking you`,duration:`Applies`,durationValue:`Until you disconnect it`,connect:`Connect`,notNow:`Not now`,agreed:`Approved`,declined:`Not connected`,without:`Sure. Tell me two or three times that work for you, and I’ll write to Owen.`,waiting:`Waiting for you to sign in`,cancel:`Cancel`,cancelled:`Sign-in canceled`,tryAgain:`Try again`,connectedAs:e=>`Calendar connected as ${e}`,stepDays:`Compare both calendars`,stepRoom:`Find an open room`,answer:`Thursday from 2:00 to 3:00 PM works for both of you, and the Oak room is open. Want me to send the invite?`,choose:`Services and skills`,chooseCount:e=>`Services and skills, ${e} active`,services:`Services`,skills:`Skills`,calendar:`Calendar`,mail:`Mail`,drive:`Cloud drive`,report:`Weekly report`,minutes:`Meeting minutes`,connectMore:`Connect a service`}},`connections-in-chat.texts`),U={signingIn:[`connected`,2600],connected:[`looking`,900],looking:[`answered`,2e3]},W={display:`flex`,flexDirection:`column`,width:`100%`,height:`100dvh`};function G(){let e=s(H),[t,n]=(0,z.useState)(`asks`),[c,l]=(0,z.useState)(),[u,d]=(0,z.useState)(0);(0,z.useEffect)(()=>{let e=U[t];if(e===void 0)return;let[r,i]=e,a=window.setTimeout(()=>n(r),i);return()=>window.clearTimeout(a)},[t]);let p=[`connected`,`looking`,`answered`].includes(t),m=t===`looking`?`running`:t===`answered`?`done`:`waiting`;return(0,B.jsxs)(`div`,{style:W,children:[(0,B.jsxs)(I,{children:[(0,B.jsx)(P,{title:e.chatTitle}),(0,B.jsx)(F,{children:(0,B.jsx)(_,{label:e.again,tooltipAlign:`end`,onClick:()=>{n(`asks`),l(void 0),d(u+1)},children:(0,B.jsx)(i,{icon:g,size:20})})})]}),(0,B.jsxs)(M,{streaming:t===`looking`,footer:(0,B.jsx)(a,{onSend:()=>void 0,placeholder:e.write}),children:[(0,B.jsx)(j,{message:`question`,startsTurn:!0,children:(0,B.jsx)(f,{from:`user`,children:(0,B.jsx)(y,{children:e.question})})}),(0,B.jsx)(j,{message:`request`,children:(0,B.jsx)(o,{request:e.needs,facts:[[e.reads,e.readsValue],[e.changes,e.changesValue],[e.duration,e.durationValue]],hideReply:!0,allowLabel:e.connect,refuseLabel:e.notNow,allowedText:e.agreed,refusedText:e.declined,decision:c,onDecide:e=>{l(e),n(e===`refused`?`refused`:`signingIn`)}})}),t===`refused`&&(0,B.jsx)(j,{message:`without`,children:(0,B.jsx)(f,{from:`agent`,children:(0,B.jsx)(y,{children:e.without})})}),c===`allowed`&&(0,B.jsx)(j,{message:`sign-in`,children:p?(0,B.jsx)(N,{tone:`success`,children:e.connectedAs(`maya@example.com`)}):t===`cancelled`?(0,B.jsx)(N,{tone:`neutral`,action:(0,B.jsx)(S,{tone:`secondary`,size:`compact`,onClick:()=>n(`signingIn`),children:e.tryAgain}),children:e.cancelled}):(0,B.jsx)(N,{working:!0,icon:E,action:(0,B.jsx)(S,{tone:`quiet`,size:`compact`,onClick:()=>n(`cancelled`),children:e.cancel}),children:e.waiting})}),(t===`looking`||t===`answered`)&&(0,B.jsx)(j,{message:`work`,children:(0,B.jsx)(r,{steps:[{id:`days`,state:m,text:e.stepDays},{id:`room`,state:t===`answered`?`done`:`waiting`,text:e.stepRoom}]})}),t===`answered`&&(0,B.jsx)(j,{message:`answer`,children:(0,B.jsx)(f,{from:`agent`,children:(0,B.jsx)(y,{children:e.answer})})})]},u)]})}function K(){let e=s(H),[n,r]=(0,z.useState)(!0),[o,c]=(0,z.useState)(!1),[l,f]=(0,z.useState)(!0),[p,g]=(0,z.useState)(!0),[_,y]=(0,z.useState)(!1),b=[n,o,l,p,_].filter(Boolean).length;return(0,B.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,justifyContent:`flex-end`,width:640,height:440},children:(0,B.jsx)(a,{onSend:()=>void 0,placeholder:e.write,tools:(0,B.jsxs)(v,{children:[(0,B.jsx)(T,{render:(0,B.jsx)(S,{tone:`quiet`,size:`small`,leading:(0,B.jsx)(i,{icon:R}),"aria-label":e.chooseCount(String(b))}),children:(0,B.jsx)(`span`,{className:`ui-tabular`,children:b})}),(0,B.jsxs)(u,{align:`start`,side:`top`,label:e.choose,children:[(0,B.jsxs)(h,{children:[(0,B.jsx)(C,{children:e.services}),(0,B.jsxs)(x,{checked:n,onCheckedChange:r,children:[(0,B.jsx)(i,{icon:E}),e.calendar]}),(0,B.jsxs)(x,{checked:o,onCheckedChange:c,children:[(0,B.jsx)(i,{icon:t}),e.mail]}),(0,B.jsxs)(x,{checked:l,onCheckedChange:f,children:[(0,B.jsx)(i,{icon:O}),e.drive]})]}),(0,B.jsx)(m,{}),(0,B.jsxs)(h,{children:[(0,B.jsx)(C,{children:e.skills}),(0,B.jsxs)(x,{checked:p,onCheckedChange:g,children:[(0,B.jsx)(i,{icon:D}),e.report]}),(0,B.jsxs)(x,{checked:_,onCheckedChange:y,children:[(0,B.jsx)(i,{icon:k}),e.minutes]})]}),(0,B.jsx)(m,{}),(0,B.jsxs)(d,{children:[(0,B.jsx)(i,{icon:A}),e.connectMore]})]})]})})})}function q(){let e=s(H);return(0,B.jsxs)(w,{children:[(0,B.jsx)(l,{id:`connect-while-working`,code:{ja:`import { CalendarDays, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { AgentStepList, type AgentStepState } from "./ui/agent-steps";
import { Approval, type Decision } from "./ui/approval";
import { Button, IconButton } from "./ui/button";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Message, MessageContent } from "./ui/message";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";

type Stage =
  | "asks"
  | "refused"
  | "signingIn"
  | "cancelled"
  | "connected"
  | "looking"
  | "answered";

const next: Readonly<Partial<Record<Stage, readonly [Stage, number]>>> = {
  signingIn: ["connected", 2600],
  connected: ["looking", 900],
  looking: ["answered", 2000],
};

const chatFrame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "100dvh",
} as const;

export function ConnectWhileWorking() {
  const [stage, setStage] = useState<Stage>("asks");
  const [decision, setDecision] = useState<Decision>();
  const [round, setRound] = useState(0);
  useEffect(() => {
    const following = next[stage];
    if (following === undefined) return undefined;
    const [then, after] = following;
    const timer = window.setTimeout(() => setStage(then), after);
    return () => window.clearTimeout(timer);
  }, [stage]);
  const isConnected = ["connected", "looking", "answered"].includes(stage);
  const looks: AgentStepState =
    stage === "looking" ? "running" : stage === "answered" ? "done" : "waiting";
  return (
    <div style={chatFrame}>
      <PageHeader>
        <PageTitle title="佐藤さんとの打ち合わせ" />
        <PageHeaderActions>
          <IconButton
            label="最初から"
            tooltipAlign="end"
            onClick={() => {
              setStage("asks");
              setDecision(undefined);
              setRound(round + 1);
            }}
          >
            <Icon icon={RotateCw} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
      <ChatThread
        key={round}
        streaming={stage === "looking"}
        footer={
          <Composer onSend={() => undefined} placeholder="メッセージを入力" />
        }
      >
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>
              今週、佐藤さんと1時間話せる時間を探して、会議室を予約して。
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="request">
          <Approval
            request="お二人の空き時間を確認するため、カレンダーへの接続が必要です。"
            facts={[
              ["閲覧できる内容", "予定、参加者、会議室"],
              ["変更できる内容", "確認のうえで予定を作成"],
              ["有効期間", "接続を解除するまで"],
            ]}
            hideReply
            allowLabel="接続"
            refuseLabel="今はしない"
            allowedText="同意しました"
            refusedText="未接続"
            decision={decision}
            onDecide={(answer) => {
              setDecision(answer);
              setStage(answer === "refused" ? "refused" : "signingIn");
            }}
          />
        </ChatThreadItem>
        {stage === "refused" && (
          <ChatThreadItem message="without">
            <Message from="agent">
              <MessageContent>
                承知しました。ご都合のよい候補日時を2〜3つ教えていただければ、佐藤さんへの連絡文を作成します。
              </MessageContent>
            </Message>
          </ChatThreadItem>
        )}
        {decision === "allowed" && (
          <ChatThreadItem message="sign-in">
            {isConnected ? (
              <Marker tone="success">
                maya@example.comでカレンダーに接続しました
              </Marker>
            ) : stage === "cancelled" ? (
              <Marker
                tone="neutral"
                action={
                  <Button
                    tone="secondary"
                    size="compact"
                    onClick={() => setStage("signingIn")}
                  >
                    再試行
                  </Button>
                }
              >
                ログインがキャンセルされました
              </Marker>
            ) : (
              <Marker
                working
                icon={CalendarDays}
                action={
                  <Button
                    tone="quiet"
                    size="compact"
                    onClick={() => setStage("cancelled")}
                  >
                    キャンセル
                  </Button>
                }
              >
                ログインを待っています
              </Marker>
            )}
          </ChatThreadItem>
        )}
        {(stage === "looking" || stage === "answered") && (
          <ChatThreadItem message="work">
            <AgentStepList
              steps={[
                { id: "days", state: looks, text: "二人の予定を照合" },
                {
                  id: "room",
                  state: stage === "answered" ? "done" : "waiting",
                  text: "空いている会議室を検索",
                },
              ]}
            />
          </ChatThreadItem>
        )}
        {stage === "answered" && (
          <ChatThreadItem message="answer">
            <Message from="agent">
              <MessageContent>
                木曜日の14:00〜15:00ならお二人とも空いており、けやき会議室も使えます。招待を送りますか？
              </MessageContent>
            </Message>
          </ChatThreadItem>
        )}
      </ChatThread>
    </div>
  );
}`,zh:`import { CalendarDays, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { AgentStepList, type AgentStepState } from "./ui/agent-steps";
import { Approval, type Decision } from "./ui/approval";
import { Button, IconButton } from "./ui/button";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Message, MessageContent } from "./ui/message";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";

type Stage =
  | "asks"
  | "refused"
  | "signingIn"
  | "cancelled"
  | "connected"
  | "looking"
  | "answered";

const next: Readonly<Partial<Record<Stage, readonly [Stage, number]>>> = {
  signingIn: ["connected", 2600],
  connected: ["looking", 900],
  looking: ["answered", 2000],
};

const chatFrame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "100dvh",
} as const;

export function ConnectWhileWorking() {
  const [stage, setStage] = useState<Stage>("asks");
  const [decision, setDecision] = useState<Decision>();
  const [round, setRound] = useState(0);
  useEffect(() => {
    const following = next[stage];
    if (following === undefined) return undefined;
    const [then, after] = following;
    const timer = window.setTimeout(() => setStage(then), after);
    return () => window.clearTimeout(timer);
  }, [stage]);
  const isConnected = ["connected", "looking", "answered"].includes(stage);
  const looks: AgentStepState =
    stage === "looking" ? "running" : stage === "answered" ? "done" : "waiting";
  return (
    <div style={chatFrame}>
      <PageHeader>
        <PageTitle title="与陈明的会议" />
        <PageHeaderActions>
          <IconButton
            label="重新开始"
            tooltipAlign="end"
            onClick={() => {
              setStage("asks");
              setDecision(undefined);
              setRound(round + 1);
            }}
          >
            <Icon icon={RotateCw} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
      <ChatThread
        key={round}
        streaming={stage === "looking"}
        footer={<Composer onSend={() => undefined} placeholder="输入消息" />}
      >
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>
              帮我找本周和陈明都有空的一小时，并预订一间会议室。
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="request">
          <Approval
            request="为了查看你们双方的空闲时间，我需要连接你的日历。"
            facts={[
              ["可查看", "日程、参与者和会议室"],
              ["可更改", "征得你同意后创建日程"],
              ["有效期", "直到你断开连接"],
            ]}
            hideReply
            allowLabel="连接"
            refuseLabel="暂不连接"
            allowedText="已同意"
            refusedText="未连接"
            decision={decision}
            onDecide={(answer) => {
              setDecision(answer);
              setStage(answer === "refused" ? "refused" : "signingIn");
            }}
          />
        </ChatThreadItem>
        {stage === "refused" && (
          <ChatThreadItem message="without">
            <Message from="agent">
              <MessageContent>
                没关系。请告诉我两三个你方便的时间段，我来给陈明发消息。
              </MessageContent>
            </Message>
          </ChatThreadItem>
        )}
        {decision === "allowed" && (
          <ChatThreadItem message="sign-in">
            {isConnected ? (
              <Marker tone="success">已使用 maya@example.com 连接日历</Marker>
            ) : stage === "cancelled" ? (
              <Marker
                tone="neutral"
                action={
                  <Button
                    tone="secondary"
                    size="compact"
                    onClick={() => setStage("signingIn")}
                  >
                    重试
                  </Button>
                }
              >
                登录已取消
              </Marker>
            ) : (
              <Marker
                working
                icon={CalendarDays}
                action={
                  <Button
                    tone="quiet"
                    size="compact"
                    onClick={() => setStage("cancelled")}
                  >
                    取消
                  </Button>
                }
              >
                正在等待你完成登录
              </Marker>
            )}
          </ChatThreadItem>
        )}
        {(stage === "looking" || stage === "answered") && (
          <ChatThreadItem message="work">
            <AgentStepList
              steps={[
                { id: "days", state: looks, text: "比对双方日程" },
                {
                  id: "room",
                  state: stage === "answered" ? "done" : "waiting",
                  text: "查找空闲会议室",
                },
              ]}
            />
          </ChatThreadItem>
        )}
        {stage === "answered" && (
          <ChatThreadItem message="answer">
            <Message from="agent">
              <MessageContent>
                周四14:00至15:00你们都有空，梧桐会议室也空着。要我发送邀请吗？
              </MessageContent>
            </Message>
          </ChatThreadItem>
        )}
      </ChatThread>
    </div>
  );
}`,en:`import { CalendarDays, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { AgentStepList, type AgentStepState } from "./ui/agent-steps";
import { Approval, type Decision } from "./ui/approval";
import { Button, IconButton } from "./ui/button";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Message, MessageContent } from "./ui/message";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";

type Stage =
  | "asks"
  | "refused"
  | "signingIn"
  | "cancelled"
  | "connected"
  | "looking"
  | "answered";

const next: Readonly<Partial<Record<Stage, readonly [Stage, number]>>> = {
  signingIn: ["connected", 2600],
  connected: ["looking", 900],
  looking: ["answered", 2000],
};

const chatFrame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "100dvh",
} as const;

export function ConnectWhileWorking() {
  const [stage, setStage] = useState<Stage>("asks");
  const [decision, setDecision] = useState<Decision>();
  const [round, setRound] = useState(0);
  useEffect(() => {
    const following = next[stage];
    if (following === undefined) return undefined;
    const [then, after] = following;
    const timer = window.setTimeout(() => setStage(then), after);
    return () => window.clearTimeout(timer);
  }, [stage]);
  const isConnected = ["connected", "looking", "answered"].includes(stage);
  const looks: AgentStepState =
    stage === "looking" ? "running" : stage === "answered" ? "done" : "waiting";
  return (
    <div style={chatFrame}>
      <PageHeader>
        <PageTitle title="Meeting with Owen" />
        <PageHeaderActions>
          <IconButton
            label="Start over"
            tooltipAlign="end"
            onClick={() => {
              setStage("asks");
              setDecision(undefined);
              setRound(round + 1);
            }}
          >
            <Icon icon={RotateCw} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
      <ChatThread
        key={round}
        streaming={stage === "looking"}
        footer={
          <Composer onSend={() => undefined} placeholder="Write a message" />
        }
      >
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>
              Find an hour with Owen this week and book a room.
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="request">
          <Approval
            request="To check when you’re both free, I need access to your calendar."
            facts={[
              ["Can see", "Events, guests, and rooms"],
              ["Can change", "Create events after asking you"],
              ["Applies", "Until you disconnect it"],
            ]}
            hideReply
            allowLabel="Connect"
            refuseLabel="Not now"
            allowedText="Approved"
            refusedText="Not connected"
            decision={decision}
            onDecide={(answer) => {
              setDecision(answer);
              setStage(answer === "refused" ? "refused" : "signingIn");
            }}
          />
        </ChatThreadItem>
        {stage === "refused" && (
          <ChatThreadItem message="without">
            <Message from="agent">
              <MessageContent>
                Sure. Tell me two or three times that work for you, and I’ll
                write to Owen.
              </MessageContent>
            </Message>
          </ChatThreadItem>
        )}
        {decision === "allowed" && (
          <ChatThreadItem message="sign-in">
            {isConnected ? (
              <Marker tone="success">
                Calendar connected as maya@example.com
              </Marker>
            ) : stage === "cancelled" ? (
              <Marker
                tone="neutral"
                action={
                  <Button
                    tone="secondary"
                    size="compact"
                    onClick={() => setStage("signingIn")}
                  >
                    Try again
                  </Button>
                }
              >
                Sign-in canceled
              </Marker>
            ) : (
              <Marker
                working
                icon={CalendarDays}
                action={
                  <Button
                    tone="quiet"
                    size="compact"
                    onClick={() => setStage("cancelled")}
                  >
                    Cancel
                  </Button>
                }
              >
                Waiting for you to sign in
              </Marker>
            )}
          </ChatThreadItem>
        )}
        {(stage === "looking" || stage === "answered") && (
          <ChatThreadItem message="work">
            <AgentStepList
              steps={[
                { id: "days", state: looks, text: "Compare both calendars" },
                {
                  id: "room",
                  state: stage === "answered" ? "done" : "waiting",
                  text: "Find an open room",
                },
              ]}
            />
          </ChatThreadItem>
        )}
        {stage === "answered" && (
          <ChatThreadItem message="answer">
            <Message from="agent">
              <MessageContent>
                Thursday from 2:00 to 3:00 PM works for both of you, and the Oak
                room is open. Want me to send the invite?
              </MessageContent>
            </Message>
          </ChatThreadItem>
        )}
      </ChatThread>
    </div>
  );
}`,key:`connections-in-chat.code.connect-while-working`},needs:{parts:[`agent-steps`,`approval`,`button`,`chat-thread`,`composer`,`icon`,`marker`,`message`,`page-header`],packages:[]},title:e.exampleWorking,flush:!0,of:G}),(0,B.jsx)(l,{id:`for-this-conversation`,code:{ja:`import {
  Blocks,
  CalendarDays,
  FileChartColumn,
  FolderOpen,
  Mail,
  NotebookPen,
  Plus,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Composer } from "./ui/composer";
import { Icon } from "./ui/icon";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuGroupLabel,
  MenuSeparator,
  MenuTrigger,
} from "./ui/menu";

export function ForThisConversation() {
  const [calendar, setCalendar] = useState(true);
  const [mail, setMail] = useState(false);
  const [drive, setDrive] = useState(true);
  const [report, setReport] = useState(true);
  const [minutes, setMinutes] = useState(false);
  const count = [calendar, mail, drive, report, minutes].filter(Boolean).length;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        width: 640,
        height: 440,
      }}
    >
      <Composer
        onSend={() => undefined}
        placeholder="メッセージを入力"
        tools={
          <Menu>
            <MenuTrigger
              render={
                <Button
                  tone="quiet"
                  size="small"
                  leading={<Icon icon={Blocks} />}
                  aria-label={\`サービスとスキル、\${String(count)}件が有効\`}
                />
              }
            >
              <span className="ui-tabular">{count}</span>
            </MenuTrigger>
            <MenuContent align="start" side="top" label="サービスとスキル">
              <MenuGroup>
                <MenuGroupLabel>サービス</MenuGroupLabel>
                <MenuCheckboxItem
                  checked={calendar}
                  onCheckedChange={setCalendar}
                >
                  <Icon icon={CalendarDays} />
                  カレンダー
                </MenuCheckboxItem>
                <MenuCheckboxItem checked={mail} onCheckedChange={setMail}>
                  <Icon icon={Mail} />
                  メール
                </MenuCheckboxItem>
                <MenuCheckboxItem checked={drive} onCheckedChange={setDrive}>
                  <Icon icon={FolderOpen} />
                  クラウドドライブ
                </MenuCheckboxItem>
              </MenuGroup>
              <MenuSeparator />
              <MenuGroup>
                <MenuGroupLabel>スキル</MenuGroupLabel>
                <MenuCheckboxItem checked={report} onCheckedChange={setReport}>
                  <Icon icon={FileChartColumn} />
                  週次レポート
                </MenuCheckboxItem>
                <MenuCheckboxItem
                  checked={minutes}
                  onCheckedChange={setMinutes}
                >
                  <Icon icon={NotebookPen} />
                  議事録作成
                </MenuCheckboxItem>
              </MenuGroup>
              <MenuSeparator />
              <MenuItem>
                <Icon icon={Plus} />
                サービスを接続
              </MenuItem>
            </MenuContent>
          </Menu>
        }
      />
    </div>
  );
}`,zh:`import {
  Blocks,
  CalendarDays,
  FileChartColumn,
  FolderOpen,
  Mail,
  NotebookPen,
  Plus,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Composer } from "./ui/composer";
import { Icon } from "./ui/icon";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuGroupLabel,
  MenuSeparator,
  MenuTrigger,
} from "./ui/menu";

export function ForThisConversation() {
  const [calendar, setCalendar] = useState(true);
  const [mail, setMail] = useState(false);
  const [drive, setDrive] = useState(true);
  const [report, setReport] = useState(true);
  const [minutes, setMinutes] = useState(false);
  const count = [calendar, mail, drive, report, minutes].filter(Boolean).length;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        width: 640,
        height: 440,
      }}
    >
      <Composer
        onSend={() => undefined}
        placeholder="输入消息"
        tools={
          <Menu>
            <MenuTrigger
              render={
                <Button
                  tone="quiet"
                  size="small"
                  leading={<Icon icon={Blocks} />}
                  aria-label={\`服务与技能，已启用\${String(count)}项\`}
                />
              }
            >
              <span className="ui-tabular">{count}</span>
            </MenuTrigger>
            <MenuContent align="start" side="top" label="服务与技能">
              <MenuGroup>
                <MenuGroupLabel>服务</MenuGroupLabel>
                <MenuCheckboxItem
                  checked={calendar}
                  onCheckedChange={setCalendar}
                >
                  <Icon icon={CalendarDays} />
                  日历
                </MenuCheckboxItem>
                <MenuCheckboxItem checked={mail} onCheckedChange={setMail}>
                  <Icon icon={Mail} />
                  邮件
                </MenuCheckboxItem>
                <MenuCheckboxItem checked={drive} onCheckedChange={setDrive}>
                  <Icon icon={FolderOpen} />
                  云盘
                </MenuCheckboxItem>
              </MenuGroup>
              <MenuSeparator />
              <MenuGroup>
                <MenuGroupLabel>技能</MenuGroupLabel>
                <MenuCheckboxItem checked={report} onCheckedChange={setReport}>
                  <Icon icon={FileChartColumn} />
                  周报
                </MenuCheckboxItem>
                <MenuCheckboxItem
                  checked={minutes}
                  onCheckedChange={setMinutes}
                >
                  <Icon icon={NotebookPen} />
                  会议纪要
                </MenuCheckboxItem>
              </MenuGroup>
              <MenuSeparator />
              <MenuItem>
                <Icon icon={Plus} />
                连接新服务
              </MenuItem>
            </MenuContent>
          </Menu>
        }
      />
    </div>
  );
}`,en:`import {
  Blocks,
  CalendarDays,
  FileChartColumn,
  FolderOpen,
  Mail,
  NotebookPen,
  Plus,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Composer } from "./ui/composer";
import { Icon } from "./ui/icon";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuGroupLabel,
  MenuSeparator,
  MenuTrigger,
} from "./ui/menu";

export function ForThisConversation() {
  const [calendar, setCalendar] = useState(true);
  const [mail, setMail] = useState(false);
  const [drive, setDrive] = useState(true);
  const [report, setReport] = useState(true);
  const [minutes, setMinutes] = useState(false);
  const count = [calendar, mail, drive, report, minutes].filter(Boolean).length;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        width: 640,
        height: 440,
      }}
    >
      <Composer
        onSend={() => undefined}
        placeholder="Write a message"
        tools={
          <Menu>
            <MenuTrigger
              render={
                <Button
                  tone="quiet"
                  size="small"
                  leading={<Icon icon={Blocks} />}
                  aria-label={\`Services and skills, \${String(count)} active\`}
                />
              }
            >
              <span className="ui-tabular">{count}</span>
            </MenuTrigger>
            <MenuContent align="start" side="top" label="Services and skills">
              <MenuGroup>
                <MenuGroupLabel>Services</MenuGroupLabel>
                <MenuCheckboxItem
                  checked={calendar}
                  onCheckedChange={setCalendar}
                >
                  <Icon icon={CalendarDays} />
                  Calendar
                </MenuCheckboxItem>
                <MenuCheckboxItem checked={mail} onCheckedChange={setMail}>
                  <Icon icon={Mail} />
                  Mail
                </MenuCheckboxItem>
                <MenuCheckboxItem checked={drive} onCheckedChange={setDrive}>
                  <Icon icon={FolderOpen} />
                  Cloud drive
                </MenuCheckboxItem>
              </MenuGroup>
              <MenuSeparator />
              <MenuGroup>
                <MenuGroupLabel>Skills</MenuGroupLabel>
                <MenuCheckboxItem checked={report} onCheckedChange={setReport}>
                  <Icon icon={FileChartColumn} />
                  Weekly report
                </MenuCheckboxItem>
                <MenuCheckboxItem
                  checked={minutes}
                  onCheckedChange={setMinutes}
                >
                  <Icon icon={NotebookPen} />
                  Meeting minutes
                </MenuCheckboxItem>
              </MenuGroup>
              <MenuSeparator />
              <MenuItem>
                <Icon icon={Plus} />
                Connect a service
              </MenuItem>
            </MenuContent>
          </Menu>
        }
      />
    </div>
  );
}`,key:`connections-in-chat.code.for-this-conversation`},needs:{parts:[`button`,`composer`,`icon`,`menu`],packages:[]},title:e.exampleChoice,of:K})]})}export{q as default,V as meta,H as texts};