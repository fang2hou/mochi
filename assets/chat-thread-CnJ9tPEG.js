import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Al as t,Au as n,En as r,Id as i,Ji as a,Pd as o,U as s,Ul as c,b as l,fn as u,hn as d,mn as f,pn as p,qi as m,wr as h,y as g}from"./index-BQNLF7kw.js";import{n as _,t as v}from"./chat-thread-DSpFWs2S.js";import{n as y}from"./marker-LdZZI3LJ.js";var b={name:`corner-left-up`,size:24,node:[[`path`,{d:`M14 9 9 4 4 9`,key:`1af5af`}],[`path`,{d:`M20 20h-7a4 4 0 0 1-4-4V4`,key:`1blwi3`}]]};b.node;var x=o(b),S=e(i(),1),C=n(),w={title:{ja:`チャットスレッド`,zh:`对话流`,en:`Chat thread`},group:`conversation`},T=a({ja:{basic:`基本`,live:`質問から回答まで`,liveNote:`送信した質問を上端に固定し、回答に合わせて自動スクロールします。上にスクロールすると追従を止めます。`,thinking:`考えています`,question:`新しい取引先を登録したいのですが、何が必要ですか？`,answer:`取引先の正式名称、住所、振込先口座、担当者の連絡先が必要です。口座番号は通帳の控えか請求書で確認してください。`,draft:`登録完了までの流れも教えてもらえますか？`,reply:[`申請、経理の確認、承認の順に進み、早ければ3営業日で完了します。`,`まず、申請書に取引先の情報を入力し、口座確認用の書類を添えて経理部へ提出します。会社名は登記どおりに記入してください。略称だと差し戻しになることがあります。`,`次に、経理部で口座名義と重複登録がないかを確認します。通常は1〜2営業日かかりますが、月末の3日間は請求処理が重なるため、もう1日ほど余裕を見ておくと安心です。`,`最後に部長が承認すると登録が完了し、申請者に通知が届きます。その日から発注書や請求書で取引先を選べるようになります。`,`お急ぎの場合は、申請書の備考欄に希望日と理由を記入してください。また、初回の取引額が100万円を超える場合は、契約書の控えもあわせて提出すると確認が一度で済みます。`],long:`長い会話`,longNote:`上端までスクロールすると過去のやり取りを読み込み、表示位置もずれません。`,first:`読み込んだ最初の質問へ`,lastWeek:`先週の木曜日へ`,ask:`昨日の受注は何件でしたか？`,report:(e,t)=>t>=0?`昨日の受注は${e}件で、前の営業日より${t}件増えました。`:`昨日の受注は${e}件で、前の営業日より${-t}件減りました。`,remarks:[`出荷は予定どおり進んでいます。`,`在庫が足りない商品が1点あり、倉庫に入荷日を確認しています。`,`数量の変更を希望されたお客さまが2名いらっしゃいます。午前中に担当者から連絡すれば、本日の出荷に間に合います。`,`急ぎの注文はありませんでした。`]},zh:{basic:`基本用法`,live:`从提问到回答`,liveNote:`新提问会置顶，回答在下方逐字输出；滑到底部时自动跟读，往回翻看时暂停滚动。`,thinking:`正在思考`,question:`在系统里录入新客户要准备哪些材料？`,answer:`需要客户的公司全称、地址、银行账户，以及对接人的联系方式。账户信息建议对照开户证明或发票核实一下。`,draft:`展开说说具体的录入流程。`,reply:[`录入要走申请、财务核对和主管审批三步，最快三个工作日办完。`,`先填好申请表，附上银行账户证明材料交到财务部。公司名称必须和营业执照完全一致，填简称一般会被退回。`,`接着财务部会核对户名，并排查系统里有没有重复建档，大约要一到两天。月底最后三天财务集中开票，建议多预留一天。`,`最后由部门经理审批。通过后你会收到通知，当天就能在订单和开票时选到这家客户了。`,`如果比较急，可以在备注里写明期望完成日期和原因。首笔交易超过十万元的话，把合同副本一并交上去，一次核对就能通过。`],long:`长对话`,longNote:`滑到接近顶部时自动加载历史消息，当前看到的画面不会跳动。`,first:`跳到已加载的第一条`,lastWeek:`跳到上周四`,ask:`昨天有多少订单？`,report:(e,t)=>t>=0?`昨天共有 ${e} 笔订单，比前一个工作日多 ${t} 笔。`:`昨天共有 ${e} 笔订单，比前一个工作日少 ${-t} 笔。`,remarks:[`发货按计划进行。`,`有一件商品库存不足，正在向仓库确认到货日期。`,`有两位客户希望修改数量，上午联系的话还赶得上今天发货。`,`没有加急订单。`]},en:{basic:`Basic`,live:`Streaming response`,liveNote:`New prompts pin to the top while the reply streams in, and auto-scroll pauses when you scroll up.`,thinking:`Thinking`,question:`What do I need to register a new supplier?`,answer:`You need the supplier’s registered name, address, bank details, and a contact person. Check the bank details against a statement or an invoice.`,draft:`How does the registration work, step by step?`,reply:[`Setting up a new supplier goes through accounting review and department approval, which takes at least three business days.`,`Start by filling out the request form, attaching proof of their bank details, and sending both to accounting. Use their exact legal name, since shortened names usually get sent back.`,`Accounting will verify the account name and make sure the supplier isn’t already in our system. Plan on one to two days for that, plus an extra day during the last three days of the month when invoices go out.`,`Once your department head signs off, you’ll get a notification and can start using the supplier on orders and invoices right away.`,`If you’re on a deadline, note the date you need it by and why. And if the first order is over $10,000, attach the contract too so one review covers both.`],long:`Loading earlier messages`,longNote:`Older messages load in at the top without jumping your scroll position.`,first:`First loaded question`,lastWeek:`Last Thursday`,ask:`How many orders came in yesterday?`,report:(e,t)=>t>=0?`${e} orders came in yesterday, ${t} more than the previous business day.`:`${e} orders came in yesterday, ${-t} fewer than the previous business day.`,remarks:[`Shipping is on schedule.`,`One product is low on stock; the warehouse is checking when more will arrive.`,`Two customers would like to change their quantities. If someone calls them this morning, today’s shipment can still be adjusted.`,`No rush orders came in.`]}},`chat-thread.texts`),E={display:`flex`,flexDirection:`column`,width:`100%`,height:520};function D(){let e=m(T);return(0,C.jsx)(`div`,{style:{...E,height:280},children:(0,C.jsxs)(v,{children:[(0,C.jsx)(_,{message:`question`,startsTurn:!0,children:(0,C.jsx)(u,{from:`user`,children:(0,C.jsx)(f,{children:e.question})})}),(0,C.jsx)(_,{message:`answer`,children:(0,C.jsx)(u,{from:`agent`,children:(0,C.jsx)(f,{children:e.answer})})})]})})}function O(){let e=m(T),[t,n]=(0,S.useState)(e.draft),[i,a]=(0,S.useState)([]),[o,s]=(0,S.useState)(0),[c,l]=(0,S.useState)(!1),g=e.reply.join(`
`);return(0,S.useEffect)(()=>{if(!c)return;let e=window.setTimeout(()=>{s(o+3),o+3>=g.length&&l(!1)},o===0?1200:40);return()=>window.clearTimeout(e)},[c,o,g]),(0,C.jsx)(`div`,{style:E,children:(0,C.jsxs)(v,{streaming:c,footer:(0,C.jsx)(r,{value:t,onValueChange:n,onSend:e=>{a([...i,e]),n(``),s(0),l(!0)},working:c,onStop:()=>l(!1),maxRows:3}),children:[(0,C.jsx)(_,{message:`question`,startsTurn:!0,children:(0,C.jsx)(u,{from:`user`,children:(0,C.jsx)(f,{children:e.question})})}),(0,C.jsx)(_,{message:`answer`,children:(0,C.jsx)(u,{from:`agent`,children:(0,C.jsx)(f,{children:e.answer})})}),i.flatMap((t,n)=>{let r=n===i.length-1,a=r?g.slice(0,o):g;return[(0,C.jsx)(_,{message:`q${n}`,startsTurn:!0,children:(0,C.jsx)(u,{from:`user`,children:(0,C.jsx)(f,{children:t})})},`q${n}`),(0,C.jsx)(_,{message:`a${n}`,children:(0,C.jsxs)(u,{from:`agent`,streaming:r&&c,children:[(0,C.jsx)(f,{children:a===``?(0,C.jsx)(h,{active:r&&c,children:e.thinking}):a.split(`
`).map((e,t)=>(0,C.jsx)(`p`,{children:e},t))}),(0,C.jsx)(p,{children:(0,C.jsx)(d,{})})]})},`a${n}`)]})]})})}var k=Array.from({length:280},(e,t)=>new Date(2026,11,24-t)).filter(e=>e.getDay()%6!=0).map(e=>e.getTime()),A=e=>18+e*37%23,j=(0,S.memo)(function({day:e}){let t=m(T),n=A(e);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(_,{message:`date-${e}`,children:(0,C.jsx)(y,{line:!0,children:(0,C.jsx)(s,{at:k[e]??0,size:`small`})})}),(0,C.jsx)(_,{message:`ask-${e}`,startsTurn:!0,children:(0,C.jsx)(u,{from:`user`,children:(0,C.jsx)(f,{children:t.ask})})}),(0,C.jsx)(_,{message:`report-${e}`,children:(0,C.jsx)(u,{from:`agent`,children:(0,C.jsxs)(f,{children:[(0,C.jsx)(`p`,{children:t.report(n,n-A(e+1))}),(0,C.jsx)(`p`,{children:t.remarks[e%t.remarks.length]})]})})})]})});function M(){let e=m(T),[n,r]=(0,S.useState)(14),[i,a]=(0,S.useState)(!1),o=(0,S.useRef)(void 0),s=(0,S.useRef)(null);(0,S.useEffect)(()=>()=>window.clearTimeout(o.current),[]);let l=()=>{a(!0),o.current=window.setTimeout(()=>{r(e=>Math.min(k.length,e+14)),a(!1)},700)};return(0,C.jsxs)(`div`,{style:{...E,height:560},children:[(0,C.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--group-gap)`,padding:`var(--space-4)`},children:[(0,C.jsx)(c,{tone:`quiet`,size:`small`,leading:(0,C.jsx)(t,{icon:x}),onClick:()=>s.current?.scrollToMessage(`ask-5`),children:e.lastWeek}),(0,C.jsx)(c,{tone:`quiet`,size:`small`,leading:(0,C.jsx)(t,{icon:x}),onClick:()=>s.current?.scrollToMessage(`ask-${n-1}`),children:e.first})]}),(0,C.jsx)(v,{actionsRef:s,loadingEarlier:i,onLoadEarlier:n<k.length?l:void 0,children:Array.from({length:n},(e,t)=>n-1-t).map(e=>(0,C.jsx)(j,{day:e},e))})]})}function N(){let e=m(T);return(0,C.jsxs)(l,{children:[(0,C.jsx)(g,{id:`basic`,code:{ja:`import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function Basic() {
  return (
    <div style={{ ...frame, height: 280 }}>
      <ChatThread>
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>
              新しい取引先を登録したいのですが、何が必要ですか？
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>
              取引先の正式名称、住所、振込先口座、担当者の連絡先が必要です。口座番号は通帳の控えか請求書で確認してください。
            </MessageContent>
          </Message>
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`,zh:`import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function Basic() {
  return (
    <div style={{ ...frame, height: 280 }}>
      <ChatThread>
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>在系统里录入新客户要准备哪些材料？</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>
              需要客户的公司全称、地址、银行账户，以及对接人的联系方式。账户信息建议对照开户证明或发票核实一下。
            </MessageContent>
          </Message>
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`,en:`import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function Basic() {
  return (
    <div style={{ ...frame, height: 280 }}>
      <ChatThread>
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>
              What do I need to register a new supplier?
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>
              You need the supplier’s registered name, address, bank details,
              and a contact person. Check the bank details against a statement
              or an invoice.
            </MessageContent>
          </Message>
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`,key:`chat-thread.code.basic`},needs:{parts:[`message`],packages:[]},title:e.basic,flush:!0,of:D}),(0,C.jsx)(g,{id:`from-question-to-answer`,code:{ja:`import { useEffect, useState } from "react";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
} from "./ui/message";
import { ShimmerText } from "./ui/shimmer-text";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function FromQuestionToAnswer() {
  const [draft, setDraft] = useState(
    "登録完了までの流れも教えてもらえますか？",
  );
  const [turns, setTurns] = useState<readonly string[]>([]);
  const [shown, setShown] = useState(0);
  const [writing, setWriting] = useState(false);
  const reply = [
    "申請、経理の確認、承認の順に進み、早ければ3営業日で完了します。",
    "まず、申請書に取引先の情報を入力し、口座確認用の書類を添えて経理部へ提出します。会社名は登記どおりに記入してください。略称だと差し戻しになることがあります。",
    "次に、経理部で口座名義と重複登録がないかを確認します。通常は1〜2営業日かかりますが、月末の3日間は請求処理が重なるため、もう1日ほど余裕を見ておくと安心です。",
    "最後に部長が承認すると登録が完了し、申請者に通知が届きます。その日から発注書や請求書で取引先を選べるようになります。",
    "お急ぎの場合は、申請書の備考欄に希望日と理由を記入してください。また、初回の取引額が100万円を超える場合は、契約書の控えもあわせて提出すると確認が一度で済みます。",
  ];
  const whole = reply.join("\\n");
  useEffect(() => {
    if (!writing) return undefined;
    // It thinks for a while before the first letters.
    const timer = window.setTimeout(
      () => {
        setShown(shown + 3);
        if (shown + 3 >= whole.length) setWriting(false);
      },
      shown === 0 ? 1200 : 40,
    );
    return () => window.clearTimeout(timer);
  }, [writing, shown, whole]);
  const send = (question: string) => {
    setTurns([...turns, question]);
    setDraft("");
    setShown(0);
    setWriting(true);
  };
  return (
    <div style={frame}>
      <ChatThread
        streaming={writing}
        footer={
          <Composer
            value={draft}
            onValueChange={setDraft}
            onSend={send}
            working={writing}
            onStop={() => setWriting(false)}
            maxRows={3}
          />
        }
      >
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>
              新しい取引先を登録したいのですが、何が必要ですか？
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>
              取引先の正式名称、住所、振込先口座、担当者の連絡先が必要です。口座番号は通帳の控えか請求書で確認してください。
            </MessageContent>
          </Message>
        </ChatThreadItem>
        {turns.flatMap((question, index) => {
          const isLast = index === turns.length - 1;
          const text = isLast ? whole.slice(0, shown) : whole;
          return [
            <ChatThreadItem key={\`q\${index}\`} message={\`q\${index}\`} startsTurn>
              <Message from="user">
                <MessageContent>{question}</MessageContent>
              </Message>
            </ChatThreadItem>,
            <ChatThreadItem key={\`a\${index}\`} message={\`a\${index}\`}>
              <Message from="agent" streaming={isLast && writing}>
                <MessageContent>
                  {text === "" ? (
                    <ShimmerText active={isLast && writing}>
                      考えています
                    </ShimmerText>
                  ) : (
                    text
                      .split("\\n")
                      .map((paragraph, at) => <p key={at}>{paragraph}</p>)
                  )}
                </MessageContent>
                <MessageActions>
                  <MessageCopyButton />
                </MessageActions>
              </Message>
            </ChatThreadItem>,
          ];
        })}
      </ChatThread>
    </div>
  );
}`,zh:`import { useEffect, useState } from "react";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
} from "./ui/message";
import { ShimmerText } from "./ui/shimmer-text";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function FromQuestionToAnswer() {
  const [draft, setDraft] = useState("展开说说具体的录入流程。");
  const [turns, setTurns] = useState<readonly string[]>([]);
  const [shown, setShown] = useState(0);
  const [writing, setWriting] = useState(false);
  const reply = [
    "录入要走申请、财务核对和主管审批三步，最快三个工作日办完。",
    "先填好申请表，附上银行账户证明材料交到财务部。公司名称必须和营业执照完全一致，填简称一般会被退回。",
    "接着财务部会核对户名，并排查系统里有没有重复建档，大约要一到两天。月底最后三天财务集中开票，建议多预留一天。",
    "最后由部门经理审批。通过后你会收到通知，当天就能在订单和开票时选到这家客户了。",
    "如果比较急，可以在备注里写明期望完成日期和原因。首笔交易超过十万元的话，把合同副本一并交上去，一次核对就能通过。",
  ];
  const whole = reply.join("\\n");
  useEffect(() => {
    if (!writing) return undefined;
    // It thinks for a while before the first letters.
    const timer = window.setTimeout(
      () => {
        setShown(shown + 3);
        if (shown + 3 >= whole.length) setWriting(false);
      },
      shown === 0 ? 1200 : 40,
    );
    return () => window.clearTimeout(timer);
  }, [writing, shown, whole]);
  const send = (question: string) => {
    setTurns([...turns, question]);
    setDraft("");
    setShown(0);
    setWriting(true);
  };
  return (
    <div style={frame}>
      <ChatThread
        streaming={writing}
        footer={
          <Composer
            value={draft}
            onValueChange={setDraft}
            onSend={send}
            working={writing}
            onStop={() => setWriting(false)}
            maxRows={3}
          />
        }
      >
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>在系统里录入新客户要准备哪些材料？</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>
              需要客户的公司全称、地址、银行账户，以及对接人的联系方式。账户信息建议对照开户证明或发票核实一下。
            </MessageContent>
          </Message>
        </ChatThreadItem>
        {turns.flatMap((question, index) => {
          const isLast = index === turns.length - 1;
          const text = isLast ? whole.slice(0, shown) : whole;
          return [
            <ChatThreadItem key={\`q\${index}\`} message={\`q\${index}\`} startsTurn>
              <Message from="user">
                <MessageContent>{question}</MessageContent>
              </Message>
            </ChatThreadItem>,
            <ChatThreadItem key={\`a\${index}\`} message={\`a\${index}\`}>
              <Message from="agent" streaming={isLast && writing}>
                <MessageContent>
                  {text === "" ? (
                    <ShimmerText active={isLast && writing}>
                      正在思考
                    </ShimmerText>
                  ) : (
                    text
                      .split("\\n")
                      .map((paragraph, at) => <p key={at}>{paragraph}</p>)
                  )}
                </MessageContent>
                <MessageActions>
                  <MessageCopyButton />
                </MessageActions>
              </Message>
            </ChatThreadItem>,
          ];
        })}
      </ChatThread>
    </div>
  );
}`,en:`import { useEffect, useState } from "react";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
} from "./ui/message";
import { ShimmerText } from "./ui/shimmer-text";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function FromQuestionToAnswer() {
  const [draft, setDraft] = useState(
    "How does the registration work, step by step?",
  );
  const [turns, setTurns] = useState<readonly string[]>([]);
  const [shown, setShown] = useState(0);
  const [writing, setWriting] = useState(false);
  const reply = [
    "Setting up a new supplier goes through accounting review and department approval, which takes at least three business days.",
    "Start by filling out the request form, attaching proof of their bank details, and sending both to accounting. Use their exact legal name, since shortened names usually get sent back.",
    "Accounting will verify the account name and make sure the supplier isn’t already in our system. Plan on one to two days for that, plus an extra day during the last three days of the month when invoices go out.",
    "Once your department head signs off, you’ll get a notification and can start using the supplier on orders and invoices right away.",
    "If you’re on a deadline, note the date you need it by and why. And if the first order is over $10,000, attach the contract too so one review covers both.",
  ];
  const whole = reply.join("\\n");
  useEffect(() => {
    if (!writing) return undefined;
    // It thinks for a while before the first letters.
    const timer = window.setTimeout(
      () => {
        setShown(shown + 3);
        if (shown + 3 >= whole.length) setWriting(false);
      },
      shown === 0 ? 1200 : 40,
    );
    return () => window.clearTimeout(timer);
  }, [writing, shown, whole]);
  const send = (question: string) => {
    setTurns([...turns, question]);
    setDraft("");
    setShown(0);
    setWriting(true);
  };
  return (
    <div style={frame}>
      <ChatThread
        streaming={writing}
        footer={
          <Composer
            value={draft}
            onValueChange={setDraft}
            onSend={send}
            working={writing}
            onStop={() => setWriting(false)}
            maxRows={3}
          />
        }
      >
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>
              What do I need to register a new supplier?
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>
              You need the supplier’s registered name, address, bank details,
              and a contact person. Check the bank details against a statement
              or an invoice.
            </MessageContent>
          </Message>
        </ChatThreadItem>
        {turns.flatMap((question, index) => {
          const isLast = index === turns.length - 1;
          const text = isLast ? whole.slice(0, shown) : whole;
          return [
            <ChatThreadItem key={\`q\${index}\`} message={\`q\${index}\`} startsTurn>
              <Message from="user">
                <MessageContent>{question}</MessageContent>
              </Message>
            </ChatThreadItem>,
            <ChatThreadItem key={\`a\${index}\`} message={\`a\${index}\`}>
              <Message from="agent" streaming={isLast && writing}>
                <MessageContent>
                  {text === "" ? (
                    <ShimmerText active={isLast && writing}>
                      Thinking
                    </ShimmerText>
                  ) : (
                    text
                      .split("\\n")
                      .map((paragraph, at) => <p key={at}>{paragraph}</p>)
                  )}
                </MessageContent>
                <MessageActions>
                  <MessageCopyButton />
                </MessageActions>
              </Message>
            </ChatThreadItem>,
          ];
        })}
      </ChatThread>
    </div>
  );
}`,key:`chat-thread.code.from-question-to-answer`},needs:{parts:[`composer`,`message`,`shimmer-text`],packages:[]},title:e.live,note:e.liveNote,flush:!0,of:O}),(0,C.jsx)(g,{id:`long-conversation`,code:{ja:`import { CornerLeftUp } from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "./ui/chat-thread";
import { DateLabel } from "./ui/date-label";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

const workdays = Array.from(
  { length: 280 },
  (_, back) => new Date(2026, 11, 24 - back),
)
  .filter((day) => day.getDay() % 6 !== 0)
  .map((day) => day.getTime());

const ordersOf = (day: number) => 18 + ((day * 37) % 23);

const Day = memo(function Day({ day }: { readonly day: number }) {
  const orders = ordersOf(day);
  return (
    <>
      <ChatThreadItem message={\`date-\${day}\`}>
        <Marker line>
          <DateLabel at={workdays[day] ?? 0} size="small" />
        </Marker>
      </ChatThreadItem>
      <ChatThreadItem message={\`ask-\${day}\`} startsTurn>
        <Message from="user">
          <MessageContent>昨日の受注は何件でしたか？</MessageContent>
        </Message>
      </ChatThreadItem>
      <ChatThreadItem message={\`report-\${day}\`}>
        <Message from="agent">
          <MessageContent>
            <p>
              {orders - ordersOf(day + 1) >= 0
                ? \`昨日の受注は\${orders}件で、前の営業日より\${orders - ordersOf(day + 1)}件増えました。\`
                : \`昨日の受注は\${orders}件で、前の営業日より\${-(orders - ordersOf(day + 1))}件減りました。\`}
            </p>
            <p>
              {
                [
                  "出荷は予定どおり進んでいます。",
                  "在庫が足りない商品が1点あり、倉庫に入荷日を確認しています。",
                  "数量の変更を希望されたお客さまが2名いらっしゃいます。午前中に担当者から連絡すれば、本日の出荷に間に合います。",
                  "急ぎの注文はありませんでした。",
                ][day % 4]
              }
            </p>
          </MessageContent>
        </Message>
      </ChatThreadItem>
    </>
  );
});

export function LongConversation() {
  const [days, setDays] = useState(14);
  const [loading, setLoading] = useState(false);
  const timer = useRef<number>(undefined);
  const thread = useRef<ChatThreadActions>(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const load = () => {
    setLoading(true);
    timer.current = window.setTimeout(() => {
      setDays((now) => Math.min(workdays.length, now + 14));
      setLoading(false);
    }, 700);
  };
  return (
    <div style={{ ...frame, height: 560 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "var(--group-gap)",
          padding: "var(--space-4)",
        }}
      >
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.scrollToMessage("ask-5")}
        >
          先週の木曜日へ
        </Button>
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.scrollToMessage(\`ask-\${days - 1}\`)}
        >
          読み込んだ最初の質問へ
        </Button>
      </div>
      <ChatThread
        actionsRef={thread}
        loadingEarlier={loading}
        onLoadEarlier={days < workdays.length ? load : undefined}
      >
        {Array.from({ length: days }, (_, index) => days - 1 - index).map(
          (day) => (
            <Day key={day} day={day} />
          ),
        )}
      </ChatThread>
    </div>
  );
}`,zh:`import { CornerLeftUp } from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "./ui/chat-thread";
import { DateLabel } from "./ui/date-label";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

const workdays = Array.from(
  { length: 280 },
  (_, back) => new Date(2026, 11, 24 - back),
)
  .filter((day) => day.getDay() % 6 !== 0)
  .map((day) => day.getTime());

const ordersOf = (day: number) => 18 + ((day * 37) % 23);

const Day = memo(function Day({ day }: { readonly day: number }) {
  const orders = ordersOf(day);
  return (
    <>
      <ChatThreadItem message={\`date-\${day}\`}>
        <Marker line>
          <DateLabel at={workdays[day] ?? 0} size="small" />
        </Marker>
      </ChatThreadItem>
      <ChatThreadItem message={\`ask-\${day}\`} startsTurn>
        <Message from="user">
          <MessageContent>昨天有多少订单？</MessageContent>
        </Message>
      </ChatThreadItem>
      <ChatThreadItem message={\`report-\${day}\`}>
        <Message from="agent">
          <MessageContent>
            <p>
              {orders - ordersOf(day + 1) >= 0
                ? \`昨天共有 \${orders} 笔订单，比前一个工作日多 \${orders - ordersOf(day + 1)} 笔。\`
                : \`昨天共有 \${orders} 笔订单，比前一个工作日少 \${-(orders - ordersOf(day + 1))} 笔。\`}
            </p>
            <p>
              {
                [
                  "发货按计划进行。",
                  "有一件商品库存不足，正在向仓库确认到货日期。",
                  "有两位客户希望修改数量，上午联系的话还赶得上今天发货。",
                  "没有加急订单。",
                ][day % 4]
              }
            </p>
          </MessageContent>
        </Message>
      </ChatThreadItem>
    </>
  );
});

export function LongConversation() {
  const [days, setDays] = useState(14);
  const [loading, setLoading] = useState(false);
  const timer = useRef<number>(undefined);
  const thread = useRef<ChatThreadActions>(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const load = () => {
    setLoading(true);
    timer.current = window.setTimeout(() => {
      setDays((now) => Math.min(workdays.length, now + 14));
      setLoading(false);
    }, 700);
  };
  return (
    <div style={{ ...frame, height: 560 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "var(--group-gap)",
          padding: "var(--space-4)",
        }}
      >
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.scrollToMessage("ask-5")}
        >
          跳到上周四
        </Button>
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.scrollToMessage(\`ask-\${days - 1}\`)}
        >
          跳到已加载的第一条
        </Button>
      </div>
      <ChatThread
        actionsRef={thread}
        loadingEarlier={loading}
        onLoadEarlier={days < workdays.length ? load : undefined}
      >
        {Array.from({ length: days }, (_, index) => days - 1 - index).map(
          (day) => (
            <Day key={day} day={day} />
          ),
        )}
      </ChatThread>
    </div>
  );
}`,en:`import { CornerLeftUp } from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "./ui/chat-thread";
import { DateLabel } from "./ui/date-label";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

const workdays = Array.from(
  { length: 280 },
  (_, back) => new Date(2026, 11, 24 - back),
)
  .filter((day) => day.getDay() % 6 !== 0)
  .map((day) => day.getTime());

const ordersOf = (day: number) => 18 + ((day * 37) % 23);

const Day = memo(function Day({ day }: { readonly day: number }) {
  const orders = ordersOf(day);
  return (
    <>
      <ChatThreadItem message={\`date-\${day}\`}>
        <Marker line>
          <DateLabel at={workdays[day] ?? 0} size="small" />
        </Marker>
      </ChatThreadItem>
      <ChatThreadItem message={\`ask-\${day}\`} startsTurn>
        <Message from="user">
          <MessageContent>How many orders came in yesterday?</MessageContent>
        </Message>
      </ChatThreadItem>
      <ChatThreadItem message={\`report-\${day}\`}>
        <Message from="agent">
          <MessageContent>
            <p>
              {orders - ordersOf(day + 1) >= 0
                ? \`\${orders} orders came in yesterday, \${orders - ordersOf(day + 1)} more than the previous business day.\`
                : \`\${orders} orders came in yesterday, \${-(orders - ordersOf(day + 1))} fewer than the previous business day.\`}
            </p>
            <p>
              {
                [
                  "Shipping is on schedule.",
                  "One product is low on stock; the warehouse is checking when more will arrive.",
                  "Two customers would like to change their quantities. If someone calls them this morning, today’s shipment can still be adjusted.",
                  "No rush orders came in.",
                ][day % 4]
              }
            </p>
          </MessageContent>
        </Message>
      </ChatThreadItem>
    </>
  );
});

export function LongConversation() {
  const [days, setDays] = useState(14);
  const [loading, setLoading] = useState(false);
  const timer = useRef<number>(undefined);
  const thread = useRef<ChatThreadActions>(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const load = () => {
    setLoading(true);
    timer.current = window.setTimeout(() => {
      setDays((now) => Math.min(workdays.length, now + 14));
      setLoading(false);
    }, 700);
  };
  return (
    <div style={{ ...frame, height: 560 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "var(--group-gap)",
          padding: "var(--space-4)",
        }}
      >
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.scrollToMessage("ask-5")}
        >
          Last Thursday
        </Button>
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.scrollToMessage(\`ask-\${days - 1}\`)}
        >
          First loaded question
        </Button>
      </div>
      <ChatThread
        actionsRef={thread}
        loadingEarlier={loading}
        onLoadEarlier={days < workdays.length ? load : undefined}
      >
        {Array.from({ length: days }, (_, index) => days - 1 - index).map(
          (day) => (
            <Day key={day} day={day} />
          ),
        )}
      </ChatThread>
    </div>
  );
}`,key:`chat-thread.code.long-conversation`},needs:{parts:[`date-label`,`marker`,`message`],packages:[]},title:e.long,note:e.longNote,flush:!0,of:M})]})}export{N as default,w as meta,T as texts};