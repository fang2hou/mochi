import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{H as t,Jd as n,Kd as r,Qi as i,Tn as a,Ul as o,Zi as s,b as c,dn as l,fn as u,fu as d,mn as f,nu as p,pn as m,wr as h,x as g}from"./index-DU5dCm-t.js";import{n as _,r as v,t as y}from"./chat-thread-BB1Wpo6Q.js";import{n as b}from"./marker-BzR_MMej.js";var x={name:`corner-left-up`,size:24,node:[[`path`,{d:`M14 9 9 4 4 9`,key:`1af5af`}],[`path`,{d:`M20 20h-7a4 4 0 0 1-4-4V4`,key:`1blwi3`}]]};x.node;var S=r(x),C=e(n(),1),w=d(),T={title:{ja:`チャットスレッド`,zh:`对话流`,en:`Chat thread`},group:`conversation`},E=i({ja:{basic:`基本`,live:`質問から回答まで`,liveNote:`送信した質問を上端に固定し、回答に合わせて自動スクロールします。上にスクロールすると追従を止めます。`,thinking:`考えています`,question:`新しい取引先を登録したいのですが、何が必要ですか？`,answer:`取引先の正式名称、住所、振込先口座、担当者の連絡先が必要です。口座番号は通帳の控えか請求書で確認してください。`,draft:`登録完了までの流れも教えてもらえますか？`,reply:[`申請、経理の確認、承認の順に進み、早ければ3営業日で完了します。`,`まず、申請書に取引先の情報を入力し、口座確認用の書類を添えて経理部へ提出します。会社名は登記どおりに記入してください。略称だと差し戻しになることがあります。`,`次に、経理部で口座名義と重複登録がないかを確認します。通常は1〜2営業日かかりますが、月末の3日間は請求処理が重なるため、もう1日ほど余裕を見ておくと安心です。`,`最後に部長が承認すると登録が完了し、申請者に通知が届きます。その日から発注書や請求書で取引先を選べるようになります。`,`お急ぎの場合は、申請書の備考欄に希望日と理由を記入してください。また、初回の取引額が100万円を超える場合は、契約書の控えもあわせて提出すると確認が一度で済みます。`],long:`長い会話`,longNote:`上端までスクロールすると過去のやり取りを読み込み、表示位置もずれません。`,first:`読み込んだ最初の質問へ`,lastWeek:`先週の木曜日へ`,ask:`昨日の受注は何件でしたか？`,report:(e,t)=>t>=0?`昨日の受注は${e}件で、前の営業日より${t}件増えました。`:`昨日の受注は${e}件で、前の営業日より${-t}件減りました。`,remarks:[`出荷は予定どおり進んでいます。`,`在庫が足りない商品が1点あり、倉庫に入荷日を確認しています。`,`数量の変更を希望されたお客さまが2名いらっしゃいます。午前中に担当者から連絡すれば、本日の出荷に間に合います。`,`急ぎの注文はありませんでした。`],questions:`質問への移動`,questionsNote:`右上のボタンで質問の一覧が開き、選ぶとその質問まで移動します。`,room:`会議室の準備`,yesterday:`昨日`,today:`今日`,seats:`3階の空き部屋には何人入れますか？`,buying:`モニターとカメラ、ホワイトボードを置きたいです。今月の予算で買えるのが2つまでだとしたら、どれを先に買って、どれを春まで待てばいいですか？`,approval:`購入の承認は誰にもらえばいいですか？`,ready:`いつから使えそうですか？`,seatsReply:`机を囲むなら8人、棚を置かなければ12人まで入れます。広さは4.2m×5.6mで、ドアは外開きです。`,buyingReply:`先にモニターとカメラを買うのがおすすめです。会議の半分には、社外や在宅の参加者がいます。ホワイトボードは、倉庫にあるキャスター付きのものをしばらく使えます。`,approvalReply:`10万円を超えるので、部長の承認が必要です。申請書に見積書を添えておくと、確認が一度で済みます。`,readyReply:`1月20日ごろの見込みです。納品までに10日、設置に半日かかります。`},zh:{basic:`基本用法`,live:`从提问到回答`,liveNote:`新提问会置顶，回答在下方逐字输出；滑到底部时自动跟读，往回翻看时暂停滚动。`,thinking:`正在思考`,question:`在系统里录入新客户要准备哪些材料？`,answer:`需要客户的公司全称、地址、银行账户，以及对接人的联系方式。账户信息建议对照开户证明或发票核实一下。`,draft:`展开说说具体的录入流程。`,reply:[`录入要走申请、财务核对和主管审批三步，最快三个工作日办完。`,`先填好申请表，附上银行账户证明材料交到财务部。公司名称必须和营业执照完全一致，填简称一般会被退回。`,`接着财务部会核对户名，并排查系统里有没有重复建档，大约要一到两天。月底最后三天财务集中开票，建议多预留一天。`,`最后由部门经理审批。通过后你会收到通知，当天就能在订单和开票时选到这家客户了。`,`如果比较急，可以在备注里写明期望完成日期和原因。首笔交易超过十万元的话，把合同副本一并交上去，一次核对就能通过。`],long:`长对话`,longNote:`滑到接近顶部时自动加载历史消息，当前看到的画面不会跳动。`,first:`跳到已加载的第一条`,lastWeek:`跳到上周四`,ask:`昨天有多少订单？`,report:(e,t)=>t>=0?`昨天共有 ${e} 笔订单，比前一个工作日多 ${t} 笔。`:`昨天共有 ${e} 笔订单，比前一个工作日少 ${-t} 笔。`,remarks:[`发货按计划进行。`,`有一件商品库存不足，正在向仓库确认到货日期。`,`有两位客户希望修改数量，上午联系的话还赶得上今天发货。`,`没有加急订单。`],questions:`跳转到提问`,questionsNote:`点击右上角的按钮打开提问目录，选中一条即可跳到对应位置。`,room:`布置会议室`,yesterday:`昨天`,today:`今天`,seats:`三楼那间空房间能坐多少人？`,buying:`想放显示屏、摄像头和白板。如果这个月的预算只够买两样，应该先买哪两样，哪样可以等到开春再说？`,approval:`采购要找谁审批？`,ready:`大概什么时候能用上？`,seatsReply:`围着桌子坐能坐 8 人，不放柜子的话能坐 12 人。房间长 5.6 米、宽 4.2 米，门朝外开。`,buyingReply:`建议先买显示屏和摄像头，因为有一半的会议都有人远程参加。白板可以先用仓库里那块带轮子的，目前没人在用。`,approvalReply:`金额超过 5,000 元，需要部门负责人审批。申请时附上报价单，一次就能审完。`,readyReply:`预计 1 月 20 日前后。送货要 10 天，安装半天就够了。`},en:{basic:`Basic`,live:`Streaming response`,liveNote:`New prompts pin to the top while the reply streams in, and auto-scroll pauses when you scroll up.`,thinking:`Thinking`,question:`What do I need to register a new supplier?`,answer:`You need the supplier’s registered name, address, bank details, and a contact person. Check the bank details against a statement or an invoice.`,draft:`How does the registration work, step by step?`,reply:[`Setting up a new supplier goes through accounting review and department approval, which takes at least three business days.`,`Start by filling out the request form, attaching proof of their bank details, and sending both to accounting. Use their exact legal name, since shortened names usually get sent back.`,`Accounting will verify the account name and make sure the supplier isn’t already in our system. Plan on one to two days for that, plus an extra day during the last three days of the month when invoices go out.`,`Once your department head signs off, you’ll get a notification and can start using the supplier on orders and invoices right away.`,`If you’re on a deadline, note the date you need it by and why. And if the first order is over $10,000, attach the contract too so one review covers both.`],long:`Loading earlier messages`,longNote:`Older messages load in at the top without jumping your scroll position.`,first:`First loaded question`,lastWeek:`Last Thursday`,ask:`How many orders came in yesterday?`,report:(e,t)=>t>=0?`${e} orders came in yesterday, ${t} more than the previous business day.`:`${e} orders came in yesterday, ${-t} fewer than the previous business day.`,remarks:[`Shipping is on schedule.`,`One product is low on stock; the warehouse is checking when more will arrive.`,`Two customers would like to change their quantities. If someone calls them this morning, today’s shipment can still be adjusted.`,`No rush orders came in.`],questions:`Jump to a question`,questionsNote:`The button at the top right lists every question, and choosing one scrolls to it.`,room:`Meeting room setup`,yesterday:`Yesterday`,today:`Today`,seats:`How many people fit in the empty room on the third floor?`,buying:`We’d like a screen, a camera, and a whiteboard in there. If this month’s budget only covers two of them, which should we buy first, and what can wait until spring?`,approval:`Who needs to approve the order?`,ready:`When could we start using the room?`,seatsReply:`Eight around a table, or twelve without the cabinet. The room is 14 by 18 feet, and the door opens outward.`,buyingReply:`Start with the screen and the camera, since half of your meetings have someone joining remotely. For now, you can use the whiteboard on wheels that’s in storage.`,approvalReply:`Your department head, because it’s over $1,000. Attach the quote to the request so it only needs one review.`,readyReply:`Around January 20. Delivery takes ten days, and installation takes half a day.`}},`chat-thread.texts`),D={display:`flex`,flexDirection:`column`,width:`100%`,height:520};function O(){let e=s(E);return(0,w.jsx)(`div`,{style:{...D,height:280},children:(0,w.jsxs)(y,{children:[(0,w.jsx)(_,{message:`question`,startsTurn:!0,children:(0,w.jsx)(l,{from:`user`,children:(0,w.jsx)(m,{children:e.question})})}),(0,w.jsx)(_,{message:`answer`,children:(0,w.jsx)(l,{from:`agent`,children:(0,w.jsx)(m,{children:e.answer})})})]})})}function k(){let e=s(E),[t,n]=(0,C.useState)(e.draft),[r,i]=(0,C.useState)([]),[o,c]=(0,C.useState)(0),[d,p]=(0,C.useState)(!1),g=e.reply.join(`
`);return(0,C.useEffect)(()=>{if(!d)return;let e=window.setTimeout(()=>{c(o+3),o+3>=g.length&&p(!1)},o===0?1200:40);return()=>window.clearTimeout(e)},[d,o,g]),(0,w.jsx)(`div`,{style:D,children:(0,w.jsxs)(y,{streaming:d,footer:(0,w.jsx)(a,{value:t,onValueChange:n,onSend:e=>{i([...r,e]),n(``),c(0),p(!0)},working:d,onStop:()=>p(!1),maxRows:3}),children:[(0,w.jsx)(_,{message:`question`,startsTurn:!0,children:(0,w.jsx)(l,{from:`user`,children:(0,w.jsx)(m,{children:e.question})})}),(0,w.jsx)(_,{message:`answer`,children:(0,w.jsx)(l,{from:`agent`,children:(0,w.jsx)(m,{children:e.answer})})}),r.flatMap((t,n)=>{let i=n===r.length-1,a=i?g.slice(0,o):g;return[(0,w.jsx)(_,{message:`q${n}`,startsTurn:!0,children:(0,w.jsx)(l,{from:`user`,children:(0,w.jsx)(m,{children:t})})},`q${n}`),(0,w.jsx)(_,{message:`a${n}`,children:(0,w.jsxs)(l,{from:`agent`,streaming:i&&d,children:[(0,w.jsx)(m,{children:a===``?(0,w.jsx)(h,{active:i&&d,children:e.thinking}):a.split(`
`).map((e,t)=>(0,w.jsx)(`p`,{children:e},t))}),(0,w.jsx)(u,{children:(0,w.jsx)(f,{})})]})},`a${n}`)]})]})})}var A=Array.from({length:280},(e,t)=>new Date(2026,11,24-t)).filter(e=>e.getDay()%6!=0).map(e=>e.getTime()),j=e=>18+e*37%23,M=(0,C.memo)(function({day:e}){let n=s(E),r=j(e);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(_,{message:`date-${e}`,children:(0,w.jsx)(b,{line:!0,children:(0,w.jsx)(t,{at:A[e]??0,size:`small`})})}),(0,w.jsx)(_,{message:`ask-${e}`,startsTurn:!0,children:(0,w.jsx)(l,{from:`user`,children:(0,w.jsx)(m,{children:n.ask})})}),(0,w.jsx)(_,{message:`report-${e}`,children:(0,w.jsx)(l,{from:`agent`,children:(0,w.jsxs)(m,{children:[(0,w.jsx)(`p`,{children:n.report(r,r-j(e+1))}),(0,w.jsx)(`p`,{children:n.remarks[e%n.remarks.length]})]})})})]})});function N(){let e=s(E),[t,n]=(0,C.useState)(14),[r,i]=(0,C.useState)(!1),a=(0,C.useRef)(void 0),c=(0,C.useRef)(null);(0,C.useEffect)(()=>()=>window.clearTimeout(a.current),[]);let l=()=>{i(!0),a.current=window.setTimeout(()=>{n(e=>Math.min(A.length,e+14)),i(!1)},700)};return(0,w.jsxs)(`div`,{style:{...D,height:560},children:[(0,w.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--group-gap)`,padding:`var(--space-4)`},children:[(0,w.jsx)(p,{tone:`quiet`,size:`small`,leading:(0,w.jsx)(o,{icon:S}),onClick:()=>c.current?.scrollToMessage(`ask-5`),children:e.lastWeek}),(0,w.jsx)(p,{tone:`quiet`,size:`small`,leading:(0,w.jsx)(o,{icon:S}),onClick:()=>c.current?.scrollToMessage(`ask-${t-1}`),children:e.first})]}),(0,w.jsx)(y,{actionsRef:c,loadingEarlier:r,onLoadEarlier:t<A.length?l:void 0,children:Array.from({length:t},(e,n)=>t-1-n).map(e=>(0,w.jsx)(M,{day:e},e))})]})}function P(){let e=s(E),t=(0,C.useRef)(null);return(0,w.jsxs)(`div`,{style:{...D,height:420},children:[(0,w.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,padding:`var(--space-4) var(--space-8)`,borderBottom:`1px solid var(--color-border)`},children:[(0,w.jsx)(`strong`,{children:e.room}),(0,w.jsx)(v,{thread:t,tooltipAlign:`end`,questions:[{message:`ask-0`,text:e.seats,heading:e.yesterday},{message:`ask-1`,text:e.buying},{message:`ask-2`,text:e.approval,heading:e.today},{message:`ask-3`,text:e.ready}]})]}),(0,w.jsxs)(y,{actionsRef:t,children:[(0,w.jsx)(_,{message:`yesterday`,children:(0,w.jsx)(b,{line:!0,children:e.yesterday})}),(0,w.jsx)(_,{message:`ask-0`,startsTurn:!0,children:(0,w.jsx)(l,{from:`user`,children:(0,w.jsx)(m,{children:e.seats})})}),(0,w.jsx)(_,{message:`reply-0`,children:(0,w.jsx)(l,{from:`agent`,children:(0,w.jsx)(m,{children:e.seatsReply})})}),(0,w.jsx)(_,{message:`ask-1`,startsTurn:!0,children:(0,w.jsx)(l,{from:`user`,children:(0,w.jsx)(m,{children:e.buying})})}),(0,w.jsx)(_,{message:`reply-1`,children:(0,w.jsx)(l,{from:`agent`,children:(0,w.jsx)(m,{children:e.buyingReply})})}),(0,w.jsx)(_,{message:`today`,children:(0,w.jsx)(b,{line:!0,children:e.today})}),(0,w.jsx)(_,{message:`ask-2`,startsTurn:!0,children:(0,w.jsx)(l,{from:`user`,children:(0,w.jsx)(m,{children:e.approval})})}),(0,w.jsx)(_,{message:`reply-2`,children:(0,w.jsx)(l,{from:`agent`,children:(0,w.jsx)(m,{children:e.approvalReply})})}),(0,w.jsx)(_,{message:`ask-3`,startsTurn:!0,children:(0,w.jsx)(l,{from:`user`,children:(0,w.jsx)(m,{children:e.ready})})}),(0,w.jsx)(_,{message:`reply-3`,children:(0,w.jsx)(l,{from:`agent`,children:(0,w.jsx)(m,{children:e.readyReply})})})]})]})}function F(){let e=s(E);return(0,w.jsxs)(g,{children:[(0,w.jsx)(c,{id:`basic`,code:{ja:`import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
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
}`,key:`chat-thread.code.basic`},needs:{parts:[`message`],packages:[]},title:e.basic,flush:!0,of:O}),(0,w.jsx)(c,{id:`from-question-to-answer`,code:{ja:`import { useEffect, useState } from "react";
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
}`,key:`chat-thread.code.from-question-to-answer`},needs:{parts:[`composer`,`message`,`shimmer-text`],packages:[]},title:e.live,note:e.liveNote,flush:!0,of:k}),(0,w.jsx)(c,{id:`long-conversation`,code:{ja:`import { CornerLeftUp } from "lucide-react";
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
}`,key:`chat-thread.code.long-conversation`},needs:{parts:[`date-label`,`marker`,`message`],packages:[]},title:e.long,note:e.longNote,flush:!0,of:N}),(0,w.jsx)(c,{id:`jump-to-question`,code:{ja:`import { useRef } from "react";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
  ChatThreadQuestions,
} from "./ui/chat-thread";
import { Marker } from "./ui/marker";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function JumpToQuestion() {
  const thread = useRef<ChatThreadActions>(null);
  return (
    <div style={{ ...frame, height: 420 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "var(--space-4) var(--space-8)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <strong>会議室の準備</strong>
        <ChatThreadQuestions
          thread={thread}
          tooltipAlign="end"
          questions={[
            {
              message: "ask-0",
              text: "3階の空き部屋には何人入れますか？",
              heading: "昨日",
            },
            {
              message: "ask-1",
              text: "モニターとカメラ、ホワイトボードを置きたいです。今月の予算で買えるのが2つまでだとしたら、どれを先に買って、どれを春まで待てばいいですか？",
            },
            {
              message: "ask-2",
              text: "購入の承認は誰にもらえばいいですか？",
              heading: "今日",
            },
            { message: "ask-3", text: "いつから使えそうですか？" },
          ]}
        />
      </div>
      <ChatThread actionsRef={thread}>
        <ChatThreadItem message="yesterday">
          <Marker line>昨日</Marker>
        </ChatThreadItem>
        <ChatThreadItem message="ask-0" startsTurn>
          <Message from="user">
            <MessageContent>3階の空き部屋には何人入れますか？</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-0">
          <Message from="agent">
            <MessageContent>
              机を囲むなら8人、棚を置かなければ12人まで入れます。広さは4.2m×5.6mで、ドアは外開きです。
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="ask-1" startsTurn>
          <Message from="user">
            <MessageContent>
              モニターとカメラ、ホワイトボードを置きたいです。今月の予算で買えるのが2つまでだとしたら、どれを先に買って、どれを春まで待てばいいですか？
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-1">
          <Message from="agent">
            <MessageContent>
              先にモニターとカメラを買うのがおすすめです。会議の半分には、社外や在宅の参加者がいます。ホワイトボードは、倉庫にあるキャスター付きのものをしばらく使えます。
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="today">
          <Marker line>今日</Marker>
        </ChatThreadItem>
        <ChatThreadItem message="ask-2" startsTurn>
          <Message from="user">
            <MessageContent>
              購入の承認は誰にもらえばいいですか？
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-2">
          <Message from="agent">
            <MessageContent>
              10万円を超えるので、部長の承認が必要です。申請書に見積書を添えておくと、確認が一度で済みます。
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="ask-3" startsTurn>
          <Message from="user">
            <MessageContent>いつから使えそうですか？</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-3">
          <Message from="agent">
            <MessageContent>
              1月20日ごろの見込みです。納品までに10日、設置に半日かかります。
            </MessageContent>
          </Message>
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`,zh:`import { useRef } from "react";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
  ChatThreadQuestions,
} from "./ui/chat-thread";
import { Marker } from "./ui/marker";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function JumpToQuestion() {
  const thread = useRef<ChatThreadActions>(null);
  return (
    <div style={{ ...frame, height: 420 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "var(--space-4) var(--space-8)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <strong>布置会议室</strong>
        <ChatThreadQuestions
          thread={thread}
          tooltipAlign="end"
          questions={[
            {
              message: "ask-0",
              text: "三楼那间空房间能坐多少人？",
              heading: "昨天",
            },
            {
              message: "ask-1",
              text: "想放显示屏、摄像头和白板。如果这个月的预算只够买两样，应该先买哪两样，哪样可以等到开春再说？",
            },
            { message: "ask-2", text: "采购要找谁审批？", heading: "今天" },
            { message: "ask-3", text: "大概什么时候能用上？" },
          ]}
        />
      </div>
      <ChatThread actionsRef={thread}>
        <ChatThreadItem message="yesterday">
          <Marker line>昨天</Marker>
        </ChatThreadItem>
        <ChatThreadItem message="ask-0" startsTurn>
          <Message from="user">
            <MessageContent>三楼那间空房间能坐多少人？</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-0">
          <Message from="agent">
            <MessageContent>
              围着桌子坐能坐 8 人，不放柜子的话能坐 12 人。房间长 5.6 米、宽 4.2
              米，门朝外开。
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="ask-1" startsTurn>
          <Message from="user">
            <MessageContent>
              想放显示屏、摄像头和白板。如果这个月的预算只够买两样，应该先买哪两样，哪样可以等到开春再说？
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-1">
          <Message from="agent">
            <MessageContent>
              建议先买显示屏和摄像头，因为有一半的会议都有人远程参加。白板可以先用仓库里那块带轮子的，目前没人在用。
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="today">
          <Marker line>今天</Marker>
        </ChatThreadItem>
        <ChatThreadItem message="ask-2" startsTurn>
          <Message from="user">
            <MessageContent>采购要找谁审批？</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-2">
          <Message from="agent">
            <MessageContent>
              金额超过 5,000
              元，需要部门负责人审批。申请时附上报价单，一次就能审完。
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="ask-3" startsTurn>
          <Message from="user">
            <MessageContent>大概什么时候能用上？</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-3">
          <Message from="agent">
            <MessageContent>
              预计 1 月 20 日前后。送货要 10 天，安装半天就够了。
            </MessageContent>
          </Message>
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`,en:`import { useRef } from "react";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
  ChatThreadQuestions,
} from "./ui/chat-thread";
import { Marker } from "./ui/marker";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function JumpToQuestion() {
  const thread = useRef<ChatThreadActions>(null);
  return (
    <div style={{ ...frame, height: 420 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "var(--space-4) var(--space-8)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <strong>Meeting room setup</strong>
        <ChatThreadQuestions
          thread={thread}
          tooltipAlign="end"
          questions={[
            {
              message: "ask-0",
              text: "How many people fit in the empty room on the third floor?",
              heading: "Yesterday",
            },
            {
              message: "ask-1",
              text: "We’d like a screen, a camera, and a whiteboard in there. If this month’s budget only covers two of them, which should we buy first, and what can wait until spring?",
            },
            {
              message: "ask-2",
              text: "Who needs to approve the order?",
              heading: "Today",
            },
            { message: "ask-3", text: "When could we start using the room?" },
          ]}
        />
      </div>
      <ChatThread actionsRef={thread}>
        <ChatThreadItem message="yesterday">
          <Marker line>Yesterday</Marker>
        </ChatThreadItem>
        <ChatThreadItem message="ask-0" startsTurn>
          <Message from="user">
            <MessageContent>
              How many people fit in the empty room on the third floor?
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-0">
          <Message from="agent">
            <MessageContent>
              Eight around a table, or twelve without the cabinet. The room is
              14 by 18 feet, and the door opens outward.
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="ask-1" startsTurn>
          <Message from="user">
            <MessageContent>
              We’d like a screen, a camera, and a whiteboard in there. If this
              month’s budget only covers two of them, which should we buy first,
              and what can wait until spring?
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-1">
          <Message from="agent">
            <MessageContent>
              Start with the screen and the camera, since half of your meetings
              have someone joining remotely. For now, you can use the whiteboard
              on wheels that’s in storage.
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="today">
          <Marker line>Today</Marker>
        </ChatThreadItem>
        <ChatThreadItem message="ask-2" startsTurn>
          <Message from="user">
            <MessageContent>Who needs to approve the order?</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-2">
          <Message from="agent">
            <MessageContent>
              Your department head, because it’s over $1,000. Attach the quote
              to the request so it only needs one review.
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="ask-3" startsTurn>
          <Message from="user">
            <MessageContent>When could we start using the room?</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-3">
          <Message from="agent">
            <MessageContent>
              Around January 20. Delivery takes ten days, and installation takes
              half a day.
            </MessageContent>
          </Message>
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`,key:`chat-thread.code.jump-to-question`},needs:{parts:[`marker`,`message`],packages:[]},title:e.questions,note:e.questionsNote,flush:!0,of:P})]})}export{F as default,T as meta,E as texts};