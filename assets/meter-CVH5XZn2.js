import{n as e,r as t,t as n}from"./meter-CdQhDa3Z.js";import{S as r,Xi as i,Zi as a,b as o,du as s,x as c}from"./index-GCj3aPmc.js";var l=s(),u={title:{ja:`メーター`,zh:`计量条`,en:`Meter`},group:`status`},d=a({ja:{basic:`基本`,withLabel:`ラベルと現在値`,tones:`トーン`,tonesNote:`上限に対する現在の使用量を示します。処理の進行状況にはプログレスバーを使います。`,usage:`使用量`,scene:`ストレージ使用量`,sceneNote:`上限はそれぞれ50GBです。`,audio:`録音データ`,attached:`添付ファイル`,exported:`書き出し`},zh:{basic:`基本用法`,withLabel:`带标签与数值`,tones:`色调`,tonesNote:`显示用量占总额度的比例。要显示任务完成进度，请用进度条。`,usage:`用量`,scene:`存储空间`,sceneNote:`每一类最多可用 50 GB。`,audio:`录音`,attached:`附件`,exported:`导出文件`},en:{basic:`Basic`,withLabel:`With label and value`,tones:`Tones`,tonesNote:`Use Meter for usage against a fixed quota, and Progress for tasks moving toward completion.`,usage:`Usage`,scene:`Storage`,sceneNote:`Each category has a 50 GB limit.`,audio:`Recordings`,attached:`Attachments`,exported:`Exports`}},`meter.texts`);function f(){let e=i(d);return(0,l.jsx)(n,{value:60,label:e.usage,style:{width:320}})}function p(){let e=i(d);return(0,l.jsxs)(r,{by:`tone`,wide:!0,children:[(0,l.jsx)(n,{tone:`accent`,value:20,label:e.usage,style:{width:200}}),(0,l.jsx)(n,{tone:`success`,value:36,label:e.usage,style:{width:200}}),(0,l.jsx)(n,{tone:`ai`,value:52,label:e.usage,style:{width:200}}),(0,l.jsx)(n,{tone:`warning`,value:68,label:e.usage,style:{width:200}}),(0,l.jsx)(n,{tone:`danger`,value:84,label:e.usage,style:{width:200}})]})}function m(){let r=i(d);return(0,l.jsxs)(n,{value:41.2,max:50,style:{width:360},children:[(0,l.jsx)(e,{children:r.attached}),(0,l.jsx)(t,{children:()=>`41.2 GB`})]})}function h(){let r=i(d);return(0,l.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:360},children:[(0,l.jsxs)(n,{value:18.4,max:50,tone:`accent`,children:[(0,l.jsx)(e,{children:r.audio}),(0,l.jsx)(t,{children:()=>`18.4 GB`})]}),(0,l.jsxs)(n,{value:41.2,max:50,tone:`warning`,children:[(0,l.jsx)(e,{children:r.attached}),(0,l.jsx)(t,{children:()=>`41.2 GB`})]}),(0,l.jsxs)(n,{value:2.6,max:50,tone:`success`,children:[(0,l.jsx)(e,{children:r.exported}),(0,l.jsx)(t,{children:()=>`2.6 GB`})]})]})}function g(){let e=i(d);return(0,l.jsxs)(c,{children:[(0,l.jsx)(o,{id:`basic`,code:{ja:`import { Meter } from "./ui/meter";

export function Basic() {
  return <Meter value={60} label="使用量" style={{ width: 320 }} />;
}`,zh:`import { Meter } from "./ui/meter";

export function Basic() {
  return <Meter value={60} label="用量" style={{ width: 320 }} />;
}`,en:`import { Meter } from "./ui/meter";

export function Basic() {
  return <Meter value={60} label="Usage" style={{ width: 320 }} />;
}`,key:`meter.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.tonesNote,of:f}),(0,l.jsx)(o,{id:`tones`,code:{ja:`import { Meter } from "./ui/meter";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Meter tone="accent" value={20} label="使用量" style={{ width: 200 }} />
      <Meter tone="success" value={36} label="使用量" style={{ width: 200 }} />
      <Meter tone="ai" value={52} label="使用量" style={{ width: 200 }} />
      <Meter tone="warning" value={68} label="使用量" style={{ width: 200 }} />
      <Meter tone="danger" value={84} label="使用量" style={{ width: 200 }} />
    </div>
  );
}`,zh:`import { Meter } from "./ui/meter";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Meter tone="accent" value={20} label="用量" style={{ width: 200 }} />
      <Meter tone="success" value={36} label="用量" style={{ width: 200 }} />
      <Meter tone="ai" value={52} label="用量" style={{ width: 200 }} />
      <Meter tone="warning" value={68} label="用量" style={{ width: 200 }} />
      <Meter tone="danger" value={84} label="用量" style={{ width: 200 }} />
    </div>
  );
}`,en:`import { Meter } from "./ui/meter";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Meter tone="accent" value={20} label="Usage" style={{ width: 200 }} />
      <Meter tone="success" value={36} label="Usage" style={{ width: 200 }} />
      <Meter tone="ai" value={52} label="Usage" style={{ width: 200 }} />
      <Meter tone="warning" value={68} label="Usage" style={{ width: 200 }} />
      <Meter tone="danger" value={84} label="Usage" style={{ width: 200 }} />
    </div>
  );
}`,key:`meter.code.tones`},needs:{parts:[],packages:[]},title:e.tones,of:p}),(0,l.jsx)(o,{id:`with-label`,code:{ja:`import { Meter, MeterLabel, MeterValue } from "./ui/meter";

export function WithLabel() {
  return (
    <Meter value={41.2} max={50} style={{ width: 360 }}>
      <MeterLabel>添付ファイル</MeterLabel>
      <MeterValue>{() => "41.2 GB"}</MeterValue>
    </Meter>
  );
}`,zh:`import { Meter, MeterLabel, MeterValue } from "./ui/meter";

export function WithLabel() {
  return (
    <Meter value={41.2} max={50} style={{ width: 360 }}>
      <MeterLabel>附件</MeterLabel>
      <MeterValue>{() => "41.2 GB"}</MeterValue>
    </Meter>
  );
}`,en:`import { Meter, MeterLabel, MeterValue } from "./ui/meter";

export function WithLabel() {
  return (
    <Meter value={41.2} max={50} style={{ width: 360 }}>
      <MeterLabel>Attachments</MeterLabel>
      <MeterValue>{() => "41.2 GB"}</MeterValue>
    </Meter>
  );
}`,key:`meter.code.with-label`},needs:{parts:[],packages:[]},title:e.withLabel,of:m}),(0,l.jsx)(o,{id:`storage`,code:{ja:`import { Meter, MeterLabel, MeterValue } from "./ui/meter";

export function Storage() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Meter value={18.4} max={50} tone="accent">
        <MeterLabel>録音データ</MeterLabel>
        <MeterValue>{() => "18.4 GB"}</MeterValue>
      </Meter>
      <Meter value={41.2} max={50} tone="warning">
        <MeterLabel>添付ファイル</MeterLabel>
        <MeterValue>{() => "41.2 GB"}</MeterValue>
      </Meter>
      <Meter value={2.6} max={50} tone="success">
        <MeterLabel>書き出し</MeterLabel>
        <MeterValue>{() => "2.6 GB"}</MeterValue>
      </Meter>
    </div>
  );
}`,zh:`import { Meter, MeterLabel, MeterValue } from "./ui/meter";

export function Storage() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Meter value={18.4} max={50} tone="accent">
        <MeterLabel>录音</MeterLabel>
        <MeterValue>{() => "18.4 GB"}</MeterValue>
      </Meter>
      <Meter value={41.2} max={50} tone="warning">
        <MeterLabel>附件</MeterLabel>
        <MeterValue>{() => "41.2 GB"}</MeterValue>
      </Meter>
      <Meter value={2.6} max={50} tone="success">
        <MeterLabel>导出文件</MeterLabel>
        <MeterValue>{() => "2.6 GB"}</MeterValue>
      </Meter>
    </div>
  );
}`,en:`import { Meter, MeterLabel, MeterValue } from "./ui/meter";

export function Storage() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Meter value={18.4} max={50} tone="accent">
        <MeterLabel>Recordings</MeterLabel>
        <MeterValue>{() => "18.4 GB"}</MeterValue>
      </Meter>
      <Meter value={41.2} max={50} tone="warning">
        <MeterLabel>Attachments</MeterLabel>
        <MeterValue>{() => "41.2 GB"}</MeterValue>
      </Meter>
      <Meter value={2.6} max={50} tone="success">
        <MeterLabel>Exports</MeterLabel>
        <MeterValue>{() => "2.6 GB"}</MeterValue>
      </Meter>
    </div>
  );
}`,key:`meter.code.storage`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:h})]})}export{g as default,u as meta,d as texts};