import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./luggage-BRv-C0w1.js";import{t as n}from"./list-checks-BWErWy7h.js";import{t as r}from"./reply-Blxh-6fd.js";import{Au as i,Fd as a,Ji as o,Ld as s,Ul as c,b as l,dn as u,fn as d,mn as f,qi as p,y as m}from"./index-IO3qBKBs.js";import{n as h}from"./marker-CEKhjTkw.js";import{n as g,t as _}from"./suggestion-DfRQv7vG.js";var v={name:`wallet`,size:24,node:[[`path`,{d:`M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1`,key:`18etb6`}],[`path`,{d:`M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4`,key:`xoc0q4`}]]};v.node;var y=a(v),b=e(s(),1),x=i(),S={title:{ja:`プロンプト候補`,zh:`推荐提问`,en:`Suggestion`},group:`conversation`},C=o({ja:{basic:`基本`,prompt:`長いプロンプト`,short:`経費の締め日`,promptNote:`prompt を指定すると、ラベルとは別の文を送信します。`,grid:`会話の開始時`,gridNote:`クリックするとそのまま送信されます。`,minutes:`今週決まったことをまとめてもらえますか？`,trip:`来週の出張費用を見積もってもらえますか？`,mails:`未返信のお客さまを教えてもらえますか？`,expenses:`経費の締め日はいつですか？`,sent:`送信しました`,back:`候補に戻る`,follow:`回答後の候補`,followNote:`クリックすると候補は消え、送信メッセージとして会話に追加されます。`,answer:`経費の締め日は毎月25日です。今月は金曜日にあたるので、当日の17時までに申請してください。`,late:`締め日を過ぎたらどうなりますか？`,who:`誰が承認しますか？`,remind:`前日にリマインドお願いします`,disabled:`作業中`},zh:{basic:`基本用法`,prompt:`自定义发送内容`,short:`报销截止日`,promptNote:`按钮上显示简短标题，点击后发送 prompt 里的完整指令。`,grid:`对话开始时`,gridNote:`多条提问按等宽卡片排成网格，点击直接发送。`,minutes:`整理一下本周会上定下的事`,trip:`帮我算算下周出差的费用`,mails:`哪些客户的邮件还没有回复？`,expenses:`报销的截止日是哪天？`,sent:`已发送`,back:`返回推荐`,follow:`推荐追问`,followNote:`点选后收起推荐追问，直接作为新消息发出。`,answer:`每月 25 日截止报销。这个月 25 日正好是周五，记得在当天下午五点前提交。`,late:`过了截止日怎么办？`,who:`谁来审批？`,remind:`提前一天提醒我`,disabled:`处理中`},en:{basic:`Basic`,prompt:`Custom prompt`,short:`Expense deadline`,promptNote:`Show a short label on the chip while sending the full prompt string when clicked.`,grid:`Conversation starters`,gridNote:`Arrange starter prompts in an equal-width grid at the start of a new chat.`,minutes:`Summarize this week’s meeting decisions`,trip:`Estimate the cost of next week’s trip`,mails:`Which customers are still waiting for a reply?`,expenses:`When are expense reports due?`,sent:`Sent`,back:`Back to suggestions`,follow:`Follow-up suggestions`,followNote:`Clicking a chip dismisses the list and sends it as the user’s next message.`,answer:`Expense reports are due on the 25th of each month. Since that’s a Friday this month, get yours in by 5:00 PM.`,late:`What if I miss the deadline?`,who:`Who approves them?`,remind:`Remind me the day before`,disabled:`Working state`}},`suggestion.texts`);function w(){let e=p(C),[t,n]=(0,b.useState)();return(0,x.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:640},children:[(0,x.jsxs)(g,{onSend:n,children:[(0,x.jsx)(_,{children:e.late}),(0,x.jsx)(_,{children:e.who}),(0,x.jsx)(_,{children:e.remind})]}),(0,x.jsx)(`p`,{style:{margin:0},"aria-live":`polite`,children:t})]})}function T(){let e=p(C),[t,n]=(0,b.useState)();return(0,x.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:640},children:[(0,x.jsx)(g,{onSend:n,children:(0,x.jsx)(_,{prompt:e.expenses,children:e.short})}),(0,x.jsx)(`p`,{style:{margin:0},"aria-live":`polite`,children:t})]})}function E(){let e=p(C);return(0,x.jsxs)(g,{disabled:!0,children:[(0,x.jsx)(_,{children:e.late}),(0,x.jsx)(_,{children:e.who})]})}function D(){let e=p(C),[i,a]=(0,b.useState)();return(0,x.jsx)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:640},children:i===void 0?(0,x.jsxs)(g,{layout:`grid`,onSend:a,children:[(0,x.jsx)(_,{icon:n,children:e.minutes}),(0,x.jsx)(_,{icon:t,children:e.trip}),(0,x.jsx)(_,{icon:r,children:e.mails}),(0,x.jsx)(_,{icon:y,children:e.expenses})]}):(0,x.jsxs)(u,{children:[(0,x.jsx)(d,{from:`user`,children:(0,x.jsx)(f,{children:i})}),(0,x.jsx)(h,{tone:`success`,action:(0,x.jsx)(c,{tone:`quiet`,size:`tiny`,onClick:()=>a(void 0),children:e.back}),children:e.sent})]})})}function O(){let e=p(C),[t,n]=(0,b.useState)();return(0,x.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:640},children:[(0,x.jsxs)(u,{children:[(0,x.jsx)(d,{from:`user`,children:(0,x.jsx)(f,{children:e.expenses})}),(0,x.jsx)(d,{from:`agent`,children:(0,x.jsx)(f,{children:e.answer})}),t!==void 0&&(0,x.jsx)(d,{from:`user`,children:(0,x.jsx)(f,{children:t})})]}),t===void 0&&(0,x.jsxs)(g,{onSend:n,children:[(0,x.jsx)(_,{children:e.late}),(0,x.jsx)(_,{children:e.who}),(0,x.jsx)(_,{children:e.remind})]})]})}function k(){let e=p(C);return(0,x.jsxs)(l,{children:[(0,x.jsx)(m,{id:`basic`,code:{ja:`import { useState } from "react";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function Basic() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion>締め日を過ぎたらどうなりますか？</Suggestion>
        <Suggestion>誰が承認しますか？</Suggestion>
        <Suggestion>前日にリマインドお願いします</Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function Basic() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion>过了截止日怎么办？</Suggestion>
        <Suggestion>谁来审批？</Suggestion>
        <Suggestion>提前一天提醒我</Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}`,en:`import { useState } from "react";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function Basic() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion>What if I miss the deadline?</Suggestion>
        <Suggestion>Who approves them?</Suggestion>
        <Suggestion>Remind me the day before</Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}`,key:`suggestion.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:w}),(0,x.jsx)(m,{id:`longer-prompt`,code:{ja:`import { useState } from "react";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function LongerPrompt() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion prompt="経費の締め日はいつですか？">
          経費の締め日
        </Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function LongerPrompt() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion prompt="报销的截止日是哪天？">报销截止日</Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}`,en:`import { useState } from "react";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function LongerPrompt() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion prompt="When are expense reports due?">
          Expense deadline
        </Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}`,key:`suggestion.code.longer-prompt`},needs:{parts:[],packages:[]},title:e.prompt,note:e.promptNote,of:T}),(0,x.jsx)(m,{id:`disabled`,code:{ja:`import { Suggestion, SuggestionList } from "./ui/suggestion";

export function Disabled() {
  return (
    <SuggestionList disabled>
      <Suggestion>締め日を過ぎたらどうなりますか？</Suggestion>
      <Suggestion>誰が承認しますか？</Suggestion>
    </SuggestionList>
  );
}`,zh:`import { Suggestion, SuggestionList } from "./ui/suggestion";

export function Disabled() {
  return (
    <SuggestionList disabled>
      <Suggestion>过了截止日怎么办？</Suggestion>
      <Suggestion>谁来审批？</Suggestion>
    </SuggestionList>
  );
}`,en:`import { Suggestion, SuggestionList } from "./ui/suggestion";

export function Disabled() {
  return (
    <SuggestionList disabled>
      <Suggestion>What if I miss the deadline?</Suggestion>
      <Suggestion>Who approves them?</Suggestion>
    </SuggestionList>
  );
}`,key:`suggestion.code.disabled`},needs:{parts:[],packages:[]},title:e.disabled,of:E}),(0,x.jsx)(m,{id:`to-start`,code:{ja:`import { Luggage, ListChecks, Reply, Wallet } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Marker } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function ToStart() {
  const [first, setFirst] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      {first === undefined ? (
        <SuggestionList layout="grid" onSend={setFirst}>
          <Suggestion icon={ListChecks}>
            今週決まったことをまとめてもらえますか？
          </Suggestion>
          <Suggestion icon={Luggage}>
            来週の出張費用を見積もってもらえますか？
          </Suggestion>
          <Suggestion icon={Reply}>
            未返信のお客さまを教えてもらえますか？
          </Suggestion>
          <Suggestion icon={Wallet}>経費の締め日はいつですか？</Suggestion>
        </SuggestionList>
      ) : (
        <Conversation>
          <Message from="user">
            <MessageContent>{first}</MessageContent>
          </Message>
          <Marker
            tone="success"
            action={
              <Button
                tone="quiet"
                size="tiny"
                onClick={() => setFirst(undefined)}
              >
                候補に戻る
              </Button>
            }
          >
            送信しました
          </Marker>
        </Conversation>
      )}
    </div>
  );
}`,zh:`import { Luggage, ListChecks, Reply, Wallet } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Marker } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function ToStart() {
  const [first, setFirst] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      {first === undefined ? (
        <SuggestionList layout="grid" onSend={setFirst}>
          <Suggestion icon={ListChecks}>整理一下本周会上定下的事</Suggestion>
          <Suggestion icon={Luggage}>帮我算算下周出差的费用</Suggestion>
          <Suggestion icon={Reply}>哪些客户的邮件还没有回复？</Suggestion>
          <Suggestion icon={Wallet}>报销的截止日是哪天？</Suggestion>
        </SuggestionList>
      ) : (
        <Conversation>
          <Message from="user">
            <MessageContent>{first}</MessageContent>
          </Message>
          <Marker
            tone="success"
            action={
              <Button
                tone="quiet"
                size="tiny"
                onClick={() => setFirst(undefined)}
              >
                返回推荐
              </Button>
            }
          >
            已发送
          </Marker>
        </Conversation>
      )}
    </div>
  );
}`,en:`import { Luggage, ListChecks, Reply, Wallet } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Marker } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function ToStart() {
  const [first, setFirst] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      {first === undefined ? (
        <SuggestionList layout="grid" onSend={setFirst}>
          <Suggestion icon={ListChecks}>
            Summarize this week’s meeting decisions
          </Suggestion>
          <Suggestion icon={Luggage}>
            Estimate the cost of next week’s trip
          </Suggestion>
          <Suggestion icon={Reply}>
            Which customers are still waiting for a reply?
          </Suggestion>
          <Suggestion icon={Wallet}>When are expense reports due?</Suggestion>
        </SuggestionList>
      ) : (
        <Conversation>
          <Message from="user">
            <MessageContent>{first}</MessageContent>
          </Message>
          <Marker
            tone="success"
            action={
              <Button
                tone="quiet"
                size="tiny"
                onClick={() => setFirst(undefined)}
              >
                Back to suggestions
              </Button>
            }
          >
            Sent
          </Marker>
        </Conversation>
      )}
    </div>
  );
}`,key:`suggestion.code.to-start`},needs:{parts:[`marker`,`message`],packages:[]},title:e.grid,note:e.gridNote,of:D}),(0,x.jsx)(m,{id:`follow-up`,code:{ja:`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function FollowUp() {
  const [asked, setAsked] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <Conversation>
        <Message from="user">
          <MessageContent>経費の締め日はいつですか？</MessageContent>
        </Message>
        <Message from="agent">
          <MessageContent>
            経費の締め日は毎月25日です。今月は金曜日にあたるので、当日の17時までに申請してください。
          </MessageContent>
        </Message>
        {asked !== undefined && (
          <Message from="user">
            <MessageContent>{asked}</MessageContent>
          </Message>
        )}
      </Conversation>
      {asked === undefined && (
        <SuggestionList onSend={setAsked}>
          <Suggestion>締め日を過ぎたらどうなりますか？</Suggestion>
          <Suggestion>誰が承認しますか？</Suggestion>
          <Suggestion>前日にリマインドお願いします</Suggestion>
        </SuggestionList>
      )}
    </div>
  );
}`,zh:`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function FollowUp() {
  const [asked, setAsked] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <Conversation>
        <Message from="user">
          <MessageContent>报销的截止日是哪天？</MessageContent>
        </Message>
        <Message from="agent">
          <MessageContent>
            每月 25 日截止报销。这个月 25
            日正好是周五，记得在当天下午五点前提交。
          </MessageContent>
        </Message>
        {asked !== undefined && (
          <Message from="user">
            <MessageContent>{asked}</MessageContent>
          </Message>
        )}
      </Conversation>
      {asked === undefined && (
        <SuggestionList onSend={setAsked}>
          <Suggestion>过了截止日怎么办？</Suggestion>
          <Suggestion>谁来审批？</Suggestion>
          <Suggestion>提前一天提醒我</Suggestion>
        </SuggestionList>
      )}
    </div>
  );
}`,en:`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function FollowUp() {
  const [asked, setAsked] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <Conversation>
        <Message from="user">
          <MessageContent>When are expense reports due?</MessageContent>
        </Message>
        <Message from="agent">
          <MessageContent>
            Expense reports are due on the 25th of each month. Since that’s a
            Friday this month, get yours in by 5:00 PM.
          </MessageContent>
        </Message>
        {asked !== undefined && (
          <Message from="user">
            <MessageContent>{asked}</MessageContent>
          </Message>
        )}
      </Conversation>
      {asked === undefined && (
        <SuggestionList onSend={setAsked}>
          <Suggestion>What if I miss the deadline?</Suggestion>
          <Suggestion>Who approves them?</Suggestion>
          <Suggestion>Remind me the day before</Suggestion>
        </SuggestionList>
      )}
    </div>
  );
}`,key:`suggestion.code.follow-up`},needs:{parts:[`message`],packages:[]},title:e.follow,note:e.followNote,of:O})]})}export{k as default,S as meta,C as texts};