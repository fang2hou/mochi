import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Fn as t,Nn as n,Pn as r,S as i,Xi as a,Zi as o,b as s,du as c,qd as l,tu as u,x as d}from"./index-eVpQbN2Q.js";var f=e(l(),1),p=c(),m={title:{ja:`プログレスバー`,zh:`进度条`,en:`Progress`},group:`status`},h=o({ja:{basic:`基本`,labelled:`ラベルと現在値`,empty:`0%`,barely:`開始直後`,complete:`完了`,unknown:`不確定（indeterminate）`,tones:`トーン`,importing:`取り込みの進捗`,edges:`開始時と完了時`,edgesNote:`未開始から完了までと、割合がわからないときの表示を確認できます。`,loading:`読み込みの進捗`,scene:`資料の取り込み`,sceneNote:`数値が変わっても幅は変わりません。`,files:`資料を取り込んでいます`,done:(e,t)=>`${t}件中${e}件`,back:`1件戻す`,forward:`1件進める`},zh:{basic:`基本用法`,labelled:`带标签与数值`,empty:`未开始`,barely:`刚开始`,complete:`已完成`,unknown:`进度未知`,tones:`色调`,importing:`导入进度`,edges:`边界情况`,edgesNote:`包含未开始、刚开始、已完成和进度未知四种情况。`,loading:`加载进度`,scene:`导入资料`,sceneNote:`数字变化时宽度不变。`,files:`正在导入资料`,done:(e,t)=>`共 ${t} 份，已完成 ${e} 份`,back:`减少一份`,forward:`增加一份`},en:{basic:`Basic`,labelled:`With label and value`,empty:`Empty`,barely:`Near zero`,complete:`Complete`,unknown:`Indeterminate`,tones:`Tones`,importing:`Import progress`,edges:`Edge cases`,edgesNote:`Handles 0%, values near zero, 100%, and indeterminate loading cleanly.`,loading:`Loading progress`,scene:`Importing files`,sceneNote:`The counter keeps a steady width as numbers update, preventing layout shift.`,files:`Importing files`,done:(e,t)=>`${e} of ${t}`,back:`Step back`,forward:`Step forward`}},`progress.texts`);function g(){let e=a(h);return(0,p.jsx)(n,{value:40,label:e.loading,style:{width:320}})}function _(){let e=a(h);return(0,p.jsxs)(i,{by:`tone`,wide:!0,children:[(0,p.jsx)(n,{tone:`success`,value:18,label:e.importing}),(0,p.jsx)(n,{tone:`accent`,value:36,label:e.importing}),(0,p.jsx)(n,{tone:`ai`,value:54,label:e.importing}),(0,p.jsx)(n,{tone:`warning`,value:72,label:e.importing}),(0,p.jsx)(n,{tone:`danger`,value:90,label:e.importing})]})}function v(){let e=a(h);return(0,p.jsx)(`div`,{style:{width:320},children:(0,p.jsxs)(n,{value:45,children:[(0,p.jsx)(r,{children:e.files}),(0,p.jsx)(t,{})]})})}function y(){let e=a(h);return(0,p.jsx)(i,{by:`value`,children:(0,p.jsx)(n,{value:0,label:e.loading,style:{width:320}})})}function b(){let e=a(h);return(0,p.jsx)(i,{by:`value`,children:(0,p.jsx)(n,{value:2,label:e.loading,style:{width:320}})})}function x(){let e=a(h);return(0,p.jsx)(i,{by:`value`,children:(0,p.jsx)(n,{value:100,label:e.loading,style:{width:320}})})}function S(){let e=a(h);return(0,p.jsx)(i,{by:`value`,children:(0,p.jsx)(n,{value:null,label:e.loading,style:{width:320}})})}function C(){let e=a(h),[i,o]=(0,f.useState)(3);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:360},children:[(0,p.jsxs)(n,{value:i,max:8,children:[(0,p.jsx)(r,{children:e.files}),(0,p.jsx)(t,{children:()=>e.done(i,8)})]}),(0,p.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`var(--space-4)`},children:[(0,p.jsx)(u,{tone:`ghost`,size:`small`,disabled:i===0,onClick:()=>o(i-1),children:e.back}),(0,p.jsx)(u,{tone:`primary`,size:`small`,disabled:i===8,onClick:()=>o(i+1),children:e.forward})]})]})}function w(){let e=a(h);return(0,p.jsxs)(d,{children:[(0,p.jsx)(s,{id:`basic`,code:{ja:`import { Progress } from "./ui/progress";

export function Basic() {
  return <Progress value={40} label="読み込みの進捗" style={{ width: 320 }} />;
}`,zh:`import { Progress } from "./ui/progress";

export function Basic() {
  return <Progress value={40} label="加载进度" style={{ width: 320 }} />;
}`,en:`import { Progress } from "./ui/progress";

export function Basic() {
  return (
    <Progress value={40} label="Loading progress" style={{ width: 320 }} />
  );
}`,key:`progress.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:g}),(0,p.jsx)(s,{id:`tones`,code:{ja:`import { Progress } from "./ui/progress";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress tone="success" value={18} label="取り込みの進捗" />
      <Progress tone="accent" value={36} label="取り込みの進捗" />
      <Progress tone="ai" value={54} label="取り込みの進捗" />
      <Progress tone="warning" value={72} label="取り込みの進捗" />
      <Progress tone="danger" value={90} label="取り込みの進捗" />
    </div>
  );
}`,zh:`import { Progress } from "./ui/progress";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress tone="success" value={18} label="导入进度" />
      <Progress tone="accent" value={36} label="导入进度" />
      <Progress tone="ai" value={54} label="导入进度" />
      <Progress tone="warning" value={72} label="导入进度" />
      <Progress tone="danger" value={90} label="导入进度" />
    </div>
  );
}`,en:`import { Progress } from "./ui/progress";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress tone="success" value={18} label="Import progress" />
      <Progress tone="accent" value={36} label="Import progress" />
      <Progress tone="ai" value={54} label="Import progress" />
      <Progress tone="warning" value={72} label="Import progress" />
      <Progress tone="danger" value={90} label="Import progress" />
    </div>
  );
}`,key:`progress.code.tones`},needs:{parts:[],packages:[]},title:e.tones,of:_}),(0,p.jsx)(s,{id:`labelled`,code:{ja:`import { Progress, ProgressLabel, ProgressValue } from "./ui/progress";

export function Labelled() {
  return (
    <div style={{ width: 320 }}>
      <Progress value={45}>
        <ProgressLabel>資料を取り込んでいます</ProgressLabel>
        <ProgressValue />
      </Progress>
    </div>
  );
}`,zh:`import { Progress, ProgressLabel, ProgressValue } from "./ui/progress";

export function Labelled() {
  return (
    <div style={{ width: 320 }}>
      <Progress value={45}>
        <ProgressLabel>正在导入资料</ProgressLabel>
        <ProgressValue />
      </Progress>
    </div>
  );
}`,en:`import { Progress, ProgressLabel, ProgressValue } from "./ui/progress";

export function Labelled() {
  return (
    <div style={{ width: 320 }}>
      <Progress value={45}>
        <ProgressLabel>Importing files</ProgressLabel>
        <ProgressValue />
      </Progress>
    </div>
  );
}`,key:`progress.code.labelled`},needs:{parts:[],packages:[]},title:e.labelled,of:v}),(0,p.jsx)(s,{id:`empty`,code:{ja:`import { Progress } from "./ui/progress";

export function Empty() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={0} label="読み込みの進捗" style={{ width: 320 }} />
    </div>
  );
}`,zh:`import { Progress } from "./ui/progress";

export function Empty() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={0} label="加载进度" style={{ width: 320 }} />
    </div>
  );
}`,en:`import { Progress } from "./ui/progress";

export function Empty() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={0} label="Loading progress" style={{ width: 320 }} />
    </div>
  );
}`,key:`progress.code.empty`},needs:{parts:[],packages:[]},title:e.empty,of:y}),(0,p.jsx)(s,{id:`barely-begun`,code:{ja:`import { Progress } from "./ui/progress";

export function BarelyBegun() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={2} label="読み込みの進捗" style={{ width: 320 }} />
    </div>
  );
}`,zh:`import { Progress } from "./ui/progress";

export function BarelyBegun() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={2} label="加载进度" style={{ width: 320 }} />
    </div>
  );
}`,en:`import { Progress } from "./ui/progress";

export function BarelyBegun() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={2} label="Loading progress" style={{ width: 320 }} />
    </div>
  );
}`,key:`progress.code.barely-begun`},needs:{parts:[],packages:[]},title:e.barely,of:b}),(0,p.jsx)(s,{id:`complete`,code:{ja:`import { Progress } from "./ui/progress";

export function Complete() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={100} label="読み込みの進捗" style={{ width: 320 }} />
    </div>
  );
}`,zh:`import { Progress } from "./ui/progress";

export function Complete() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={100} label="加载进度" style={{ width: 320 }} />
    </div>
  );
}`,en:`import { Progress } from "./ui/progress";

export function Complete() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={100} label="Loading progress" style={{ width: 320 }} />
    </div>
  );
}`,key:`progress.code.complete`},needs:{parts:[],packages:[]},title:e.complete,of:x}),(0,p.jsx)(s,{id:`unknown-length`,code:{ja:`import { Progress } from "./ui/progress";

export function UnknownLength() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={null} label="読み込みの進捗" style={{ width: 320 }} />
    </div>
  );
}`,zh:`import { Progress } from "./ui/progress";

export function UnknownLength() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={null} label="加载进度" style={{ width: 320 }} />
    </div>
  );
}`,en:`import { Progress } from "./ui/progress";

export function UnknownLength() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress value={null} label="Loading progress" style={{ width: 320 }} />
    </div>
  );
}`,key:`progress.code.unknown-length`},needs:{parts:[],packages:[]},title:e.unknown,of:S}),(0,p.jsx)(s,{id:`importing-files`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Progress, ProgressLabel, ProgressValue } from "./ui/progress";

export function ImportingFiles() {
  const [finished, setFinished] = useState(3);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Progress value={finished} max={8}>
        <ProgressLabel>資料を取り込んでいます</ProgressLabel>
        <ProgressValue>{() => \`\${8}件中\${finished}件\`}</ProgressValue>
      </Progress>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "var(--space-4)",
        }}
      >
        <Button
          tone="ghost"
          size="small"
          disabled={finished === 0}
          onClick={() => setFinished(finished - 1)}
        >
          1件戻す
        </Button>
        <Button
          tone="primary"
          size="small"
          disabled={finished === 8}
          onClick={() => setFinished(finished + 1)}
        >
          1件進める
        </Button>
      </div>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Progress, ProgressLabel, ProgressValue } from "./ui/progress";

export function ImportingFiles() {
  const [finished, setFinished] = useState(3);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Progress value={finished} max={8}>
        <ProgressLabel>正在导入资料</ProgressLabel>
        <ProgressValue>
          {() => \`共 \${8} 份，已完成 \${finished} 份\`}
        </ProgressValue>
      </Progress>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "var(--space-4)",
        }}
      >
        <Button
          tone="ghost"
          size="small"
          disabled={finished === 0}
          onClick={() => setFinished(finished - 1)}
        >
          减少一份
        </Button>
        <Button
          tone="primary"
          size="small"
          disabled={finished === 8}
          onClick={() => setFinished(finished + 1)}
        >
          增加一份
        </Button>
      </div>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Progress, ProgressLabel, ProgressValue } from "./ui/progress";

export function ImportingFiles() {
  const [finished, setFinished] = useState(3);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Progress value={finished} max={8}>
        <ProgressLabel>Importing files</ProgressLabel>
        <ProgressValue>{() => \`\${finished} of \${8}\`}</ProgressValue>
      </Progress>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "var(--space-4)",
        }}
      >
        <Button
          tone="ghost"
          size="small"
          disabled={finished === 0}
          onClick={() => setFinished(finished - 1)}
        >
          Step back
        </Button>
        <Button
          tone="primary"
          size="small"
          disabled={finished === 8}
          onClick={() => setFinished(finished + 1)}
        >
          Step forward
        </Button>
      </div>
    </div>
  );
}`,key:`progress.code.importing-files`},needs:{parts:[`button`],packages:[]},title:e.scene,note:e.sceneNote,of:C})]})}export{w as default,m as meta,h as texts};