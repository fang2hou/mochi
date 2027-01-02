import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{n as t,t as n}from"./ear-CZM5rkHQ.js";import{Vo as r,Xi as i,Zi as a,b as o,du as s,gd as c,qd as l,sa as u,x as d}from"./index-eVpQbN2Q.js";import{t as f}from"./voice-conversation-WtEXBsz3.js";var p=e(l(),1),m=s(),h={title:{ja:`音声会話`,zh:`语音对话`,en:`Voice conversation`},group:`voice`},g=a({ja:{basic:`基本`,scene:`会話の流れ`,sceneNote:`発話中の割り込みや Esc キーでの終了を試せます。このデモでは録音や音声の再生は行いません。`,states:`状態`,statesNote:`音量と字幕はアプリから渡します。`,names:{connecting:`接続中`,listening:`聞き取り中`,thinking:`思考中`,speaking:`発話中`},question:[[`納品は`],[`いつに`,`五つに`],[`なり`],[`ますか？`,`ます`]],answer:[`1月15日`,`の午前に`,`お届け`,`できます。`]},zh:{basic:`基本用法`,scene:`对话交互`,sceneNote:`对方说话时可随时打断，按 Esc 结束对话。这是界面演示，不录音也不播放声音。`,states:`状态`,statesNote:`组件本身不采集音频，音量大小和实时字幕由应用传入。`,names:{connecting:`连接`,listening:`聆听`,thinking:`思考`,speaking:`说话`},question:[[`什么时候`],[`可以`,`可一`],[`送货？`]],answer:[`1 月 15 日`,`上午`,`可以`,`送到。`]},en:{basic:`Basic`,scene:`Live conversation`,sceneNote:`Users can interrupt while the agent speaks or press Esc to end voice mode. Audio is simulated in this demo.`,states:`States`,statesNote:`Pass live audio levels and transcript text from your voice client.`,names:{connecting:`Connecting`,listening:`Listening`,thinking:`Thinking`,speaking:`Speaking`},question:[[`When will`],[` the order`,` the older`],[` arrive?`]],answer:[`On the morning`,` of the fifteenth`,` of January.`]}},`voice-conversation.texts`);function _(){let[e,t]=(0,p.useState)(!1);return(0,m.jsx)(f,{state:`listening`,level:.5,muted:e,onMutedChange:t,onInterrupt:()=>console.log(`interrupt`),onEnd:()=>console.log(`end`),style:{flex:`none`,width:`100%`,maxWidth:640,height:460}})}function v(){let e=i(g),[a,o]=(0,p.useState)(`speaking`),[s,l]=(0,p.useState)(!1),d=e.answer;return(0,m.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,width:`100%`,maxWidth:640},children:[(0,m.jsx)(r,{shorten:`auto`,label:e.states,value:a,onValueChange:o,options:[{value:`connecting`,label:e.names.connecting,short:c},{value:`listening`,label:e.names.listening,short:n},{value:`thinking`,label:e.names.thinking,short:u},{value:`speaking`,label:e.names.speaking,short:t}]}),(0,m.jsx)(f,{state:a,level:.6,caption:a===`speaking`?{id:`answer`,from:`agent`,text:d.join(``)}:void 0,muted:s,onMutedChange:l,onInterrupt:()=>o(`listening`),onEnd:()=>o(`connecting`),style:{flex:`none`,width:`100%`,height:460}})]})}function y(e,t){let n=e.map(([e=``])=>e);if(t>e.length)return{text:n.join(``),rest:``};let r=Math.max(0,t-2),[i=``,a=i]=e[t-1]??[];return{text:n.slice(0,r).join(``),rest:n.slice(r,Math.max(0,t-1)).join(``)+a}}function b(){return .2+.7*Math.abs(Math.sin(performance.now()/90))}var x={connecting:1e3,listening:460,thinking:1500,speaking:420};function S(){let e=i(g),[t,n]=(0,p.useState)(`connecting`),[r,a]=(0,p.useState)(0),[o,s]=(0,p.useState)(!1),c=e.answer,l=e.question,u=t===`speaking`?c.length:l.length,d=r-(t===`listening`?2:0),h=e=>{n(e),a(0)};(0,p.useEffect)(()=>{if(o&&t===`listening`)return;let e=window.setTimeout(()=>{t===`connecting`?h(`listening`):t===`thinking`?h(`speaking`):d<u+3?a(r+1):h(t===`listening`?`thinking`:`listening`)},x[t]);return()=>window.clearTimeout(e)},[t,r,d,u,o]);let _=y(l,t===`listening`?Math.max(0,d):1/0),v=t===`speaking`?{id:`answer`,from:`agent`,text:c.slice(0,r+1).join(``),rest:c.slice(r+1).join(``)}:t===`thinking`||t===`listening`&&d>0?{id:`question`,from:`user`,..._}:void 0,S=t===`speaking`&&r<u||t===`listening`&&!o&&d>0&&d<=u;return(0,m.jsx)(f,{state:t,level:()=>S?b():0,caption:v,muted:o,onMutedChange:s,onInterrupt:()=>h(`listening`),onEnd:()=>h(`connecting`),style:{flex:`none`,width:`100%`,maxWidth:640,height:460}})}function C(){let e=i(g);return(0,m.jsxs)(d,{children:[(0,m.jsx)(o,{id:`basic`,code:{ja:`import { useState } from "react";
import { VoiceConversation } from "./ui/voice-conversation";

export function Basic() {
  const [muted, setMuted] = useState(false);
  return (
    <VoiceConversation
      state="listening"
      level={0.5}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => console.log("interrupt")}
      onEnd={() => console.log("end")}
      style={{ flex: "none", width: "100%", maxWidth: 640, height: 460 }}
    />
  );
}`,zh:`import { useState } from "react";
import { VoiceConversation } from "./ui/voice-conversation";

export function Basic() {
  const [muted, setMuted] = useState(false);
  return (
    <VoiceConversation
      state="listening"
      level={0.5}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => console.log("interrupt")}
      onEnd={() => console.log("end")}
      style={{ flex: "none", width: "100%", maxWidth: 640, height: 460 }}
    />
  );
}`,en:`import { useState } from "react";
import { VoiceConversation } from "./ui/voice-conversation";

export function Basic() {
  const [muted, setMuted] = useState(false);
  return (
    <VoiceConversation
      state="listening"
      level={0.5}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => console.log("interrupt")}
      onEnd={() => console.log("end")}
      style={{ flex: "none", width: "100%", maxWidth: 640, height: 460 }}
    />
  );
}`,key:`voice-conversation.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:_}),(0,m.jsx)(o,{id:`states`,code:{ja:`import { AudioLines, Ear, Plug } from "lucide-react";
import { useState } from "react";
import { ThinkingIcon } from "./ui/agent-icons";
import { SegmentedControl } from "./ui/segmented-control";
import { VoiceConversation, type VoiceState } from "./ui/voice-conversation";

export function States() {
  const [state, setState] = useState<VoiceState>("speaking");
  const [muted, setMuted] = useState(false);
  const answer = ["1月15日", "の午前に", "お届け", "できます。"];
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        maxWidth: 640,
      }}
    >
      <SegmentedControl
        shorten="auto"
        label="状態"
        value={state}
        onValueChange={setState}
        options={[
          { value: "connecting", label: "接続中", short: Plug },
          { value: "listening", label: "聞き取り中", short: Ear },
          { value: "thinking", label: "思考中", short: ThinkingIcon },
          { value: "speaking", label: "発話中", short: AudioLines },
        ]}
      />
      <VoiceConversation
        state={state}
        level={0.6}
        caption={
          state === "speaking"
            ? { id: "answer", from: "agent", text: answer.join("") }
            : undefined
        }
        muted={muted}
        onMutedChange={setMuted}
        onInterrupt={() => setState("listening")}
        onEnd={() => setState("connecting")}
        style={{ flex: "none", width: "100%", height: 460 }}
      />
    </div>
  );
}`,zh:`import { AudioLines, Ear, Plug } from "lucide-react";
import { useState } from "react";
import { ThinkingIcon } from "./ui/agent-icons";
import { SegmentedControl } from "./ui/segmented-control";
import { VoiceConversation, type VoiceState } from "./ui/voice-conversation";

export function States() {
  const [state, setState] = useState<VoiceState>("speaking");
  const [muted, setMuted] = useState(false);
  const answer = ["1 月 15 日", "上午", "可以", "送到。"];
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        maxWidth: 640,
      }}
    >
      <SegmentedControl
        shorten="auto"
        label="状态"
        value={state}
        onValueChange={setState}
        options={[
          { value: "connecting", label: "连接", short: Plug },
          { value: "listening", label: "聆听", short: Ear },
          { value: "thinking", label: "思考", short: ThinkingIcon },
          { value: "speaking", label: "说话", short: AudioLines },
        ]}
      />
      <VoiceConversation
        state={state}
        level={0.6}
        caption={
          state === "speaking"
            ? { id: "answer", from: "agent", text: answer.join("") }
            : undefined
        }
        muted={muted}
        onMutedChange={setMuted}
        onInterrupt={() => setState("listening")}
        onEnd={() => setState("connecting")}
        style={{ flex: "none", width: "100%", height: 460 }}
      />
    </div>
  );
}`,en:`import { AudioLines, Ear, Plug } from "lucide-react";
import { useState } from "react";
import { ThinkingIcon } from "./ui/agent-icons";
import { SegmentedControl } from "./ui/segmented-control";
import { VoiceConversation, type VoiceState } from "./ui/voice-conversation";

export function States() {
  const [state, setState] = useState<VoiceState>("speaking");
  const [muted, setMuted] = useState(false);
  const answer = ["On the morning", " of the fifteenth", " of January."];
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        maxWidth: 640,
      }}
    >
      <SegmentedControl
        shorten="auto"
        label="States"
        value={state}
        onValueChange={setState}
        options={[
          { value: "connecting", label: "Connecting", short: Plug },
          { value: "listening", label: "Listening", short: Ear },
          { value: "thinking", label: "Thinking", short: ThinkingIcon },
          { value: "speaking", label: "Speaking", short: AudioLines },
        ]}
      />
      <VoiceConversation
        state={state}
        level={0.6}
        caption={
          state === "speaking"
            ? { id: "answer", from: "agent", text: answer.join("") }
            : undefined
        }
        muted={muted}
        onMutedChange={setMuted}
        onInterrupt={() => setState("listening")}
        onEnd={() => setState("connecting")}
        style={{ flex: "none", width: "100%", height: 460 }}
      />
    </div>
  );
}`,key:`voice-conversation.code.states`},needs:{parts:[`agent-icons`,`segmented-control`],packages:[]},title:e.states,note:e.statesNote,of:v}),(0,m.jsx)(o,{id:`talking`,code:{ja:`import { useEffect, useState } from "react";
import {
  type VoiceCaption,
  VoiceConversation,
  type VoiceState,
} from "./ui/voice-conversation";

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

const pauseMs = {
  connecting: 1000,
  listening: 460,
  thinking: 1500,
  speaking: 420,
} as const;

export function Talking() {
  const [state, setState] = useState<VoiceState>("connecting");
  const [step, setStep] = useState(0);
  const [muted, setMuted] = useState(false);
  const answer = ["1月15日", "の午前に", "お届け", "できます。"];
  const question = [
    ["納品は"],
    ["いつに", "五つに"],
    ["なり"],
    ["ますか？", "ます"],
  ];
  const words = state === "speaking" ? answer.length : question.length;
  // Two steps pass before the first word of a question, and three after the last word.
  const spoken = step - (state === "listening" ? 2 : 0);
  const go = (next: VoiceState) => {
    setState(next);
    setStep(0);
  };
  useEffect(() => {
    if (muted && state === "listening") return undefined;
    const timer = window.setTimeout(() => {
      if (state === "connecting") go("listening");
      else if (state === "thinking") go("speaking");
      else if (spoken < words + 3) setStep(step + 1);
      else go(state === "listening" ? "thinking" : "listening");
    }, pauseMs[state]);
    return () => window.clearTimeout(timer);
  }, [state, step, spoken, words, muted]);
  const heard = heardAfter(
    question,
    state === "listening" ? Math.max(0, spoken) : Infinity,
  );
  const caption: VoiceCaption | undefined =
    state === "speaking"
      ? {
          id: "answer",
          from: "agent",
          text: answer.slice(0, step + 1).join(""),
          rest: answer.slice(step + 1).join(""),
        }
      : state === "thinking" || (state === "listening" && spoken > 0)
        ? { id: "question", from: "user", ...heard }
        : undefined;
  const isHeard =
    (state === "speaking" && step < words) ||
    (state === "listening" && !muted && spoken > 0 && spoken <= words);
  return (
    <VoiceConversation
      state={state}
      level={() => (isHeard ? murmur() : 0)}
      caption={caption}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => go("listening")}
      onEnd={() => go("connecting")}
      style={{ flex: "none", width: "100%", maxWidth: 640, height: 460 }}
    />
  );
}`,zh:`import { useEffect, useState } from "react";
import {
  type VoiceCaption,
  VoiceConversation,
  type VoiceState,
} from "./ui/voice-conversation";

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

const pauseMs = {
  connecting: 1000,
  listening: 460,
  thinking: 1500,
  speaking: 420,
} as const;

export function Talking() {
  const [state, setState] = useState<VoiceState>("connecting");
  const [step, setStep] = useState(0);
  const [muted, setMuted] = useState(false);
  const answer = ["1 月 15 日", "上午", "可以", "送到。"];
  const question = [["什么时候"], ["可以", "可一"], ["送货？"]];
  const words = state === "speaking" ? answer.length : question.length;
  // Two steps pass before the first word of a question, and three after the last word.
  const spoken = step - (state === "listening" ? 2 : 0);
  const go = (next: VoiceState) => {
    setState(next);
    setStep(0);
  };
  useEffect(() => {
    if (muted && state === "listening") return undefined;
    const timer = window.setTimeout(() => {
      if (state === "connecting") go("listening");
      else if (state === "thinking") go("speaking");
      else if (spoken < words + 3) setStep(step + 1);
      else go(state === "listening" ? "thinking" : "listening");
    }, pauseMs[state]);
    return () => window.clearTimeout(timer);
  }, [state, step, spoken, words, muted]);
  const heard = heardAfter(
    question,
    state === "listening" ? Math.max(0, spoken) : Infinity,
  );
  const caption: VoiceCaption | undefined =
    state === "speaking"
      ? {
          id: "answer",
          from: "agent",
          text: answer.slice(0, step + 1).join(""),
          rest: answer.slice(step + 1).join(""),
        }
      : state === "thinking" || (state === "listening" && spoken > 0)
        ? { id: "question", from: "user", ...heard }
        : undefined;
  const isHeard =
    (state === "speaking" && step < words) ||
    (state === "listening" && !muted && spoken > 0 && spoken <= words);
  return (
    <VoiceConversation
      state={state}
      level={() => (isHeard ? murmur() : 0)}
      caption={caption}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => go("listening")}
      onEnd={() => go("connecting")}
      style={{ flex: "none", width: "100%", maxWidth: 640, height: 460 }}
    />
  );
}`,en:`import { useEffect, useState } from "react";
import {
  type VoiceCaption,
  VoiceConversation,
  type VoiceState,
} from "./ui/voice-conversation";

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

const pauseMs = {
  connecting: 1000,
  listening: 460,
  thinking: 1500,
  speaking: 420,
} as const;

export function Talking() {
  const [state, setState] = useState<VoiceState>("connecting");
  const [step, setStep] = useState(0);
  const [muted, setMuted] = useState(false);
  const answer = ["On the morning", " of the fifteenth", " of January."];
  const question = [["When will"], [" the order", " the older"], [" arrive?"]];
  const words = state === "speaking" ? answer.length : question.length;
  // Two steps pass before the first word of a question, and three after the last word.
  const spoken = step - (state === "listening" ? 2 : 0);
  const go = (next: VoiceState) => {
    setState(next);
    setStep(0);
  };
  useEffect(() => {
    if (muted && state === "listening") return undefined;
    const timer = window.setTimeout(() => {
      if (state === "connecting") go("listening");
      else if (state === "thinking") go("speaking");
      else if (spoken < words + 3) setStep(step + 1);
      else go(state === "listening" ? "thinking" : "listening");
    }, pauseMs[state]);
    return () => window.clearTimeout(timer);
  }, [state, step, spoken, words, muted]);
  const heard = heardAfter(
    question,
    state === "listening" ? Math.max(0, spoken) : Infinity,
  );
  const caption: VoiceCaption | undefined =
    state === "speaking"
      ? {
          id: "answer",
          from: "agent",
          text: answer.slice(0, step + 1).join(""),
          rest: answer.slice(step + 1).join(""),
        }
      : state === "thinking" || (state === "listening" && spoken > 0)
        ? { id: "question", from: "user", ...heard }
        : undefined;
  const isHeard =
    (state === "speaking" && step < words) ||
    (state === "listening" && !muted && spoken > 0 && spoken <= words);
  return (
    <VoiceConversation
      state={state}
      level={() => (isHeard ? murmur() : 0)}
      caption={caption}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => go("listening")}
      onEnd={() => go("connecting")}
      style={{ flex: "none", width: "100%", maxWidth: 640, height: 460 }}
    />
  );
}`,key:`voice-conversation.code.talking`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:S})]})}export{C as default,h as meta,g as texts};