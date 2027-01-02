import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,En as n,Id as r,Ji as i,b as a,qi as o,y as s}from"./index-CTq0M_w3.js";import{t as c}from"./message-queue-s9hkiOBp.js";var l=e(r(),1),u=t(),d={title:{ja:`メッセージキュー`,zh:`待发队列`,en:`Message queue`},group:`conversation`},f=i({ja:{basic:`基本`,basicNote:`送信待ちのメッセージを編集、取り消し、今すぐ送信できます。`,scene:`回答中に続けて送る`,sceneNote:`Composer に onQueue を渡すと、回答中に送ったメッセージが入力欄の上に並びます。`,first:`表の単位は万円に揃えてもらえますか？`,second:`終わったら、田村さんに送る短い説明もお願いします。`,draft:`去年の数字も追加でお願いします。`,sent:`送信しました：`},zh:{basic:`基本用法`,basicNote:`排队中的消息可以随时修改、移除或插队立即发送。`,scene:`配合消息输入框`,sceneNote:`Agent 回复期间，新发送的消息会暂存在输入框上方排队。`,first:`表格单位统一用万元。`,second:`整理完再写几句简短说明，我直接发给陈立群。`,draft:`把去年的数字也列出来。`,sent:`已发送：`},en:{basic:`Basic`,basicNote:`Queued messages can be edited, removed, or sent immediately.`,scene:`With composer`,sceneNote:`Pass onQueue to Composer so messages sent while the agent is busy wait above the input.`,first:`Show all amounts in thousands.`,second:`After that, draft a short summary I can forward to James.`,draft:`Put last year’s numbers next to them.`,sent:`Sent: `}},`message-queue.texts`);function p(){let e=o(f),[t,n]=(0,l.useState)([{id:`1`,text:e.first},{id:`2`,text:e.second}]),r=e=>n(t=>t.filter(t=>t.id!==e));return(0,u.jsx)(c,{messages:t,onEdit:(e,t)=>n(n=>n.map(n=>n.id===e?{id:e,text:t}:n)),onRemove:r,onSendNow:r,style:{width:640}})}function m(){let e=o(f),t=(0,l.useRef)(2),[r,i]=(0,l.useState)([{id:`0`,text:e.first},{id:`1`,text:e.second}]),[a,s]=(0,l.useState)(),d=e=>i(t=>t.filter(t=>t.id!==e)),p=e=>i(n=>[...n,{id:String(t.current++),text:e}]);return(0,u.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,justifyContent:`flex-end`,width:640,minHeight:254},children:[(0,u.jsx)(c,{messages:r,onEdit:(e,t)=>i(n=>n.map(n=>n.id===e?{id:e,text:t}:n)),onRemove:d,onSendNow:e=>{s(r.find(t=>t.id===e)?.text),d(e)}}),(0,u.jsx)(n,{working:!0,defaultValue:e.draft,onSend:p,onQueue:p,onStop:()=>console.log(`stop`)}),(0,u.jsx)(`p`,{"aria-live":`polite`,style:{minHeight:20,margin:`var(--space-6) 0 0`,color:`var(--color-text-2)`,fontSize:`var(--text-note)`,lineHeight:`var(--leading-note)`},children:a!==void 0&&e.sent+a})]})}function h(){let e=o(f);return(0,u.jsxs)(a,{children:[(0,u.jsx)(s,{id:`basic`,code:{ja:`import { useState } from "react";
import { MessageQueue } from "./ui/message-queue";

export function Basic() {
  const [queue, setQueue] = useState([
    { id: "1", text: "表の単位は万円に揃えてもらえますか？" },
    { id: "2", text: "終わったら、田村さんに送る短い説明もお願いします。" },
  ]);
  const remove = (id: string) =>
    setQueue((all) => all.filter((each) => each.id !== id));
  return (
    <MessageQueue
      messages={queue}
      onEdit={(id, text) =>
        setQueue((all) =>
          all.map((each) => (each.id === id ? { id, text } : each)),
        )
      }
      onRemove={remove}
      onSendNow={remove}
      style={{ width: 640 }}
    />
  );
}`,zh:`import { useState } from "react";
import { MessageQueue } from "./ui/message-queue";

export function Basic() {
  const [queue, setQueue] = useState([
    { id: "1", text: "表格单位统一用万元。" },
    { id: "2", text: "整理完再写几句简短说明，我直接发给陈立群。" },
  ]);
  const remove = (id: string) =>
    setQueue((all) => all.filter((each) => each.id !== id));
  return (
    <MessageQueue
      messages={queue}
      onEdit={(id, text) =>
        setQueue((all) =>
          all.map((each) => (each.id === id ? { id, text } : each)),
        )
      }
      onRemove={remove}
      onSendNow={remove}
      style={{ width: 640 }}
    />
  );
}`,en:`import { useState } from "react";
import { MessageQueue } from "./ui/message-queue";

export function Basic() {
  const [queue, setQueue] = useState([
    { id: "1", text: "Show all amounts in thousands." },
    {
      id: "2",
      text: "After that, draft a short summary I can forward to James.",
    },
  ]);
  const remove = (id: string) =>
    setQueue((all) => all.filter((each) => each.id !== id));
  return (
    <MessageQueue
      messages={queue}
      onEdit={(id, text) =>
        setQueue((all) =>
          all.map((each) => (each.id === id ? { id, text } : each)),
        )
      }
      onRemove={remove}
      onSendNow={remove}
      style={{ width: 640 }}
    />
  );
}`,key:`message-queue.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:p}),(0,u.jsx)(s,{id:`with-composer`,code:{ja:`import { useRef, useState } from "react";
import { Composer } from "./ui/composer";
import { MessageQueue } from "./ui/message-queue";

export function WithComposer() {
  const nextId = useRef(2);
  const [queue, setQueue] = useState([
    { id: "0", text: "表の単位は万円に揃えてもらえますか？" },
    { id: "1", text: "終わったら、田村さんに送る短い説明もお願いします。" },
  ]);
  const [sent, setSent] = useState<string>();
  const remove = (id: string) =>
    setQueue((all) => all.filter((each) => each.id !== id));
  const add = (text: string) =>
    setQueue((all) => [...all, { id: String(nextId.current++), text }]);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        width: 640,
        minHeight: 254,
      }}
    >
      <MessageQueue
        messages={queue}
        onEdit={(id, text) =>
          setQueue((all) =>
            all.map((each) => (each.id === id ? { id, text } : each)),
          )
        }
        onRemove={remove}
        onSendNow={(id) => {
          setSent(queue.find((each) => each.id === id)?.text);
          remove(id);
        }}
      />
      <Composer
        working
        defaultValue="去年の数字も追加でお願いします。"
        onSend={add}
        onQueue={add}
        onStop={() => console.log("stop")}
      />
      <p
        aria-live="polite"
        style={{
          minHeight: 20,
          margin: "var(--space-6) 0 0",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
          lineHeight: "var(--leading-note)",
        }}
      >
        {sent !== undefined && "送信しました：" + sent}
      </p>
    </div>
  );
}`,zh:`import { useRef, useState } from "react";
import { Composer } from "./ui/composer";
import { MessageQueue } from "./ui/message-queue";

export function WithComposer() {
  const nextId = useRef(2);
  const [queue, setQueue] = useState([
    { id: "0", text: "表格单位统一用万元。" },
    { id: "1", text: "整理完再写几句简短说明，我直接发给陈立群。" },
  ]);
  const [sent, setSent] = useState<string>();
  const remove = (id: string) =>
    setQueue((all) => all.filter((each) => each.id !== id));
  const add = (text: string) =>
    setQueue((all) => [...all, { id: String(nextId.current++), text }]);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        width: 640,
        minHeight: 254,
      }}
    >
      <MessageQueue
        messages={queue}
        onEdit={(id, text) =>
          setQueue((all) =>
            all.map((each) => (each.id === id ? { id, text } : each)),
          )
        }
        onRemove={remove}
        onSendNow={(id) => {
          setSent(queue.find((each) => each.id === id)?.text);
          remove(id);
        }}
      />
      <Composer
        working
        defaultValue="把去年的数字也列出来。"
        onSend={add}
        onQueue={add}
        onStop={() => console.log("stop")}
      />
      <p
        aria-live="polite"
        style={{
          minHeight: 20,
          margin: "var(--space-6) 0 0",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
          lineHeight: "var(--leading-note)",
        }}
      >
        {sent !== undefined && "已发送：" + sent}
      </p>
    </div>
  );
}`,en:`import { useRef, useState } from "react";
import { Composer } from "./ui/composer";
import { MessageQueue } from "./ui/message-queue";

export function WithComposer() {
  const nextId = useRef(2);
  const [queue, setQueue] = useState([
    { id: "0", text: "Show all amounts in thousands." },
    {
      id: "1",
      text: "After that, draft a short summary I can forward to James.",
    },
  ]);
  const [sent, setSent] = useState<string>();
  const remove = (id: string) =>
    setQueue((all) => all.filter((each) => each.id !== id));
  const add = (text: string) =>
    setQueue((all) => [...all, { id: String(nextId.current++), text }]);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        width: 640,
        minHeight: 254,
      }}
    >
      <MessageQueue
        messages={queue}
        onEdit={(id, text) =>
          setQueue((all) =>
            all.map((each) => (each.id === id ? { id, text } : each)),
          )
        }
        onRemove={remove}
        onSendNow={(id) => {
          setSent(queue.find((each) => each.id === id)?.text);
          remove(id);
        }}
      />
      <Composer
        working
        defaultValue="Put last year’s numbers next to them."
        onSend={add}
        onQueue={add}
        onStop={() => console.log("stop")}
      />
      <p
        aria-live="polite"
        style={{
          minHeight: 20,
          margin: "var(--space-6) 0 0",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
          lineHeight: "var(--leading-note)",
        }}
      >
        {sent !== undefined && "Sent: " + sent}
      </p>
    </div>
  );
}`,key:`message-queue.code.with-composer`},needs:{parts:[`composer`],packages:[]},title:e.scene,note:e.sceneNote,of:m})]})}export{h as default,d as meta,f as texts};