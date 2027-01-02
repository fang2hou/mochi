import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Ji as t,L as n,S as r,Wd as i,Yi as a,b as o,lu as s,x as c}from"./index-CM4ERr-A.js";import{t as l}from"./toggle-BHpKPTWW.js";import{t as u}from"./audio-visualizer-8jVJv0eu.js";var d=e(i(),1),f=s(),p={title:{ja:`オーディオビジュアライザー`,zh:`音频可视化`,en:`Audio visualizer`},group:`voice`},m=a({ja:{basic:`基本`,silent:`無音`,quiet:`小音量`,loud:`大音量`,slider:`音量の調整`,scene:`音声に合わせた動き`,sceneNote:`OS で動きを減らす設定にしている場合は、静止した1本のバーになります。`,speak:`話す`,states:`サイズ`,level:`音量`},zh:{basic:`基本用法`,silent:`静音`,quiet:`小声`,loud:`大声`,slider:`手动调节音量`,scene:`随音量变化`,sceneNote:`静音时收为一排圆点；系统开启“减弱动态效果”时改为静态横条。`,speak:`说话`,states:`音量`,level:`音量`},en:{basic:`Basic`,silent:`Silent`,quiet:`Quiet`,loud:`Loud`,slider:`With slider`,scene:`Speaking`,sceneNote:`Bars pulse outward from the center with voice volume and rest flat in silence. With reduced motion enabled, it renders a single static bar.`,speak:`Speak`,states:`Level`,level:`Level`}},`audio-visualizer.texts`);function h(){return(0,f.jsx)(u,{level:.6,style:{width:160}})}function g(){return(0,f.jsx)(r,{by:`level`,children:(0,f.jsx)(u,{level:0,style:{width:160}})})}function _(){return(0,f.jsx)(r,{by:`level`,children:(0,f.jsx)(u,{level:.3,style:{width:160}})})}function v(){return(0,f.jsx)(r,{by:`level`,children:(0,f.jsx)(u,{level:1,style:{width:160}})})}function y(){let e=t(m),[r,i]=(0,d.useState)(.6);return(0,f.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:`var(--space-8)`,width:320},children:[(0,f.jsx)(u,{level:r,style:{width:160}}),(0,f.jsx)(n,{label:e.level,showValue:!0,min:0,max:1,step:.05,value:r,onValueChange:i,style:{width:`100%`}})]})}function b(){return .2+.7*Math.abs(Math.sin(performance.now()/90))}function x(){let e=t(m),[n,r]=(0,d.useState)(!0);return(0,f.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:`var(--space-8)`},children:[(0,f.jsx)(u,{level:()=>n?b():0,style:{width:160}}),(0,f.jsx)(l,{pressed:n,onPressedChange:r,children:e.speak})]})}function S(){let e=t(m);return(0,f.jsxs)(c,{children:[(0,f.jsx)(o,{id:`basic`,code:{ja:`import { AudioVisualizer } from "./ui/audio-visualizer";

export function Basic() {
  return <AudioVisualizer level={0.6} style={{ width: 160 }} />;
}`,zh:`import { AudioVisualizer } from "./ui/audio-visualizer";

export function Basic() {
  return <AudioVisualizer level={0.6} style={{ width: 160 }} />;
}`,en:`import { AudioVisualizer } from "./ui/audio-visualizer";

export function Basic() {
  return <AudioVisualizer level={0.6} style={{ width: 160 }} />;
}`,key:`audio-visualizer.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:h}),(0,f.jsx)(o,{id:`silent`,code:{ja:`import { AudioVisualizer } from "./ui/audio-visualizer";

export function Silent() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <AudioVisualizer level={0} style={{ width: 160 }} />
    </div>
  );
}`,zh:`import { AudioVisualizer } from "./ui/audio-visualizer";

export function Silent() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <AudioVisualizer level={0} style={{ width: 160 }} />
    </div>
  );
}`,en:`import { AudioVisualizer } from "./ui/audio-visualizer";

export function Silent() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <AudioVisualizer level={0} style={{ width: 160 }} />
    </div>
  );
}`,key:`audio-visualizer.code.silent`},needs:{parts:[],packages:[]},title:e.silent,of:g}),(0,f.jsx)(o,{id:`quiet`,code:{ja:`import { AudioVisualizer } from "./ui/audio-visualizer";

export function Quiet() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <AudioVisualizer level={0.3} style={{ width: 160 }} />
    </div>
  );
}`,zh:`import { AudioVisualizer } from "./ui/audio-visualizer";

export function Quiet() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <AudioVisualizer level={0.3} style={{ width: 160 }} />
    </div>
  );
}`,en:`import { AudioVisualizer } from "./ui/audio-visualizer";

export function Quiet() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <AudioVisualizer level={0.3} style={{ width: 160 }} />
    </div>
  );
}`,key:`audio-visualizer.code.quiet`},needs:{parts:[],packages:[]},title:e.quiet,of:_}),(0,f.jsx)(o,{id:`loud`,code:{ja:`import { AudioVisualizer } from "./ui/audio-visualizer";

export function Loud() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <AudioVisualizer level={1} style={{ width: 160 }} />
    </div>
  );
}`,zh:`import { AudioVisualizer } from "./ui/audio-visualizer";

export function Loud() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <AudioVisualizer level={1} style={{ width: 160 }} />
    </div>
  );
}`,en:`import { AudioVisualizer } from "./ui/audio-visualizer";

export function Loud() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <AudioVisualizer level={1} style={{ width: 160 }} />
    </div>
  );
}`,key:`audio-visualizer.code.loud`},needs:{parts:[],packages:[]},title:e.loud,of:v}),(0,f.jsx)(o,{id:`with-slider`,code:{ja:`import { useState } from "react";
import { Slider } from "./ui/slider";
import { AudioVisualizer } from "./ui/audio-visualizer";

export function WithSlider() {
  const [level, setLevel] = useState(0.6);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 320,
      }}
    >
      <AudioVisualizer level={level} style={{ width: 160 }} />
      <Slider
        label="音量"
        showValue
        min={0}
        max={1}
        step={0.05}
        value={level}
        onValueChange={setLevel}
        style={{ width: "100%" }}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Slider } from "./ui/slider";
import { AudioVisualizer } from "./ui/audio-visualizer";

export function WithSlider() {
  const [level, setLevel] = useState(0.6);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 320,
      }}
    >
      <AudioVisualizer level={level} style={{ width: 160 }} />
      <Slider
        label="音量"
        showValue
        min={0}
        max={1}
        step={0.05}
        value={level}
        onValueChange={setLevel}
        style={{ width: "100%" }}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Slider } from "./ui/slider";
import { AudioVisualizer } from "./ui/audio-visualizer";

export function WithSlider() {
  const [level, setLevel] = useState(0.6);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 320,
      }}
    >
      <AudioVisualizer level={level} style={{ width: 160 }} />
      <Slider
        label="Level"
        showValue
        min={0}
        max={1}
        step={0.05}
        value={level}
        onValueChange={setLevel}
        style={{ width: "100%" }}
      />
    </div>
  );
}`,key:`audio-visualizer.code.with-slider`},needs:{parts:[`slider`],packages:[]},title:e.slider,of:y}),(0,f.jsx)(o,{id:`speaking`,code:{ja:`import { useState } from "react";
import { Toggle } from "./ui/toggle";
import { AudioVisualizer } from "./ui/audio-visualizer";

function murmur() {
  return 0.2 + 0.7 * Math.abs(Math.sin(performance.now() / 90));
}

export function Speaking() {
  const [speaks, setSpeaks] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <AudioVisualizer
        level={() => (speaks ? murmur() : 0)}
        style={{ width: 160 }}
      />
      <Toggle pressed={speaks} onPressedChange={setSpeaks}>
        話す
      </Toggle>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Toggle } from "./ui/toggle";
import { AudioVisualizer } from "./ui/audio-visualizer";

function murmur() {
  return 0.2 + 0.7 * Math.abs(Math.sin(performance.now() / 90));
}

export function Speaking() {
  const [speaks, setSpeaks] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <AudioVisualizer
        level={() => (speaks ? murmur() : 0)}
        style={{ width: 160 }}
      />
      <Toggle pressed={speaks} onPressedChange={setSpeaks}>
        说话
      </Toggle>
    </div>
  );
}`,en:`import { useState } from "react";
import { Toggle } from "./ui/toggle";
import { AudioVisualizer } from "./ui/audio-visualizer";

function murmur() {
  return 0.2 + 0.7 * Math.abs(Math.sin(performance.now() / 90));
}

export function Speaking() {
  const [speaks, setSpeaks] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <AudioVisualizer
        level={() => (speaks ? murmur() : 0)}
        style={{ width: 160 }}
      />
      <Toggle pressed={speaks} onPressedChange={setSpeaks}>
        Speak
      </Toggle>
    </div>
  );
}`,key:`audio-visualizer.code.speaking`},needs:{parts:[`toggle`],packages:[]},title:e.scene,note:e.sceneNote,of:x})]})}export{S as default,p as meta,m as texts};