import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{$l as t,Ji as n,Wd as r,Yi as i,b as a,lu as o,x as s}from"./index-CM4ERr-A.js";import{t as c}from"./recording-CLmQ1-Sk.js";var l=e(r(),1),u=o(),d={title:{ja:`録音再生と文字起こし`,zh:`录音回放与逐字稿`,en:`Recording and transcript`},group:`voice`},f=i({ja:{playing:`録音を再生する`,playingNote:`この例は音声の代わりにタイマーで動いています。実際の音声では position に () => audio.currentTime * 1000 を渡します。`,hearing:`文字起こしの途中経過`,hearingNote:`どこまで聞き取ったかを heardMs で渡すと、そこまでのテキストと目印が表示されます。`,gap:`聞き取れない箇所がある場合`,wave:`波形のみ`,label:`生花店との通話`,one:`12卓分の装花をお願いします。`,two:`香りの強すぎない花にしてください。`,three:`当日は16時までに搬入をお願いします。`,tables:`12卓分`,smell:`強い香りは避ける`,time:`16時までに搬入`,again:`最初からやり直す`},zh:{playing:`播放录音`,playingNote:`示例没有附带音频，用计时器模拟进度。接入真实音频时，把 position 设为 () => audio.currentTime * 1000。`,hearing:`边听边转写`,hearingNote:`heardMs 指定已完成转写的时间点（毫秒）。逐字稿和时间标记只显示到该位置。`,gap:`含有听不清的片段`,wave:`仅显示波形`,label:`与花店的通话`,one:`我们需要订十二桌的桌花。`,two:`麻烦别选香味太浓的花。`,three:`另外四点前一定要全部送到。`,tables:`十二桌桌花`,smell:`不要浓香`,time:`16:00 前送到`,again:`重新开始`},en:{playing:`Playing a recording`,playingNote:`This preview runs on a timer without audio. For real audio, pass () => audio.currentTime * 1000 to position.`,hearing:`Transcribing in progress`,hearingNote:`heardMs sets how far transcription has reached; words and marks appear up to that point.`,gap:`Inaudible sections`,wave:`Waveform only`,label:`Call with the florist`,one:`We need flowers for twelve tables.`,two:`Nothing that smells too strong, please.`,three:`And everything needs to be there by four.`,tables:`Twelve tables`,smell:`No strong scents`,time:`Delivery by 4:00 PM`,again:`Start over`}},`recording.texts`),p=Array.from({length:80},(e,t)=>.2+.7*Math.abs(Math.sin(t*.7)*Math.cos(t)));function m(){let e=n(f),[t,r]=(0,l.useState)(!1),[i,a]=(0,l.useState)(),[o,s]=(0,l.useState)(0),d=(0,l.useRef)(0),m=()=>t?Math.min(24e3,o+performance.now()-d.current):o,h=(e,t)=>{d.current=performance.now(),s(e),r(t)};return(0,u.jsx)(c,{style:{width:520},label:e.label,durationMs:24e3,levels:p,position:m,playing:t,onPlayingChange:e=>h(m(),e),onSeek:e=>h(e,t),words:[{start:1e3,text:e.one},{start:9e3,text:e.two},{start:17e3,text:e.three}],marks:[{id:`tables`,at:1e3,label:e.tables},{id:`smell`,at:9e3,label:e.smell},{id:`time`,at:17e3,label:e.time}],currentMark:i,onMark:e=>{a(e),h({tables:1e3,smell:9e3,time:17e3}[e]??0,!0)}})}function h(){let e=n(f),[r,i]=(0,l.useState)(12e3);return(0,l.useEffect)(()=>{if(r>=24e3)return;let e=setTimeout(()=>i(r+750),250);return()=>clearTimeout(e)},[r]),(0,u.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-6)`,width:520},children:[(0,u.jsx)(t,{tone:`secondary`,style:{justifySelf:`start`},onClick:()=>i(0),children:e.again}),(0,u.jsx)(c,{label:e.label,durationMs:24e3,levels:p,position:0,heardMs:r,words:[{start:1e3,text:e.one},{start:9e3,text:e.two},{start:17e3,text:e.three}]})]})}function g(){let e=n(f);return(0,u.jsx)(c,{style:{width:520},label:e.label,durationMs:24e3,levels:p,position:9e3,words:[{start:1e3,text:e.one},{start:17e3,text:e.three}],gaps:[{start:9e3,end:13e3}]})}function _(){let e=n(f),[t,r]=(0,l.useState)(8e3);return(0,u.jsx)(c,{style:{width:520},label:e.label,durationMs:24e3,levels:p,position:t,onSeek:r})}function v(){let e=n(f);return(0,u.jsxs)(s,{children:[(0,u.jsx)(a,{id:`playing`,code:{ja:`import { useRef, useState } from "react";
import { Recording } from "./ui/recording";

const levels = Array.from(
  { length: 80 },
  (_, index) => 0.2 + 0.7 * Math.abs(Math.sin(index * 0.7) * Math.cos(index)),
);

export function Playing() {
  const [playing, setPlaying] = useState(false);
  const [mark, setMark] = useState<string>();
  const [from, setFrom] = useState(0);
  const began = useRef(0);
  const now = () =>
    playing ? Math.min(24_000, from + performance.now() - began.current) : from;
  const goTo = (at: number, plays: boolean) => {
    began.current = performance.now();
    setFrom(at);
    setPlaying(plays);
  };
  return (
    <Recording
      style={{ width: 520 }}
      label="生花店との通話"
      durationMs={24_000}
      levels={levels}
      position={now}
      playing={playing}
      onPlayingChange={(plays) => goTo(now(), plays)}
      onSeek={(at) => goTo(at, playing)}
      words={[
        { start: 1000, text: "12卓分の装花をお願いします。" },
        { start: 9000, text: "香りの強すぎない花にしてください。" },
        { start: 17_000, text: "当日は16時までに搬入をお願いします。" },
      ]}
      marks={[
        { id: "tables", at: 1000, label: "12卓分" },
        { id: "smell", at: 9000, label: "強い香りは避ける" },
        { id: "time", at: 17_000, label: "16時までに搬入" },
      ]}
      currentMark={mark}
      onMark={(id) => {
        setMark(id);
        goTo({ tables: 1000, smell: 9000, time: 17_000 }[id] ?? 0, true);
      }}
    />
  );
}`,zh:`import { useRef, useState } from "react";
import { Recording } from "./ui/recording";

const levels = Array.from(
  { length: 80 },
  (_, index) => 0.2 + 0.7 * Math.abs(Math.sin(index * 0.7) * Math.cos(index)),
);

export function Playing() {
  const [playing, setPlaying] = useState(false);
  const [mark, setMark] = useState<string>();
  const [from, setFrom] = useState(0);
  const began = useRef(0);
  const now = () =>
    playing ? Math.min(24_000, from + performance.now() - began.current) : from;
  const goTo = (at: number, plays: boolean) => {
    began.current = performance.now();
    setFrom(at);
    setPlaying(plays);
  };
  return (
    <Recording
      style={{ width: 520 }}
      label="与花店的通话"
      durationMs={24_000}
      levels={levels}
      position={now}
      playing={playing}
      onPlayingChange={(plays) => goTo(now(), plays)}
      onSeek={(at) => goTo(at, playing)}
      words={[
        { start: 1000, text: "我们需要订十二桌的桌花。" },
        { start: 9000, text: "麻烦别选香味太浓的花。" },
        { start: 17_000, text: "另外四点前一定要全部送到。" },
      ]}
      marks={[
        { id: "tables", at: 1000, label: "十二桌桌花" },
        { id: "smell", at: 9000, label: "不要浓香" },
        { id: "time", at: 17_000, label: "16:00 前送到" },
      ]}
      currentMark={mark}
      onMark={(id) => {
        setMark(id);
        goTo({ tables: 1000, smell: 9000, time: 17_000 }[id] ?? 0, true);
      }}
    />
  );
}`,en:`import { useRef, useState } from "react";
import { Recording } from "./ui/recording";

const levels = Array.from(
  { length: 80 },
  (_, index) => 0.2 + 0.7 * Math.abs(Math.sin(index * 0.7) * Math.cos(index)),
);

export function Playing() {
  const [playing, setPlaying] = useState(false);
  const [mark, setMark] = useState<string>();
  const [from, setFrom] = useState(0);
  const began = useRef(0);
  const now = () =>
    playing ? Math.min(24_000, from + performance.now() - began.current) : from;
  const goTo = (at: number, plays: boolean) => {
    began.current = performance.now();
    setFrom(at);
    setPlaying(plays);
  };
  return (
    <Recording
      style={{ width: 520 }}
      label="Call with the florist"
      durationMs={24_000}
      levels={levels}
      position={now}
      playing={playing}
      onPlayingChange={(plays) => goTo(now(), plays)}
      onSeek={(at) => goTo(at, playing)}
      words={[
        { start: 1000, text: "We need flowers for twelve tables." },
        { start: 9000, text: "Nothing that smells too strong, please." },
        { start: 17_000, text: "And everything needs to be there by four." },
      ]}
      marks={[
        { id: "tables", at: 1000, label: "Twelve tables" },
        { id: "smell", at: 9000, label: "No strong scents" },
        { id: "time", at: 17_000, label: "Delivery by 4:00 PM" },
      ]}
      currentMark={mark}
      onMark={(id) => {
        setMark(id);
        goTo({ tables: 1000, smell: 9000, time: 17_000 }[id] ?? 0, true);
      }}
    />
  );
}`,key:`recording.code.playing`},needs:{parts:[],packages:[]},title:e.playing,note:e.playingNote,of:m}),(0,u.jsx)(a,{id:`hearing`,code:{ja:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Recording } from "./ui/recording";

const levels = Array.from(
  { length: 80 },
  (_, index) => 0.2 + 0.7 * Math.abs(Math.sin(index * 0.7) * Math.cos(index)),
);

export function Hearing() {
  const [heard, setHeard] = useState(12_000);
  useEffect(() => {
    if (heard >= 24_000) return undefined;
    const timer = setTimeout(() => setHeard(heard + 750), 250);
    return () => clearTimeout(timer);
  }, [heard]);
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 520 }}>
      <Button
        tone="secondary"
        style={{ justifySelf: "start" }}
        onClick={() => setHeard(0)}
      >
        最初からやり直す
      </Button>
      <Recording
        label="生花店との通話"
        durationMs={24_000}
        levels={levels}
        position={0}
        heardMs={heard}
        words={[
          { start: 1000, text: "12卓分の装花をお願いします。" },
          { start: 9000, text: "香りの強すぎない花にしてください。" },
          { start: 17_000, text: "当日は16時までに搬入をお願いします。" },
        ]}
      />
    </div>
  );
}`,zh:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Recording } from "./ui/recording";

const levels = Array.from(
  { length: 80 },
  (_, index) => 0.2 + 0.7 * Math.abs(Math.sin(index * 0.7) * Math.cos(index)),
);

export function Hearing() {
  const [heard, setHeard] = useState(12_000);
  useEffect(() => {
    if (heard >= 24_000) return undefined;
    const timer = setTimeout(() => setHeard(heard + 750), 250);
    return () => clearTimeout(timer);
  }, [heard]);
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 520 }}>
      <Button
        tone="secondary"
        style={{ justifySelf: "start" }}
        onClick={() => setHeard(0)}
      >
        重新开始
      </Button>
      <Recording
        label="与花店的通话"
        durationMs={24_000}
        levels={levels}
        position={0}
        heardMs={heard}
        words={[
          { start: 1000, text: "我们需要订十二桌的桌花。" },
          { start: 9000, text: "麻烦别选香味太浓的花。" },
          { start: 17_000, text: "另外四点前一定要全部送到。" },
        ]}
      />
    </div>
  );
}`,en:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Recording } from "./ui/recording";

const levels = Array.from(
  { length: 80 },
  (_, index) => 0.2 + 0.7 * Math.abs(Math.sin(index * 0.7) * Math.cos(index)),
);

export function Hearing() {
  const [heard, setHeard] = useState(12_000);
  useEffect(() => {
    if (heard >= 24_000) return undefined;
    const timer = setTimeout(() => setHeard(heard + 750), 250);
    return () => clearTimeout(timer);
  }, [heard]);
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 520 }}>
      <Button
        tone="secondary"
        style={{ justifySelf: "start" }}
        onClick={() => setHeard(0)}
      >
        Start over
      </Button>
      <Recording
        label="Call with the florist"
        durationMs={24_000}
        levels={levels}
        position={0}
        heardMs={heard}
        words={[
          { start: 1000, text: "We need flowers for twelve tables." },
          { start: 9000, text: "Nothing that smells too strong, please." },
          { start: 17_000, text: "And everything needs to be there by four." },
        ]}
      />
    </div>
  );
}`,key:`recording.code.hearing`},needs:{parts:[],packages:[]},title:e.hearing,note:e.hearingNote,of:h}),(0,u.jsx)(a,{id:`gap`,code:{ja:`import { Recording } from "./ui/recording";

const levels = Array.from(
  { length: 80 },
  (_, index) => 0.2 + 0.7 * Math.abs(Math.sin(index * 0.7) * Math.cos(index)),
);

export function Gap() {
  return (
    <Recording
      style={{ width: 520 }}
      label="生花店との通話"
      durationMs={24_000}
      levels={levels}
      position={9000}
      words={[
        { start: 1000, text: "12卓分の装花をお願いします。" },
        { start: 17_000, text: "当日は16時までに搬入をお願いします。" },
      ]}
      gaps={[{ start: 9000, end: 13_000 }]}
    />
  );
}`,zh:`import { Recording } from "./ui/recording";

const levels = Array.from(
  { length: 80 },
  (_, index) => 0.2 + 0.7 * Math.abs(Math.sin(index * 0.7) * Math.cos(index)),
);

export function Gap() {
  return (
    <Recording
      style={{ width: 520 }}
      label="与花店的通话"
      durationMs={24_000}
      levels={levels}
      position={9000}
      words={[
        { start: 1000, text: "我们需要订十二桌的桌花。" },
        { start: 17_000, text: "另外四点前一定要全部送到。" },
      ]}
      gaps={[{ start: 9000, end: 13_000 }]}
    />
  );
}`,en:`import { Recording } from "./ui/recording";

const levels = Array.from(
  { length: 80 },
  (_, index) => 0.2 + 0.7 * Math.abs(Math.sin(index * 0.7) * Math.cos(index)),
);

export function Gap() {
  return (
    <Recording
      style={{ width: 520 }}
      label="Call with the florist"
      durationMs={24_000}
      levels={levels}
      position={9000}
      words={[
        { start: 1000, text: "We need flowers for twelve tables." },
        { start: 17_000, text: "And everything needs to be there by four." },
      ]}
      gaps={[{ start: 9000, end: 13_000 }]}
    />
  );
}`,key:`recording.code.gap`},needs:{parts:[],packages:[]},title:e.gap,of:g}),(0,u.jsx)(a,{id:`wave-alone`,code:{ja:`import { useState } from "react";
import { Recording } from "./ui/recording";

const levels = Array.from(
  { length: 80 },
  (_, index) => 0.2 + 0.7 * Math.abs(Math.sin(index * 0.7) * Math.cos(index)),
);

export function WaveAlone() {
  const [at, setAt] = useState(8000);
  return (
    <Recording
      style={{ width: 520 }}
      label="生花店との通話"
      durationMs={24_000}
      levels={levels}
      position={at}
      onSeek={setAt}
    />
  );
}`,zh:`import { useState } from "react";
import { Recording } from "./ui/recording";

const levels = Array.from(
  { length: 80 },
  (_, index) => 0.2 + 0.7 * Math.abs(Math.sin(index * 0.7) * Math.cos(index)),
);

export function WaveAlone() {
  const [at, setAt] = useState(8000);
  return (
    <Recording
      style={{ width: 520 }}
      label="与花店的通话"
      durationMs={24_000}
      levels={levels}
      position={at}
      onSeek={setAt}
    />
  );
}`,en:`import { useState } from "react";
import { Recording } from "./ui/recording";

const levels = Array.from(
  { length: 80 },
  (_, index) => 0.2 + 0.7 * Math.abs(Math.sin(index * 0.7) * Math.cos(index)),
);

export function WaveAlone() {
  const [at, setAt] = useState(8000);
  return (
    <Recording
      style={{ width: 520 }}
      label="Call with the florist"
      durationMs={24_000}
      levels={levels}
      position={at}
      onSeek={setAt}
    />
  );
}`,key:`recording.code.wave-alone`},needs:{parts:[],packages:[]},title:e.wave,of:_})]})}export{v as default,d as meta,f as texts};