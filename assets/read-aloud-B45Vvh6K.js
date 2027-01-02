import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{S as t,Xi as n,Zi as r,b as i,dn as a,du as o,fn as s,mn as c,pn as l,qd as u,x as d}from"./index-GCj3aPmc.js";import{t as f}from"./read-aloud-BwRo2vRQ.js";var p=e(u(),1),m=o(),h={title:{ja:`読み上げ`,zh:`语音朗读`,en:`Read aloud`},group:`voice`},g=r({ja:{basic:`基本`,centered:`単独で中央に置く`,centeredNote:`単独で使うときは centered を指定すると、停止ボタンの有無にかかわらず中央に揃います。`,scene:`回答の読み上げ`,sceneNote:`MessageActions の末尾に置くと、停止ボタンが出ても隣のボタンがずれません。このデモでは音声を再生せず、6秒で終了します。`,answer:`会議室は金曜日の15時から空いています。予約する場合は参加人数を教えてください。`,states:`状態`,disabled:`無効`},zh:{basic:`基本用法`,centered:`单独居中`,centeredNote:`单独使用时加上 centered，无论停止按钮是否出现，都会居中显示。`,scene:`语音朗读`,sceneNote:`朗读时停止按钮出现在最右侧，不挤动前面的按钮。这是界面演示，没有声音，6 秒后自动结束。`,answer:`会议室周五下午三点以后空着，需要预订的话告诉我参会人数就行。`,states:`状态`,disabled:`禁用`},en:{basic:`Basic`,centered:`Centered on its own`,centeredNote:`Set centered when it stands alone, so it stays in the middle with or without the stop button.`,scene:`Read aloud`,sceneNote:`Place ReadAloud last in MessageActions so the stop button doesn’t shift neighboring icons. This demo plays no audio and finishes after six seconds.`,answer:`The conference room is open on Friday from 3:00 PM. Let me know the headcount if you’d like me to book it.`,states:`States`,disabled:`Disabled`}},`read-aloud.texts`);function _(){let e=n(g),[t,r]=(0,p.useState)(`stopped`);return(0,m.jsxs)(a,{from:`agent`,style:{width:360},children:[(0,m.jsx)(l,{children:e.answer}),(0,m.jsx)(s,{children:(0,m.jsx)(f,{state:t,onStateChange:r})})]})}function v(){let[e,t]=(0,p.useState)(`stopped`);return(0,m.jsx)(f,{state:e,onStateChange:t,centered:!0})}function y(){let[e,n]=(0,p.useState)(`stopped`),[r,i]=(0,p.useState)(`playing`),[a,o]=(0,p.useState)(`paused`);return(0,m.jsxs)(t,{by:`state`,children:[(0,m.jsx)(f,{state:e,onStateChange:n,centered:!0}),(0,m.jsx)(f,{state:r,onStateChange:i,centered:!0}),(0,m.jsx)(f,{state:a,onStateChange:o,centered:!0})]})}function b(){let e=n(g);return(0,m.jsxs)(a,{from:`agent`,style:{width:360},children:[(0,m.jsx)(l,{children:e.answer}),(0,m.jsxs)(s,{children:[(0,m.jsx)(c,{}),(0,m.jsx)(f,{state:`stopped`,onStateChange:()=>void 0,disabled:!0})]})]})}function x(){let e=n(g),[t,r]=(0,p.useState)(`stopped`),[i,o]=(0,p.useState)(0);return(0,p.useEffect)(()=>{if(t!==`playing`)return;let e=window.setTimeout(()=>{i<59?o(i+1):(r(`stopped`),o(0))},100);return()=>window.clearTimeout(e)},[t,i]),(0,m.jsxs)(a,{from:`agent`,children:[(0,m.jsx)(l,{children:e.answer}),(0,m.jsxs)(s,{children:[(0,m.jsx)(c,{}),(0,m.jsx)(f,{state:t,onStateChange:e=>{r(e),e===`stopped`&&o(0)}})]})]})}function S(){let e=n(g);return(0,m.jsxs)(d,{children:[(0,m.jsx)(i,{id:`basic`,code:{ja:`import { useState } from "react";
import { Message, MessageActions, MessageContent } from "./ui/message";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Basic() {
  const [state, setState] = useState<Reading>("stopped");
  return (
    <Message from="agent" style={{ width: 360 }}>
      <MessageContent>
        会議室は金曜日の15時から空いています。予約する場合は参加人数を教えてください。
      </MessageContent>
      <MessageActions>
        <ReadAloud state={state} onStateChange={setState} />
      </MessageActions>
    </Message>
  );
}`,zh:`import { useState } from "react";
import { Message, MessageActions, MessageContent } from "./ui/message";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Basic() {
  const [state, setState] = useState<Reading>("stopped");
  return (
    <Message from="agent" style={{ width: 360 }}>
      <MessageContent>
        会议室周五下午三点以后空着，需要预订的话告诉我参会人数就行。
      </MessageContent>
      <MessageActions>
        <ReadAloud state={state} onStateChange={setState} />
      </MessageActions>
    </Message>
  );
}`,en:`import { useState } from "react";
import { Message, MessageActions, MessageContent } from "./ui/message";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Basic() {
  const [state, setState] = useState<Reading>("stopped");
  return (
    <Message from="agent" style={{ width: 360 }}>
      <MessageContent>
        The conference room is open on Friday from 3:00 PM. Let me know the
        headcount if you’d like me to book it.
      </MessageContent>
      <MessageActions>
        <ReadAloud state={state} onStateChange={setState} />
      </MessageActions>
    </Message>
  );
}`,key:`read-aloud.code.basic`},needs:{parts:[`message`],packages:[]},title:e.basic,of:_}),(0,m.jsx)(i,{id:`centered`,code:{ja:`import { useState } from "react";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Centered() {
  const [state, setState] = useState<Reading>("stopped");
  return <ReadAloud state={state} onStateChange={setState} centered />;
}`,zh:`import { useState } from "react";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Centered() {
  const [state, setState] = useState<Reading>("stopped");
  return <ReadAloud state={state} onStateChange={setState} centered />;
}`,en:`import { useState } from "react";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Centered() {
  const [state, setState] = useState<Reading>("stopped");
  return <ReadAloud state={state} onStateChange={setState} centered />;
}`,key:`read-aloud.code.centered`},needs:{parts:[],packages:[]},title:e.centered,note:e.centeredNote,of:v}),(0,m.jsx)(i,{id:`states`,code:{ja:`import { useState } from "react";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function States() {
  const [first, setFirst] = useState<Reading>("stopped");
  const [second, setSecond] = useState<Reading>("playing");
  const [third, setThird] = useState<Reading>("paused");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ReadAloud state={first} onStateChange={setFirst} centered />
      <ReadAloud state={second} onStateChange={setSecond} centered />
      <ReadAloud state={third} onStateChange={setThird} centered />
    </div>
  );
}`,zh:`import { useState } from "react";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function States() {
  const [first, setFirst] = useState<Reading>("stopped");
  const [second, setSecond] = useState<Reading>("playing");
  const [third, setThird] = useState<Reading>("paused");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ReadAloud state={first} onStateChange={setFirst} centered />
      <ReadAloud state={second} onStateChange={setSecond} centered />
      <ReadAloud state={third} onStateChange={setThird} centered />
    </div>
  );
}`,en:`import { useState } from "react";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function States() {
  const [first, setFirst] = useState<Reading>("stopped");
  const [second, setSecond] = useState<Reading>("playing");
  const [third, setThird] = useState<Reading>("paused");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ReadAloud state={first} onStateChange={setFirst} centered />
      <ReadAloud state={second} onStateChange={setSecond} centered />
      <ReadAloud state={third} onStateChange={setThird} centered />
    </div>
  );
}`,key:`read-aloud.code.states`},needs:{parts:[],packages:[]},title:e.states,of:y}),(0,m.jsx)(i,{id:`disabled`,code:{ja:`import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
} from "./ui/message";
import { ReadAloud } from "./ui/read-aloud";

export function Disabled() {
  return (
    <Message from="agent" style={{ width: 360 }}>
      <MessageContent>
        会議室は金曜日の15時から空いています。予約する場合は参加人数を教えてください。
      </MessageContent>
      <MessageActions>
        <MessageCopyButton />
        <ReadAloud state="stopped" onStateChange={() => undefined} disabled />
      </MessageActions>
    </Message>
  );
}`,zh:`import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
} from "./ui/message";
import { ReadAloud } from "./ui/read-aloud";

export function Disabled() {
  return (
    <Message from="agent" style={{ width: 360 }}>
      <MessageContent>
        会议室周五下午三点以后空着，需要预订的话告诉我参会人数就行。
      </MessageContent>
      <MessageActions>
        <MessageCopyButton />
        <ReadAloud state="stopped" onStateChange={() => undefined} disabled />
      </MessageActions>
    </Message>
  );
}`,en:`import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
} from "./ui/message";
import { ReadAloud } from "./ui/read-aloud";

export function Disabled() {
  return (
    <Message from="agent" style={{ width: 360 }}>
      <MessageContent>
        The conference room is open on Friday from 3:00 PM. Let me know the
        headcount if you’d like me to book it.
      </MessageContent>
      <MessageActions>
        <MessageCopyButton />
        <ReadAloud state="stopped" onStateChange={() => undefined} disabled />
      </MessageActions>
    </Message>
  );
}`,key:`read-aloud.code.disabled`},needs:{parts:[`message`],packages:[]},title:e.disabled,of:b}),(0,m.jsx)(i,{id:`answer`,code:{ja:`import { useEffect, useState } from "react";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
} from "./ui/message";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Answer() {
  const [state, setState] = useState<Reading>("stopped");
  const [read, setRead] = useState(0);
  useEffect(() => {
    if (state !== "playing") return undefined;
    // There is no sound here: a reading takes six seconds.
    const timer = window.setTimeout(() => {
      if (read < 59) setRead(read + 1);
      else {
        setState("stopped");
        setRead(0);
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [state, read]);
  return (
    <Message from="agent">
      <MessageContent>
        会議室は金曜日の15時から空いています。予約する場合は参加人数を教えてください。
      </MessageContent>
      <MessageActions>
        <MessageCopyButton />
        <ReadAloud
          state={state}
          onStateChange={(next) => {
            setState(next);
            if (next === "stopped") setRead(0);
          }}
        />
      </MessageActions>
    </Message>
  );
}`,zh:`import { useEffect, useState } from "react";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
} from "./ui/message";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Answer() {
  const [state, setState] = useState<Reading>("stopped");
  const [read, setRead] = useState(0);
  useEffect(() => {
    if (state !== "playing") return undefined;
    // There is no sound here: a reading takes six seconds.
    const timer = window.setTimeout(() => {
      if (read < 59) setRead(read + 1);
      else {
        setState("stopped");
        setRead(0);
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [state, read]);
  return (
    <Message from="agent">
      <MessageContent>
        会议室周五下午三点以后空着，需要预订的话告诉我参会人数就行。
      </MessageContent>
      <MessageActions>
        <MessageCopyButton />
        <ReadAloud
          state={state}
          onStateChange={(next) => {
            setState(next);
            if (next === "stopped") setRead(0);
          }}
        />
      </MessageActions>
    </Message>
  );
}`,en:`import { useEffect, useState } from "react";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
} from "./ui/message";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Answer() {
  const [state, setState] = useState<Reading>("stopped");
  const [read, setRead] = useState(0);
  useEffect(() => {
    if (state !== "playing") return undefined;
    // There is no sound here: a reading takes six seconds.
    const timer = window.setTimeout(() => {
      if (read < 59) setRead(read + 1);
      else {
        setState("stopped");
        setRead(0);
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [state, read]);
  return (
    <Message from="agent">
      <MessageContent>
        The conference room is open on Friday from 3:00 PM. Let me know the
        headcount if you’d like me to book it.
      </MessageContent>
      <MessageActions>
        <MessageCopyButton />
        <ReadAloud
          state={state}
          onStateChange={(next) => {
            setState(next);
            if (next === "stopped") setRead(0);
          }}
        />
      </MessageActions>
    </Message>
  );
}`,key:`read-aloud.code.answer`},needs:{parts:[`message`],packages:[]},title:e.scene,note:e.sceneNote,of:x})]})}export{S as default,h as meta,g as texts};