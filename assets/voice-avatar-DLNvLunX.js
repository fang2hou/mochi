import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{n as t,t as n}from"./ear-BKoY2Q98.js";import{Ji as r,S as i,Wd as a,Yi as o,Yn as s,aa as c,b as l,lu as u,md as d,x as f,zo as p}from"./index-CdAl2mnB.js";var m=e(a(),1),h=u(),g={title:{ja:`音声アバター`,zh:`语音形象`,en:`Voice avatar`},group:`voice`},_=o({ja:{basic:`基本`,scene:`状態の切り替え`,sceneNote:`聞いている間は白く起き上がり、考え中は目線を上げ、話すときは色が付いて口が動きます。`,connecting:`接続中`,listening:`聞き取り中`,thinking:`思考中`,speaking:`発話中`,states:`状態`,muted:`ミュート中`,atRest:`静止状態`,sizes:`サイズ`},zh:{basic:`基本用法`,scene:`对话状态`,sceneNote:`圆团在聆听时呈白色，思考时朝上看，说话时染上主题色并张嘴。`,connecting:`连接`,listening:`聆听`,thinking:`思考`,speaking:`说话`,states:`状态`,muted:`已静音`,atRest:`静止`,sizes:`尺寸`},en:{basic:`Basic`,scene:`States`,sceneNote:`The mochi stays white while listening, looks up while thinking, and turns the theme accent color with a moving mouth while speaking.`,connecting:`Connecting`,listening:`Listening`,thinking:`Thinking`,speaking:`Speaking`,states:`States`,muted:`Muted`,atRest:`Idle`,sizes:`Sizes`}},`voice-avatar.texts`);function v(){return(0,h.jsx)(s,{state:`listening`,size:96,style:{margin:`20px 28px`}})}function y(){return(0,h.jsxs)(i,{by:`state`,children:[(0,h.jsx)(s,{state:`connecting`,level:.4,size:96,style:{margin:`20px 28px`}}),(0,h.jsx)(s,{state:`listening`,level:.4,size:96,style:{margin:`20px 28px`}}),(0,h.jsx)(s,{state:`thinking`,level:.4,size:96,style:{margin:`20px 28px`}}),(0,h.jsx)(s,{state:`speaking`,level:.4,size:96,style:{margin:`20px 28px`}})]})}function b(){return(0,h.jsx)(s,{state:`listening`,muted:!0,size:96,style:{margin:`20px 28px`}})}function x(){return(0,h.jsx)(s,{state:`speaking`,paused:!0,size:96,style:{margin:`20px 28px`}})}function S(){return(0,h.jsxs)(i,{by:`size`,children:[(0,h.jsx)(s,{state:`speaking`,level:.5,size:40,style:{margin:`12px 16px`}}),(0,h.jsx)(s,{state:`speaking`,level:.5,size:72,style:{margin:`20px 28px`}}),(0,h.jsx)(s,{state:`speaking`,level:.5,size:140,style:{margin:`32px 40px`}})]})}function C(){let e=performance.now();return e%3600<2400?.2+.7*Math.abs(Math.sin(e/90)):0}function w(){let e=r(_),[i,a]=(0,m.useState)(`listening`);return(0,h.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:56,paddingBlockStart:40},children:[(0,h.jsx)(s,{state:i,level:C}),(0,h.jsx)(p,{shorten:`auto`,label:e.states,value:i,onValueChange:a,options:[{value:`connecting`,label:e.connecting,short:d},{value:`listening`,label:e.listening,short:n},{value:`thinking`,label:e.thinking,short:c},{value:`speaking`,label:e.speaking,short:t}]})]})}function T(){let e=r(_);return(0,h.jsxs)(f,{children:[(0,h.jsx)(l,{id:`basic`,code:{ja:`import { VoiceAvatar } from "./ui/voice-avatar";

export function Basic() {
  return (
    <VoiceAvatar state="listening" size={96} style={{ margin: "20px 28px" }} />
  );
}`,zh:`import { VoiceAvatar } from "./ui/voice-avatar";

export function Basic() {
  return (
    <VoiceAvatar state="listening" size={96} style={{ margin: "20px 28px" }} />
  );
}`,en:`import { VoiceAvatar } from "./ui/voice-avatar";

export function Basic() {
  return (
    <VoiceAvatar state="listening" size={96} style={{ margin: "20px 28px" }} />
  );
}`,key:`voice-avatar.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:v}),(0,h.jsx)(l,{id:`states`,code:{ja:`import { VoiceAvatar } from "./ui/voice-avatar";

export function States() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceAvatar
        state="connecting"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceAvatar
        state="listening"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceAvatar
        state="thinking"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceAvatar
        state="speaking"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
    </div>
  );
}`,zh:`import { VoiceAvatar } from "./ui/voice-avatar";

export function States() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceAvatar
        state="connecting"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceAvatar
        state="listening"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceAvatar
        state="thinking"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceAvatar
        state="speaking"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
    </div>
  );
}`,en:`import { VoiceAvatar } from "./ui/voice-avatar";

export function States() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceAvatar
        state="connecting"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceAvatar
        state="listening"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceAvatar
        state="thinking"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceAvatar
        state="speaking"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
    </div>
  );
}`,key:`voice-avatar.code.states`},needs:{parts:[],packages:[]},title:e.states,of:y}),(0,h.jsx)(l,{id:`muted`,code:{ja:`import { VoiceAvatar } from "./ui/voice-avatar";

export function Muted() {
  return (
    <VoiceAvatar
      state="listening"
      muted
      size={96}
      style={{ margin: "20px 28px" }}
    />
  );
}`,zh:`import { VoiceAvatar } from "./ui/voice-avatar";

export function Muted() {
  return (
    <VoiceAvatar
      state="listening"
      muted
      size={96}
      style={{ margin: "20px 28px" }}
    />
  );
}`,en:`import { VoiceAvatar } from "./ui/voice-avatar";

export function Muted() {
  return (
    <VoiceAvatar
      state="listening"
      muted
      size={96}
      style={{ margin: "20px 28px" }}
    />
  );
}`,key:`voice-avatar.code.muted`},needs:{parts:[],packages:[]},title:e.muted,of:b}),(0,h.jsx)(l,{id:`at-rest`,code:{ja:`import { VoiceAvatar } from "./ui/voice-avatar";

export function AtRest() {
  return (
    <VoiceAvatar
      state="speaking"
      paused
      size={96}
      style={{ margin: "20px 28px" }}
    />
  );
}`,zh:`import { VoiceAvatar } from "./ui/voice-avatar";

export function AtRest() {
  return (
    <VoiceAvatar
      state="speaking"
      paused
      size={96}
      style={{ margin: "20px 28px" }}
    />
  );
}`,en:`import { VoiceAvatar } from "./ui/voice-avatar";

export function AtRest() {
  return (
    <VoiceAvatar
      state="speaking"
      paused
      size={96}
      style={{ margin: "20px 28px" }}
    />
  );
}`,key:`voice-avatar.code.at-rest`},needs:{parts:[],packages:[]},title:e.atRest,of:x}),(0,h.jsx)(l,{id:`sizes`,code:{ja:`import { VoiceAvatar } from "./ui/voice-avatar";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceAvatar
        state="speaking"
        level={0.5}
        size={40}
        style={{ margin: "12px 16px" }}
      />
      <VoiceAvatar
        state="speaking"
        level={0.5}
        size={72}
        style={{ margin: "20px 28px" }}
      />
      <VoiceAvatar
        state="speaking"
        level={0.5}
        size={140}
        style={{ margin: "32px 40px" }}
      />
    </div>
  );
}`,zh:`import { VoiceAvatar } from "./ui/voice-avatar";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceAvatar
        state="speaking"
        level={0.5}
        size={40}
        style={{ margin: "12px 16px" }}
      />
      <VoiceAvatar
        state="speaking"
        level={0.5}
        size={72}
        style={{ margin: "20px 28px" }}
      />
      <VoiceAvatar
        state="speaking"
        level={0.5}
        size={140}
        style={{ margin: "32px 40px" }}
      />
    </div>
  );
}`,en:`import { VoiceAvatar } from "./ui/voice-avatar";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceAvatar
        state="speaking"
        level={0.5}
        size={40}
        style={{ margin: "12px 16px" }}
      />
      <VoiceAvatar
        state="speaking"
        level={0.5}
        size={72}
        style={{ margin: "20px 28px" }}
      />
      <VoiceAvatar
        state="speaking"
        level={0.5}
        size={140}
        style={{ margin: "32px 40px" }}
      />
    </div>
  );
}`,key:`voice-avatar.code.sizes`},needs:{parts:[],packages:[]},title:e.sizes,of:S}),(0,h.jsx)(l,{id:`talking`,code:{ja:`import { AudioLines, Ear, Plug } from "lucide-react";
import { useState } from "react";
import { ThinkingIcon } from "./ui/agent-icons";
import { SegmentedControl } from "./ui/segmented-control";
import { VoiceAvatar, type VoiceState } from "./ui/voice-avatar";

function voice() {
  const now = performance.now();
  return now % 3600 < 2400 ? 0.2 + 0.7 * Math.abs(Math.sin(now / 90)) : 0;
}

export function Talking() {
  const [state, setState] = useState<VoiceState>("listening");
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: 56,
        paddingBlockStart: 40,
      }}
    >
      <VoiceAvatar state={state} level={voice} />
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
    </div>
  );
}`,zh:`import { AudioLines, Ear, Plug } from "lucide-react";
import { useState } from "react";
import { ThinkingIcon } from "./ui/agent-icons";
import { SegmentedControl } from "./ui/segmented-control";
import { VoiceAvatar, type VoiceState } from "./ui/voice-avatar";

function voice() {
  const now = performance.now();
  return now % 3600 < 2400 ? 0.2 + 0.7 * Math.abs(Math.sin(now / 90)) : 0;
}

export function Talking() {
  const [state, setState] = useState<VoiceState>("listening");
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: 56,
        paddingBlockStart: 40,
      }}
    >
      <VoiceAvatar state={state} level={voice} />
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
    </div>
  );
}`,en:`import { AudioLines, Ear, Plug } from "lucide-react";
import { useState } from "react";
import { ThinkingIcon } from "./ui/agent-icons";
import { SegmentedControl } from "./ui/segmented-control";
import { VoiceAvatar, type VoiceState } from "./ui/voice-avatar";

function voice() {
  const now = performance.now();
  return now % 3600 < 2400 ? 0.2 + 0.7 * Math.abs(Math.sin(now / 90)) : 0;
}

export function Talking() {
  const [state, setState] = useState<VoiceState>("listening");
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: 56,
        paddingBlockStart: 40,
      }}
    >
      <VoiceAvatar state={state} level={voice} />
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
    </div>
  );
}`,key:`voice-avatar.code.talking`},needs:{parts:[`agent-icons`,`segmented-control`],packages:[]},title:e.scene,note:e.sceneNote,of:w})]})}export{T as default,g as meta,_ as texts};