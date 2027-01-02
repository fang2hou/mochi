import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Jd as t,Qi as n,Tn as r,Zi as i,b as a,fu as o,x as s}from"./index-DU5dCm-t.js";import{n as c,t as l}from"./dictation-FsftL9M6.js";var u=e(t(),1),d=o(),f={title:{ja:`音声入力`,zh:`语音输入`,en:`Dictation`},group:`voice`},p=n({ja:{basic:`基本`,asking:`マイクの許可待ち`,listening:`聞き取り中`,refused:`マイク未許可`,silent:`無音`,broken:`中断`,sample:`会議室を予約してください。`,scene:`音声入力`,sceneNote:`音声認識はアプリ側で行い、未確定の語句は uncertain に渡すと薄く表示されます。`,pieces:[[`金曜日の`],[`午後に`,`五号に`],[`空いている`],[`会議室を`],[`探して`,`さがして`],[`ください。`]],states:`状態`,statesNote:`途中で切れても、聞き取れたテキストはそのまま残せます。`,heard:`途中で切れたとき`},zh:{basic:`基本用法`,asking:`请求麦克风权限`,listening:`正在聆听`,refused:`无麦克风权限`,silent:`未检测到声音`,broken:`连接中断`,sample:`帮我订一间会议室。`,scene:`配合消息输入框`,sceneNote:`识别中的临时字词显示为浅色，点击完成后可修改再发送。这是界面演示，不会实际录音。`,pieces:[[`帮我找一间`],[`周五下午`],[`有空的`,`有孔的`],[`会议室`],[`。`]],states:`状态`,statesNote:`连接中断时，已识别的文字仍会保留。`,heard:`中断后保留文字`},en:{basic:`Basic`,asking:`Microphone permission`,listening:`Listening`,refused:`Denied`,silent:`No speech detected`,broken:`Interrupted`,sample:`Book a conference room for tomorrow.`,scene:`Live dictation`,sceneNote:`Interim words appear muted until finalized, and users can edit the text before sending. This demo doesn’t record any audio.`,pieces:[[`Find a`],[` meeting room`,` meeting rum`],[` that’s free`],[` on Friday`],[` afternoon.`]],states:`States`,statesNote:`If dictation drops mid-sentence, any words already transcribed stay in the input.`,heard:`Interrupted with text`}},`dictation.texts`),m={display:`flex`,width:`100%`,maxWidth:420};function h(){let e=i(p),[t,n]=(0,u.useState)(``),[a,o]=(0,u.useState)(!1);return(0,d.jsx)(r,{value:t,onValueChange:n,onSend:()=>n(``),voice:(0,d.jsx)(c,{onClick:()=>o(!0)}),row:a&&(0,d.jsx)(l,{phase:`listening`,level:.5,onCancel:()=>o(!1),onRetry:()=>o(!0),onAccept:()=>{n(t+e.sample),o(!1)}}),style:{width:640}})}function g(){return(0,d.jsx)(`div`,{style:m,children:(0,d.jsx)(l,{phase:`asking`,onAccept:()=>console.log(`accept`),onCancel:()=>console.log(`cancel`),onRetry:()=>console.log(`retry`)})})}function _(){let[e]=(0,u.useState)(()=>Date.now()-7e3);return(0,d.jsx)(`div`,{style:m,children:(0,d.jsx)(l,{phase:`listening`,since:e,level:.5,onAccept:()=>console.log(`accept`),onCancel:()=>console.log(`cancel`),onRetry:()=>console.log(`retry`)})})}function v(){let[e,t]=(0,u.useState)(`refused`);return(0,d.jsx)(`div`,{style:m,children:(0,d.jsx)(l,{phase:e,onAccept:()=>console.log(`accept`),onCancel:()=>t(`refused`),onRetry:()=>t(`asking`)})})}function y(){let[e,t]=(0,u.useState)(`silent`);return(0,d.jsx)(`div`,{style:m,children:(0,d.jsx)(l,{phase:e,onAccept:()=>console.log(`accept`),onCancel:()=>t(`silent`),onRetry:()=>t(`asking`)})})}function b(){let[e,t]=(0,u.useState)(`broken`);return(0,d.jsx)(`div`,{style:m,children:(0,d.jsx)(l,{phase:e,onAccept:()=>console.log(`accept`),onCancel:()=>t(`broken`),onRetry:()=>t(`asking`)})})}function x(){let[e,t]=(0,u.useState)(`broken`);return(0,d.jsx)(`div`,{style:m,children:(0,d.jsx)(l,{phase:e,hasText:!0,onAccept:()=>console.log(`accept`),onCancel:()=>t(`broken`),onRetry:()=>t(`asking`)})})}function S(e,t){let n=e.map(([e=``])=>e);if(t>e.length)return{text:n.join(``),rest:``};let r=Math.max(0,t-2),[i=``,a=i]=e[t-1]??[];return{text:n.slice(0,r).join(``),rest:n.slice(r,Math.max(0,t-1)).join(``)+a}}function C(){return .2+.7*Math.abs(Math.sin(performance.now()/90))}function w(){let e=i(p),[t,n]=(0,u.useState)(``),[a,o]=(0,u.useState)(),[s,f]=(0,u.useState)(0),[m,h]=(0,u.useState)(),g=()=>{o(`asking`),f(0),h(void 0)},_=a===`listening`&&s<=e.pieces.length;(0,u.useEffect)(()=>{if(a!==`asking`&&!_)return;let e=window.setTimeout(()=>{a===`asking`?(o(`listening`),h(Date.now())):f(s+1)},a===`asking`?900:520);return()=>window.clearTimeout(e)},[a,_,s]);let v=S(e.pieces,s);return(0,d.jsx)(r,{value:a===void 0?t:t+v.text,onValueChange:n,onSend:()=>n(``),uncertain:v.rest,voice:(0,d.jsx)(c,{onClick:g}),row:a!==void 0&&(0,d.jsx)(l,{phase:a,since:m,level:()=>_&&s>0?C():0,onCancel:()=>o(void 0),onRetry:g,onAccept:()=>{n(t+v.text+v.rest),o(void 0)}}),style:{width:640}})}function T(){let e=i(p);return(0,d.jsxs)(s,{children:[(0,d.jsx)(a,{id:`basic`,code:{ja:`import { useState } from "react";
import { Composer } from "./ui/composer";
import { Dictation, DictationButton } from "./ui/dictation";

export function Basic() {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  return (
    <Composer
      value={text}
      onValueChange={setText}
      onSend={() => setText("")}
      voice={<DictationButton onClick={() => setOpen(true)} />}
      row={
        open && (
          <Dictation
            phase="listening"
            level={0.5}
            onCancel={() => setOpen(false)}
            onRetry={() => setOpen(true)}
            onAccept={() => {
              setText(text + "会議室を予約してください。");
              setOpen(false);
            }}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}`,zh:`import { useState } from "react";
import { Composer } from "./ui/composer";
import { Dictation, DictationButton } from "./ui/dictation";

export function Basic() {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  return (
    <Composer
      value={text}
      onValueChange={setText}
      onSend={() => setText("")}
      voice={<DictationButton onClick={() => setOpen(true)} />}
      row={
        open && (
          <Dictation
            phase="listening"
            level={0.5}
            onCancel={() => setOpen(false)}
            onRetry={() => setOpen(true)}
            onAccept={() => {
              setText(text + "帮我订一间会议室。");
              setOpen(false);
            }}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}`,en:`import { useState } from "react";
import { Composer } from "./ui/composer";
import { Dictation, DictationButton } from "./ui/dictation";

export function Basic() {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  return (
    <Composer
      value={text}
      onValueChange={setText}
      onSend={() => setText("")}
      voice={<DictationButton onClick={() => setOpen(true)} />}
      row={
        open && (
          <Dictation
            phase="listening"
            level={0.5}
            onCancel={() => setOpen(false)}
            onRetry={() => setOpen(true)}
            onAccept={() => {
              setText(text + "Book a conference room for tomorrow.");
              setOpen(false);
            }}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}`,key:`dictation.code.basic`},needs:{parts:[`composer`],packages:[]},title:e.basic,of:h}),(0,d.jsx)(a,{id:`asking`,code:{ja:`import { Dictation } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Asking() {
  return (
    <div style={room}>
      <Dictation
        phase="asking"
        onAccept={() => console.log("accept")}
        onCancel={() => console.log("cancel")}
        onRetry={() => console.log("retry")}
      />
    </div>
  );
}`,zh:`import { Dictation } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Asking() {
  return (
    <div style={room}>
      <Dictation
        phase="asking"
        onAccept={() => console.log("accept")}
        onCancel={() => console.log("cancel")}
        onRetry={() => console.log("retry")}
      />
    </div>
  );
}`,en:`import { Dictation } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Asking() {
  return (
    <div style={room}>
      <Dictation
        phase="asking"
        onAccept={() => console.log("accept")}
        onCancel={() => console.log("cancel")}
        onRetry={() => console.log("retry")}
      />
    </div>
  );
}`,key:`dictation.code.asking`},needs:{parts:[],packages:[]},title:e.asking,of:g}),(0,d.jsx)(a,{id:`listening`,code:{ja:`import { useState } from "react";
import { Dictation } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Listening() {
  const [since] = useState(() => Date.now() - 7000);
  return (
    <div style={room}>
      <Dictation
        phase="listening"
        since={since}
        level={0.5}
        onAccept={() => console.log("accept")}
        onCancel={() => console.log("cancel")}
        onRetry={() => console.log("retry")}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Dictation } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Listening() {
  const [since] = useState(() => Date.now() - 7000);
  return (
    <div style={room}>
      <Dictation
        phase="listening"
        since={since}
        level={0.5}
        onAccept={() => console.log("accept")}
        onCancel={() => console.log("cancel")}
        onRetry={() => console.log("retry")}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Dictation } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Listening() {
  const [since] = useState(() => Date.now() - 7000);
  return (
    <div style={room}>
      <Dictation
        phase="listening"
        since={since}
        level={0.5}
        onAccept={() => console.log("accept")}
        onCancel={() => console.log("cancel")}
        onRetry={() => console.log("retry")}
      />
    </div>
  );
}`,key:`dictation.code.listening`},needs:{parts:[],packages:[]},title:e.listening,of:_}),(0,d.jsx)(a,{id:`refused`,code:{ja:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Refused() {
  const [phase, setPhase] = useState<DictationPhase>("refused");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("refused")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Refused() {
  const [phase, setPhase] = useState<DictationPhase>("refused");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("refused")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Refused() {
  const [phase, setPhase] = useState<DictationPhase>("refused");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("refused")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,key:`dictation.code.refused`},needs:{parts:[],packages:[]},title:e.refused,of:v}),(0,d.jsx)(a,{id:`silent`,code:{ja:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Silent() {
  const [phase, setPhase] = useState<DictationPhase>("silent");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("silent")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Silent() {
  const [phase, setPhase] = useState<DictationPhase>("silent");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("silent")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Silent() {
  const [phase, setPhase] = useState<DictationPhase>("silent");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("silent")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,key:`dictation.code.silent`},needs:{parts:[],packages:[]},title:e.silent,of:y}),(0,d.jsx)(a,{id:`broken`,code:{ja:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Broken() {
  const [phase, setPhase] = useState<DictationPhase>("broken");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("broken")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Broken() {
  const [phase, setPhase] = useState<DictationPhase>("broken");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("broken")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Broken() {
  const [phase, setPhase] = useState<DictationPhase>("broken");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("broken")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,key:`dictation.code.broken`},needs:{parts:[],packages:[]},title:e.broken,of:b}),(0,d.jsx)(a,{id:`broken-with-words`,code:{ja:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function BrokenWithWords() {
  const [phase, setPhase] = useState<DictationPhase>("broken");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        hasText
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("broken")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function BrokenWithWords() {
  const [phase, setPhase] = useState<DictationPhase>("broken");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        hasText
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("broken")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function BrokenWithWords() {
  const [phase, setPhase] = useState<DictationPhase>("broken");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        hasText
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("broken")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,key:`dictation.code.broken-with-words`},needs:{parts:[],packages:[]},title:e.heard,note:e.statesNote,of:x}),(0,d.jsx)(a,{id:`speaking`,code:{ja:`import { useEffect, useState } from "react";
import { Composer } from "./ui/composer";
import {
  Dictation,
  DictationButton,
  type DictationPhase,
} from "./ui/dictation";

function heardAfter(
  pieces: readonly (readonly string[])[],
  count: number,
): { readonly text: string; readonly rest: string } {
  const words = pieces.map(([word = ""]) => word);
  if (count > pieces.length) return { text: words.join(""), rest: "" };
  const settled = Math.max(0, count - 2);
  const [word = "", guess = word] = pieces[count - 1] ?? [];
  return {
    text: words.slice(0, settled).join(""),
    rest: words.slice(settled, Math.max(0, count - 1)).join("") + guess,
  };
}

function murmur() {
  return 0.2 + 0.7 * Math.abs(Math.sin(performance.now() / 90));
}

export function Speaking() {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<DictationPhase>();
  const [count, setCount] = useState(0);
  const [since, setSince] = useState<number>();
  const start = () => {
    setPhase("asking");
    setCount(0);
    setSince(undefined);
  };
  const speaks = phase === "listening" && count <= 6;
  useEffect(() => {
    if (phase !== "asking" && !speaks) return undefined;
    const timer = window.setTimeout(
      () => {
        if (phase === "asking") {
          setPhase("listening");
          setSince(Date.now());
        } else setCount(count + 1);
      },
      phase === "asking" ? 900 : 520,
    );
    return () => window.clearTimeout(timer);
  }, [phase, speaks, count]);
  const heard = heardAfter(
    [
      ["金曜日の"],
      ["午後に", "五号に"],
      ["空いている"],
      ["会議室を"],
      ["探して", "さがして"],
      ["ください。"],
    ],
    count,
  );
  return (
    <Composer
      value={phase === undefined ? text : text + heard.text}
      onValueChange={setText}
      onSend={() => setText("")}
      uncertain={heard.rest}
      voice={<DictationButton onClick={start} />}
      row={
        phase !== undefined && (
          <Dictation
            phase={phase}
            since={since}
            level={() => (speaks && count > 0 ? murmur() : 0)}
            onCancel={() => setPhase(undefined)}
            onRetry={start}
            onAccept={() => {
              setText(text + heard.text + heard.rest);
              setPhase(undefined);
            }}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}`,zh:`import { useEffect, useState } from "react";
import { Composer } from "./ui/composer";
import {
  Dictation,
  DictationButton,
  type DictationPhase,
} from "./ui/dictation";

function heardAfter(
  pieces: readonly (readonly string[])[],
  count: number,
): { readonly text: string; readonly rest: string } {
  const words = pieces.map(([word = ""]) => word);
  if (count > pieces.length) return { text: words.join(""), rest: "" };
  const settled = Math.max(0, count - 2);
  const [word = "", guess = word] = pieces[count - 1] ?? [];
  return {
    text: words.slice(0, settled).join(""),
    rest: words.slice(settled, Math.max(0, count - 1)).join("") + guess,
  };
}

function murmur() {
  return 0.2 + 0.7 * Math.abs(Math.sin(performance.now() / 90));
}

export function Speaking() {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<DictationPhase>();
  const [count, setCount] = useState(0);
  const [since, setSince] = useState<number>();
  const start = () => {
    setPhase("asking");
    setCount(0);
    setSince(undefined);
  };
  const speaks = phase === "listening" && count <= 5;
  useEffect(() => {
    if (phase !== "asking" && !speaks) return undefined;
    const timer = window.setTimeout(
      () => {
        if (phase === "asking") {
          setPhase("listening");
          setSince(Date.now());
        } else setCount(count + 1);
      },
      phase === "asking" ? 900 : 520,
    );
    return () => window.clearTimeout(timer);
  }, [phase, speaks, count]);
  const heard = heardAfter(
    [["帮我找一间"], ["周五下午"], ["有空的", "有孔的"], ["会议室"], ["。"]],
    count,
  );
  return (
    <Composer
      value={phase === undefined ? text : text + heard.text}
      onValueChange={setText}
      onSend={() => setText("")}
      uncertain={heard.rest}
      voice={<DictationButton onClick={start} />}
      row={
        phase !== undefined && (
          <Dictation
            phase={phase}
            since={since}
            level={() => (speaks && count > 0 ? murmur() : 0)}
            onCancel={() => setPhase(undefined)}
            onRetry={start}
            onAccept={() => {
              setText(text + heard.text + heard.rest);
              setPhase(undefined);
            }}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}`,en:`import { useEffect, useState } from "react";
import { Composer } from "./ui/composer";
import {
  Dictation,
  DictationButton,
  type DictationPhase,
} from "./ui/dictation";

function heardAfter(
  pieces: readonly (readonly string[])[],
  count: number,
): { readonly text: string; readonly rest: string } {
  const words = pieces.map(([word = ""]) => word);
  if (count > pieces.length) return { text: words.join(""), rest: "" };
  const settled = Math.max(0, count - 2);
  const [word = "", guess = word] = pieces[count - 1] ?? [];
  return {
    text: words.slice(0, settled).join(""),
    rest: words.slice(settled, Math.max(0, count - 1)).join("") + guess,
  };
}

function murmur() {
  return 0.2 + 0.7 * Math.abs(Math.sin(performance.now() / 90));
}

export function Speaking() {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<DictationPhase>();
  const [count, setCount] = useState(0);
  const [since, setSince] = useState<number>();
  const start = () => {
    setPhase("asking");
    setCount(0);
    setSince(undefined);
  };
  const speaks = phase === "listening" && count <= 5;
  useEffect(() => {
    if (phase !== "asking" && !speaks) return undefined;
    const timer = window.setTimeout(
      () => {
        if (phase === "asking") {
          setPhase("listening");
          setSince(Date.now());
        } else setCount(count + 1);
      },
      phase === "asking" ? 900 : 520,
    );
    return () => window.clearTimeout(timer);
  }, [phase, speaks, count]);
  const heard = heardAfter(
    [
      ["Find a"],
      [" meeting room", " meeting rum"],
      [" that’s free"],
      [" on Friday"],
      [" afternoon."],
    ],
    count,
  );
  return (
    <Composer
      value={phase === undefined ? text : text + heard.text}
      onValueChange={setText}
      onSend={() => setText("")}
      uncertain={heard.rest}
      voice={<DictationButton onClick={start} />}
      row={
        phase !== undefined && (
          <Dictation
            phase={phase}
            since={since}
            level={() => (speaks && count > 0 ? murmur() : 0)}
            onCancel={() => setPhase(undefined)}
            onRetry={start}
            onAccept={() => {
              setText(text + heard.text + heard.rest);
              setPhase(undefined);
            }}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}`,key:`dictation.code.speaking`},needs:{parts:[`composer`],packages:[]},title:e.scene,note:e.sceneNote,of:w})]})}export{T as default,f as meta,p as texts};