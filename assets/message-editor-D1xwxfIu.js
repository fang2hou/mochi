import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Id as n,Ji as r,b as i,dn as a,fn as o,mn as s,qi as c,y as l}from"./index-CdqvBSHy.js";import{r as u,t as d}from"./message-editor-Rmvum-Eg.js";var f=e(n(),1),p=t(),m={title:{ja:`メッセージ編集`,zh:`消息编辑`,en:`Message editor`},group:`conversation`},h=r({ja:{basic:`インライン編集`,basicNote:`Enter で再送信、Esc でキャンセルします。`,versions:`バージョンの切り替え`,scene:`編集して再送信`,sceneNote:`前のバージョンと、そのときの回答にも戻れます。`,first:`出張の費用を教えてください。`,firstAnswer:`交通費と宿泊費は、実費を支給します。`,second:`出張の宿泊費に上限はありますか？`,secondAnswer:`はい。1泊につき12,000円までです。`,other:`編集したメッセージへの回答がここに表示されます。`},zh:{basic:`消息编辑`,basicNote:`点击编辑按钮即可修改，按 Enter 发送，Esc 取消。`,versions:`切换版本`,scene:`编辑后重新发送`,sceneNote:`重新发送后仍可切换回之前的版本，查看当时的回复。`,first:`出差费用怎么报销？`,firstAnswer:`交通费和住宿费按实际金额报销。`,second:`出差住宿有金额上限吗？`,secondAnswer:`有，每晚最多 500 元。`,other:`修改后的新回复会显示在这里。`},en:{basic:`Edit in place`,basicNote:`Click the edit button on a message to revise it. Press Enter to resubmit or Esc to cancel.`,versions:`Version switcher`,scene:`Edit and resubmit`,sceneNote:`Users can step through earlier versions of a message and compare the replies.`,first:`Are travel expenses reimbursed?`,firstAnswer:`Yes, transportation and hotels are reimbursed at cost.`,second:`Is there a nightly hotel limit?`,secondAnswer:`Yes, $110 per night.`,other:`The updated reply appears here.`}},`message-editor.texts`);function g(){let e=c(h),[t,n]=(0,f.useState)(e.first);return(0,p.jsx)(a,{style:{width:640},children:(0,p.jsx)(o,{from:`user`,children:(0,p.jsx)(d,{text:t,onSend:n})})})}function _(){let[e,t]=(0,f.useState)(2);return(0,p.jsx)(u,{current:e,count:3,onCurrentChange:t})}function v(){let e=c(h),[t,n]=(0,f.useState)([{question:e.first,answer:e.firstAnswer},{question:e.second,answer:e.secondAnswer}]),[r,i]=(0,f.useState)(2),l=t[r-1];return(0,p.jsxs)(a,{style:{width:640},children:[(0,p.jsxs)(o,{from:`user`,children:[(0,p.jsx)(d,{text:l?.question??``,onSend:r=>{n([...t,{question:r,answer:e.other}]),i(t.length+1)}}),(0,p.jsx)(u,{current:r,count:t.length,onCurrentChange:i})]}),(0,p.jsx)(o,{from:`agent`,children:(0,p.jsx)(s,{children:l?.answer})})]})}function y(){let e=c(h);return(0,p.jsxs)(i,{children:[(0,p.jsx)(l,{id:`basic`,code:{ja:`import { useState } from "react";
import { Conversation, Message } from "./ui/message";
import { EditableContent } from "./ui/message-editor";

export function Basic() {
  const [text, setText] = useState("出張の費用を教えてください。");
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <EditableContent text={text} onSend={setText} />
      </Message>
    </Conversation>
  );
}`,zh:`import { useState } from "react";
import { Conversation, Message } from "./ui/message";
import { EditableContent } from "./ui/message-editor";

export function Basic() {
  const [text, setText] = useState("出差费用怎么报销？");
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <EditableContent text={text} onSend={setText} />
      </Message>
    </Conversation>
  );
}`,en:`import { useState } from "react";
import { Conversation, Message } from "./ui/message";
import { EditableContent } from "./ui/message-editor";

export function Basic() {
  const [text, setText] = useState("Are travel expenses reimbursed?");
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <EditableContent text={text} onSend={setText} />
      </Message>
    </Conversation>
  );
}`,key:`message-editor.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:g}),(0,p.jsx)(l,{id:`versions`,code:{ja:`import { useState } from "react";
import { MessageVersions } from "./ui/message-editor";

export function Versions() {
  const [current, setCurrent] = useState(2);
  return (
    <MessageVersions current={current} count={3} onCurrentChange={setCurrent} />
  );
}`,zh:`import { useState } from "react";
import { MessageVersions } from "./ui/message-editor";

export function Versions() {
  const [current, setCurrent] = useState(2);
  return (
    <MessageVersions current={current} count={3} onCurrentChange={setCurrent} />
  );
}`,en:`import { useState } from "react";
import { MessageVersions } from "./ui/message-editor";

export function Versions() {
  const [current, setCurrent] = useState(2);
  return (
    <MessageVersions current={current} count={3} onCurrentChange={setCurrent} />
  );
}`,key:`message-editor.code.versions`},needs:{parts:[],packages:[]},title:e.versions,of:_}),(0,p.jsx)(l,{id:`send-again`,code:{ja:`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { EditableContent, MessageVersions } from "./ui/message-editor";

export function SendAgain() {
  const [versions, setVersions] = useState([
    {
      question: "出張の費用を教えてください。",
      answer: "交通費と宿泊費は、実費を支給します。",
    },
    {
      question: "出張の宿泊費に上限はありますか？",
      answer: "はい。1泊につき12,000円までです。",
    },
  ]);
  const [current, setCurrent] = useState(2);
  const shown = versions[current - 1];
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <EditableContent
          text={shown?.question ?? ""}
          onSend={(question) => {
            setVersions([
              ...versions,
              {
                question,
                answer: "編集したメッセージへの回答がここに表示されます。",
              },
            ]);
            setCurrent(versions.length + 1);
          }}
        />
        <MessageVersions
          current={current}
          count={versions.length}
          onCurrentChange={setCurrent}
        />
      </Message>
      <Message from="agent">
        <MessageContent>{shown?.answer}</MessageContent>
      </Message>
    </Conversation>
  );
}`,zh:`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { EditableContent, MessageVersions } from "./ui/message-editor";

export function SendAgain() {
  const [versions, setVersions] = useState([
    {
      question: "出差费用怎么报销？",
      answer: "交通费和住宿费按实际金额报销。",
    },
    { question: "出差住宿有金额上限吗？", answer: "有，每晚最多 500 元。" },
  ]);
  const [current, setCurrent] = useState(2);
  const shown = versions[current - 1];
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <EditableContent
          text={shown?.question ?? ""}
          onSend={(question) => {
            setVersions([
              ...versions,
              { question, answer: "修改后的新回复会显示在这里。" },
            ]);
            setCurrent(versions.length + 1);
          }}
        />
        <MessageVersions
          current={current}
          count={versions.length}
          onCurrentChange={setCurrent}
        />
      </Message>
      <Message from="agent">
        <MessageContent>{shown?.answer}</MessageContent>
      </Message>
    </Conversation>
  );
}`,en:`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { EditableContent, MessageVersions } from "./ui/message-editor";

export function SendAgain() {
  const [versions, setVersions] = useState([
    {
      question: "Are travel expenses reimbursed?",
      answer: "Yes, transportation and hotels are reimbursed at cost.",
    },
    {
      question: "Is there a nightly hotel limit?",
      answer: "Yes, $110 per night.",
    },
  ]);
  const [current, setCurrent] = useState(2);
  const shown = versions[current - 1];
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <EditableContent
          text={shown?.question ?? ""}
          onSend={(question) => {
            setVersions([
              ...versions,
              { question, answer: "The updated reply appears here." },
            ]);
            setCurrent(versions.length + 1);
          }}
        />
        <MessageVersions
          current={current}
          count={versions.length}
          onCurrentChange={setCurrent}
        />
      </Message>
      <Message from="agent">
        <MessageContent>{shown?.answer}</MessageContent>
      </Message>
    </Conversation>
  );
}`,key:`message-editor.code.send-again`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:v})]})}export{y as default,m as meta,h as texts};