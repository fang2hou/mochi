import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./bookmark-CCLcbPPD.js";import{Al as n,Au as r,Cr as i,Id as a,Ji as o,U as s,Ul as c,ad as l,b as u,bd as d,dn as f,fn as p,mn as m,qi as h,x as g,y as _}from"./index-CvS4EB5i.js";import{t as v}from"./user-round-DBaYhvbq.js";import{n as y,t as b}from"./marker-D4kCz6Xv.js";import{i as x,n as S}from"./toast-CDYozvYP.js";var C=e(a(),1),w=r(),T={title:{ja:`チャットマーカー`,zh:`对话分隔条`,en:`Chat marker`},group:`conversation`},E=o({ja:{basic:`基本`,busy:`作業中`,action:`ボタン付き`,notes:`アイコンとスピナー`,notesNote:`会話の途中に、日時や出来事、区切り線を1行で挟みます。`,busyNote:`working の間はシマーが表示され、スクリーンリーダーにも伝わります。`,read:`ファイルを3つ読みました`,joined:`佐藤さんがこの会話に加わりました`,working:`予定表を確認しています`,condensing:`これまでの会話を要約しています`,stopped:`回答を途中で停止しました`,again:`再試行`,lines:`日付と区切り`,unread:`ここから未読`,saved:`ここまで保存しました`,scene:`会話内での表示`,question:`会議室を金曜日の14時から取れますか？`,checking:`会議室の空きを確認しています`,checked:`会議室の空きを確認しました`,answer:`大会議室は埋まっていますが、2階の会議室なら14時から16時まで空いています。`,tones:`トーン`,moved:`会議が木曜日に変更されました`,limit:`本日の回答は残り3回です`,lost:`カレンダーとの接続が切れました`,summed:`これまでの会話を要約しました`,checkpoint:`チェックポイント`,name:`表を部署別に直す前`,returned:`「表を部署別に直す前」に戻りました`,undo:`元に戻す`,ask1:`10月から12月までの売上を表にまとめてもらえますか？`,answer1:`月ごとの売上を1つの表にまとめました。12月がいちばん多く、10月より14%増えています。`,ask2:`部署別に分けた表に直してもらえますか？`,answer2:`部署別の表に直しました。伸びているのは営業一部で、増えた分の半分以上を占めています。`,goBack:`前の時点に戻す`,goBackNote:`確認ダイアログを出さずにすぐ戻し、あとから元に戻せるようにします。`},zh:{basic:`基本用法`,busy:`进行中`,action:`带按钮`,notes:`图标与加载指示器`,notesNote:`穿插在对话中间的状态、事件或日期提示，不属于任何一方的发言。`,busyNote:`加上 working 后文字带扫光动效，并向屏幕阅读器播报进度。`,read:`已阅读 3 个文件`,joined:`林晓雯加入了对话`,working:`正在查看日程表`,condensing:`正在整理之前的对话`,stopped:`回答已停止`,again:`重新回答`,lines:`日期与分割线`,unread:`以下为未读消息`,saved:`以上消息已保存`,scene:`嵌入对话流`,question:`周五下午两点有空的会议室吗？`,checking:`正在查看会议室的空闲时间`,checked:`已查看会议室的空闲时间`,answer:`大会议室已经有人订了，二楼会议室下午两点到四点空着。`,tones:`色调`,moved:`会议已改到周四`,limit:`今天还剩 3 次回复`,lost:`日历连接已断开`,summed:`已总结以上对话`,checkpoint:`检查点`,name:`表格改成按部门统计之前`,returned:`已回到“表格改成按部门统计之前”`,undo:`撤销`,ask1:`把 10 月到 12 月的销售额列成表格。`,answer1:`每个月的销售额都放进了一张表里。12 月最高，比 10 月增加了 14%。`,ask2:`能改成按部门统计的表吗？`,answer2:`已按部门拆分。增长主要来自销售一部，贡献了一半以上的增量。`,goBack:`回退到检查点`,goBackNote:`点击后立即回退，不弹确认框，可在弹出的 Toast 里撤销。`},en:{basic:`Basic`,busy:`Working state`,action:`With action`,notes:`With icon`,notesNote:`Use Marker for events, timestamps, and dividers in a thread that aren’t messages from either side.`,busyNote:`Active markers show a shimmer and announce status updates to screen readers.`,read:`Read 3 files`,joined:`Emma joined the conversation`,working:`Checking calendar`,condensing:`Summarizing conversation so far`,stopped:`Response stopped`,again:`Try again`,lines:`Dividers and timestamps`,unread:`Unread`,saved:`Saved`,scene:`In a chat thread`,question:`Is a conference room free Friday at 2:00 PM?`,checking:`Checking conference rooms`,checked:`Checked conference rooms`,answer:`The large room is booked, but the second-floor room is open from 2:00 to 4:00 PM.`,tones:`Tones`,moved:`Meeting moved to Thursday`,limit:`3 replies left today`,lost:`Calendar connection lost`,summed:`Summarized conversation so far`,checkpoint:`Checkpoint`,name:`Before the table was split by department`,returned:`Restored to before the table was split by department`,undo:`Undo`,ask1:`Put October to December sales into a table.`,answer1:`Here are the monthly sales in one table. December was the best month, up 14% from October.`,ask2:`Now break that out by department.`,answer2:`Here’s the breakdown by department. Sales team 1 drove more than half of the growth.`,goBack:`Restoring a checkpoint`,goBackNote:`Clicking Restore rolls back immediately without a confirmation dialog and offers an Undo button.`}},`marker.texts`);function D(){let e=h(E);return(0,w.jsx)(y,{icon:d,children:e.read})}function O(){let e=h(E);return(0,w.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`},children:[(0,w.jsx)(y,{icon:v,children:e.joined}),(0,w.jsx)(y,{leading:(0,w.jsx)(i,{}),role:`status`,children:e.condensing})]})}function k(){let e=h(E);return(0,w.jsxs)(g,{by:`tone`,wide:!0,children:[(0,w.jsx)(y,{tone:`neutral`,children:e.stopped}),(0,w.jsx)(y,{tone:`info`,children:e.moved}),(0,w.jsx)(y,{tone:`success`,children:e.checked}),(0,w.jsx)(y,{tone:`warning`,children:e.limit}),(0,w.jsx)(y,{tone:`danger`,children:e.lost}),(0,w.jsx)(y,{tone:`ai`,children:e.summed})]})}function A(){let e=h(E);return(0,w.jsx)(y,{working:!0,children:e.working})}function j(){let e=h(E);return(0,w.jsx)(y,{tone:`neutral`,action:(0,w.jsx)(c,{tone:`quiet`,size:`tiny`,leading:(0,w.jsx)(n,{icon:l,size:14}),children:e.again}),children:e.stopped})}function M(){let e=h(E);return(0,w.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:560},children:[(0,w.jsx)(y,{line:!0,children:(0,w.jsx)(s,{at:new Date(2026,11,24).getTime(),size:`small`})}),(0,w.jsx)(y,{line:!0,children:e.unread}),(0,w.jsx)(y,{line:!0,icon:t,children:e.saved})]})}function N(){let e=h(E),[t,r]=(0,C.useState)(0),[i,a]=(0,C.useState)(!0);return(0,C.useEffect)(()=>{let e=window.setTimeout(()=>a(!1),4200);return()=>window.clearTimeout(e)},[t]),(0,w.jsxs)(f,{style:{width:560},children:[(0,w.jsx)(y,{line:!0,children:(0,w.jsx)(s,{at:new Date(2026,11,24).getTime(),size:`small`})}),(0,w.jsx)(p,{from:`user`,children:(0,w.jsx)(m,{children:e.question})}),(0,w.jsx)(y,{working:i,tone:i?void 0:`success`,action:i?void 0:(0,w.jsx)(c,{tone:`quiet`,size:`tiny`,leading:(0,w.jsx)(n,{icon:l,size:14}),onClick:()=>{a(!0),r(t+1)},children:e.again}),children:i?e.checking:e.checked}),!i&&(0,w.jsx)(p,{from:`agent`,children:(0,w.jsx)(m,{children:e.answer})})]})}function P(){let e=h(E);return(0,w.jsx)(b,{name:e.name,at:`14:32`,onReturn:()=>console.log(`14:32`)})}function F(){return(0,w.jsx)(S,{children:(0,w.jsx)(I,{})})}function I(){let e=h(E),t=x(),[n,r]=(0,C.useState)(!1);return(0,w.jsxs)(f,{style:{width:640},children:[(0,w.jsx)(p,{from:`user`,children:(0,w.jsx)(m,{children:e.ask1})}),(0,w.jsx)(p,{from:`agent`,children:(0,w.jsx)(m,{children:e.answer1})}),(0,w.jsx)(b,{name:e.name,at:`14:32`,onReturn:n?void 0:()=>{r(!0);let n=t.add({description:e.returned,actionProps:{children:e.undo,onClick:()=>{t.close(n),r(!1)}}})}}),!n&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(p,{from:`user`,children:(0,w.jsx)(m,{children:e.ask2})}),(0,w.jsx)(p,{from:`agent`,children:(0,w.jsx)(m,{children:e.answer2})})]})]})}function L(){let e=h(E);return(0,w.jsxs)(u,{children:[(0,w.jsx)(_,{id:`basic`,code:{ja:`import { FileText } from "lucide-react";
import { Marker } from "./ui/marker";

export function Basic() {
  return <Marker icon={FileText}>ファイルを3つ読みました</Marker>;
}`,zh:`import { FileText } from "lucide-react";
import { Marker } from "./ui/marker";

export function Basic() {
  return <Marker icon={FileText}>已阅读 3 个文件</Marker>;
}`,en:`import { FileText } from "lucide-react";
import { Marker } from "./ui/marker";

export function Basic() {
  return <Marker icon={FileText}>Read 3 files</Marker>;
}`,key:`marker.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.notesNote,of:D}),(0,w.jsx)(_,{id:`with-icon`,code:{ja:`import { UserRound } from "lucide-react";
import { Marker } from "./ui/marker";
import { Spinner } from "./ui/spinner";

export function WithIcon() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)" }}>
      <Marker icon={UserRound}>佐藤さんがこの会話に加わりました</Marker>
      <Marker leading={<Spinner />} role="status">
        これまでの会話を要約しています
      </Marker>
    </div>
  );
}`,zh:`import { UserRound } from "lucide-react";
import { Marker } from "./ui/marker";
import { Spinner } from "./ui/spinner";

export function WithIcon() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)" }}>
      <Marker icon={UserRound}>林晓雯加入了对话</Marker>
      <Marker leading={<Spinner />} role="status">
        正在整理之前的对话
      </Marker>
    </div>
  );
}`,en:`import { UserRound } from "lucide-react";
import { Marker } from "./ui/marker";
import { Spinner } from "./ui/spinner";

export function WithIcon() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)" }}>
      <Marker icon={UserRound}>Emma joined the conversation</Marker>
      <Marker leading={<Spinner />} role="status">
        Summarizing conversation so far
      </Marker>
    </div>
  );
}`,key:`marker.code.with-icon`},needs:{parts:[`spinner`],packages:[]},title:e.notes,of:O}),(0,w.jsx)(_,{id:`tones`,code:{ja:`import { Marker } from "./ui/marker";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Marker tone="neutral">回答を途中で停止しました</Marker>
      <Marker tone="info">会議が木曜日に変更されました</Marker>
      <Marker tone="success">会議室の空きを確認しました</Marker>
      <Marker tone="warning">本日の回答は残り3回です</Marker>
      <Marker tone="danger">カレンダーとの接続が切れました</Marker>
      <Marker tone="ai">これまでの会話を要約しました</Marker>
    </div>
  );
}`,zh:`import { Marker } from "./ui/marker";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Marker tone="neutral">回答已停止</Marker>
      <Marker tone="info">会议已改到周四</Marker>
      <Marker tone="success">已查看会议室的空闲时间</Marker>
      <Marker tone="warning">今天还剩 3 次回复</Marker>
      <Marker tone="danger">日历连接已断开</Marker>
      <Marker tone="ai">已总结以上对话</Marker>
    </div>
  );
}`,en:`import { Marker } from "./ui/marker";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Marker tone="neutral">Response stopped</Marker>
      <Marker tone="info">Meeting moved to Thursday</Marker>
      <Marker tone="success">Checked conference rooms</Marker>
      <Marker tone="warning">3 replies left today</Marker>
      <Marker tone="danger">Calendar connection lost</Marker>
      <Marker tone="ai">Summarized conversation so far</Marker>
    </div>
  );
}`,key:`marker.code.tones`},needs:{parts:[],packages:[]},title:e.tones,of:k}),(0,w.jsx)(_,{id:`working`,code:{ja:`import { Marker } from "./ui/marker";

export function Working() {
  return <Marker working>予定表を確認しています</Marker>;
}`,zh:`import { Marker } from "./ui/marker";

export function Working() {
  return <Marker working>正在查看日程表</Marker>;
}`,en:`import { Marker } from "./ui/marker";

export function Working() {
  return <Marker working>Checking calendar</Marker>;
}`,key:`marker.code.working`},needs:{parts:[],packages:[]},title:e.busy,note:e.busyNote,of:A}),(0,w.jsx)(_,{id:`with-action`,code:{ja:`import { RotateCw } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";

export function WithAction() {
  return (
    <Marker
      tone="neutral"
      action={
        <Button
          tone="quiet"
          size="tiny"
          leading={<Icon icon={RotateCw} size={14} />}
        >
          再試行
        </Button>
      }
    >
      回答を途中で停止しました
    </Marker>
  );
}`,zh:`import { RotateCw } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";

export function WithAction() {
  return (
    <Marker
      tone="neutral"
      action={
        <Button
          tone="quiet"
          size="tiny"
          leading={<Icon icon={RotateCw} size={14} />}
        >
          重新回答
        </Button>
      }
    >
      回答已停止
    </Marker>
  );
}`,en:`import { RotateCw } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";

export function WithAction() {
  return (
    <Marker
      tone="neutral"
      action={
        <Button
          tone="quiet"
          size="tiny"
          leading={<Icon icon={RotateCw} size={14} />}
        >
          Try again
        </Button>
      }
    >
      Response stopped
    </Marker>
  );
}`,key:`marker.code.with-action`},needs:{parts:[],packages:[]},title:e.action,of:j}),(0,w.jsx)(_,{id:`lines`,code:{ja:`import { Bookmark } from "lucide-react";
import { DateLabel } from "./ui/date-label";
import { Marker } from "./ui/marker";

export function Lines() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 560 }}>
      <Marker line>
        <DateLabel at={new Date(2026, 11, 24).getTime()} size="small" />
      </Marker>
      <Marker line>ここから未読</Marker>
      <Marker line icon={Bookmark}>
        ここまで保存しました
      </Marker>
    </div>
  );
}`,zh:`import { Bookmark } from "lucide-react";
import { DateLabel } from "./ui/date-label";
import { Marker } from "./ui/marker";

export function Lines() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 560 }}>
      <Marker line>
        <DateLabel at={new Date(2026, 11, 24).getTime()} size="small" />
      </Marker>
      <Marker line>以下为未读消息</Marker>
      <Marker line icon={Bookmark}>
        以上消息已保存
      </Marker>
    </div>
  );
}`,en:`import { Bookmark } from "lucide-react";
import { DateLabel } from "./ui/date-label";
import { Marker } from "./ui/marker";

export function Lines() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 560 }}>
      <Marker line>
        <DateLabel at={new Date(2026, 11, 24).getTime()} size="small" />
      </Marker>
      <Marker line>Unread</Marker>
      <Marker line icon={Bookmark}>
        Saved
      </Marker>
    </div>
  );
}`,key:`marker.code.lines`},needs:{parts:[`date-label`],packages:[]},title:e.lines,of:M}),(0,w.jsx)(_,{id:`return-point`,code:{ja:`import { Checkpoint } from "./ui/marker";

export function ReturnPoint() {
  return (
    <Checkpoint
      name="表を部署別に直す前"
      at="14:32"
      onReturn={() => console.log("14:32")}
    />
  );
}`,zh:`import { Checkpoint } from "./ui/marker";

export function ReturnPoint() {
  return (
    <Checkpoint
      name="表格改成按部门统计之前"
      at="14:32"
      onReturn={() => console.log("14:32")}
    />
  );
}`,en:`import { Checkpoint } from "./ui/marker";

export function ReturnPoint() {
  return (
    <Checkpoint
      name="Before the table was split by department"
      at="14:32"
      onReturn={() => console.log("14:32")}
    />
  );
}`,key:`marker.code.return-point`},needs:{parts:[],packages:[]},title:e.checkpoint,of:P}),(0,w.jsx)(_,{id:`in-a-conversation`,code:{ja:`import { RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { DateLabel } from "./ui/date-label";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";

export function InAConversation() {
  const [round, setRound] = useState(0);
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setChecking(false), 4200);
    return () => window.clearTimeout(timer);
  }, [round]);
  return (
    <Conversation style={{ width: 560 }}>
      <Marker line>
        <DateLabel at={new Date(2026, 11, 24).getTime()} size="small" />
      </Marker>
      <Message from="user">
        <MessageContent>会議室を金曜日の14時から取れますか？</MessageContent>
      </Message>
      <Marker
        working={checking}
        tone={checking ? undefined : "success"}
        action={
          checking ? undefined : (
            <Button
              tone="quiet"
              size="tiny"
              leading={<Icon icon={RotateCw} size={14} />}
              onClick={() => {
                setChecking(true);
                setRound(round + 1);
              }}
            >
              再試行
            </Button>
          )
        }
      >
        {checking
          ? "会議室の空きを確認しています"
          : "会議室の空きを確認しました"}
      </Marker>
      {!checking && (
        <Message from="agent">
          <MessageContent>
            大会議室は埋まっていますが、2階の会議室なら14時から16時まで空いています。
          </MessageContent>
        </Message>
      )}
    </Conversation>
  );
}`,zh:`import { RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { DateLabel } from "./ui/date-label";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";

export function InAConversation() {
  const [round, setRound] = useState(0);
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setChecking(false), 4200);
    return () => window.clearTimeout(timer);
  }, [round]);
  return (
    <Conversation style={{ width: 560 }}>
      <Marker line>
        <DateLabel at={new Date(2026, 11, 24).getTime()} size="small" />
      </Marker>
      <Message from="user">
        <MessageContent>周五下午两点有空的会议室吗？</MessageContent>
      </Message>
      <Marker
        working={checking}
        tone={checking ? undefined : "success"}
        action={
          checking ? undefined : (
            <Button
              tone="quiet"
              size="tiny"
              leading={<Icon icon={RotateCw} size={14} />}
              onClick={() => {
                setChecking(true);
                setRound(round + 1);
              }}
            >
              重新回答
            </Button>
          )
        }
      >
        {checking ? "正在查看会议室的空闲时间" : "已查看会议室的空闲时间"}
      </Marker>
      {!checking && (
        <Message from="agent">
          <MessageContent>
            大会议室已经有人订了，二楼会议室下午两点到四点空着。
          </MessageContent>
        </Message>
      )}
    </Conversation>
  );
}`,en:`import { RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { DateLabel } from "./ui/date-label";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";

export function InAConversation() {
  const [round, setRound] = useState(0);
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setChecking(false), 4200);
    return () => window.clearTimeout(timer);
  }, [round]);
  return (
    <Conversation style={{ width: 560 }}>
      <Marker line>
        <DateLabel at={new Date(2026, 11, 24).getTime()} size="small" />
      </Marker>
      <Message from="user">
        <MessageContent>
          Is a conference room free Friday at 2:00 PM?
        </MessageContent>
      </Message>
      <Marker
        working={checking}
        tone={checking ? undefined : "success"}
        action={
          checking ? undefined : (
            <Button
              tone="quiet"
              size="tiny"
              leading={<Icon icon={RotateCw} size={14} />}
              onClick={() => {
                setChecking(true);
                setRound(round + 1);
              }}
            >
              Try again
            </Button>
          )
        }
      >
        {checking ? "Checking conference rooms" : "Checked conference rooms"}
      </Marker>
      {!checking && (
        <Message from="agent">
          <MessageContent>
            The large room is booked, but the second-floor room is open from
            2:00 to 4:00 PM.
          </MessageContent>
        </Message>
      )}
    </Conversation>
  );
}`,key:`marker.code.in-a-conversation`},needs:{parts:[`date-label`,`message`],packages:[]},title:e.scene,of:N}),(0,w.jsx)(_,{id:`going-back`,code:{ja:`import { useState } from "react";
import { Checkpoint } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";
import { ToastProvider, useToast } from "./ui/toast";

export function GoingBack() {
  return (
    <ToastProvider>
      <Turns />
    </ToastProvider>
  );
}

function Turns() {
  const toast = useToast();
  const [returned, setReturned] = useState(false);
  const goBack = () => {
    setReturned(true);
    const id = toast.add({
      description: "「表を部署別に直す前」に戻りました",
      actionProps: {
        children: "元に戻す",
        onClick: () => {
          toast.close(id);
          setReturned(false);
        },
      },
    });
  };
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <MessageContent>
          10月から12月までの売上を表にまとめてもらえますか？
        </MessageContent>
      </Message>
      <Message from="agent">
        <MessageContent>
          月ごとの売上を1つの表にまとめました。12月がいちばん多く、10月より14%増えています。
        </MessageContent>
      </Message>
      <Checkpoint
        name="表を部署別に直す前"
        at="14:32"
        onReturn={returned ? undefined : goBack}
      />
      {!returned && (
        <>
          <Message from="user">
            <MessageContent>
              部署別に分けた表に直してもらえますか？
            </MessageContent>
          </Message>
          <Message from="agent">
            <MessageContent>
              部署別の表に直しました。伸びているのは営業一部で、増えた分の半分以上を占めています。
            </MessageContent>
          </Message>
        </>
      )}
    </Conversation>
  );
}`,zh:`import { useState } from "react";
import { Checkpoint } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";
import { ToastProvider, useToast } from "./ui/toast";

export function GoingBack() {
  return (
    <ToastProvider>
      <Turns />
    </ToastProvider>
  );
}

function Turns() {
  const toast = useToast();
  const [returned, setReturned] = useState(false);
  const goBack = () => {
    setReturned(true);
    const id = toast.add({
      description: "已回到“表格改成按部门统计之前”",
      actionProps: {
        children: "撤销",
        onClick: () => {
          toast.close(id);
          setReturned(false);
        },
      },
    });
  };
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <MessageContent>把 10 月到 12 月的销售额列成表格。</MessageContent>
      </Message>
      <Message from="agent">
        <MessageContent>
          每个月的销售额都放进了一张表里。12 月最高，比 10 月增加了 14%。
        </MessageContent>
      </Message>
      <Checkpoint
        name="表格改成按部门统计之前"
        at="14:32"
        onReturn={returned ? undefined : goBack}
      />
      {!returned && (
        <>
          <Message from="user">
            <MessageContent>能改成按部门统计的表吗？</MessageContent>
          </Message>
          <Message from="agent">
            <MessageContent>
              已按部门拆分。增长主要来自销售一部，贡献了一半以上的增量。
            </MessageContent>
          </Message>
        </>
      )}
    </Conversation>
  );
}`,en:`import { useState } from "react";
import { Checkpoint } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";
import { ToastProvider, useToast } from "./ui/toast";

export function GoingBack() {
  return (
    <ToastProvider>
      <Turns />
    </ToastProvider>
  );
}

function Turns() {
  const toast = useToast();
  const [returned, setReturned] = useState(false);
  const goBack = () => {
    setReturned(true);
    const id = toast.add({
      description: "Restored to before the table was split by department",
      actionProps: {
        children: "Undo",
        onClick: () => {
          toast.close(id);
          setReturned(false);
        },
      },
    });
  };
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <MessageContent>
          Put October to December sales into a table.
        </MessageContent>
      </Message>
      <Message from="agent">
        <MessageContent>
          Here are the monthly sales in one table. December was the best month,
          up 14% from October.
        </MessageContent>
      </Message>
      <Checkpoint
        name="Before the table was split by department"
        at="14:32"
        onReturn={returned ? undefined : goBack}
      />
      {!returned && (
        <>
          <Message from="user">
            <MessageContent>Now break that out by department.</MessageContent>
          </Message>
          <Message from="agent">
            <MessageContent>
              Here’s the breakdown by department. Sales team 1 drove more than
              half of the growth.
            </MessageContent>
          </Message>
        </>
      )}
    </Conversation>
  );
}`,key:`marker.code.going-back`},needs:{parts:[`message`,`toast`],packages:[]},title:e.goBack,note:e.goBackNote,of:F})]})}export{L as default,T as meta,E as texts};