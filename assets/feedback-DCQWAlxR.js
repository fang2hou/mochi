import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Fd as t,Jd as n,Kd as r,Qi as i,Sr as a,Ul as o,Wd as s,Zi as c,b as l,br as u,fu as d,nu as f,x as p,xr as m,yr as h}from"./index-DU5dCm-t.js";import{t as g}from"./refresh-cw-5bSXJJRL.js";var _={name:`save`,size:24,node:[[`path`,{d:`M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z`,key:`1c8476`}],[`path`,{d:`M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7`,key:`1ydtos`}],[`path`,{d:`M7 3v4a1 1 0 0 0 1 1h7`,key:`t51u73`}]]};_.node;var v=r(_),y=e(n(),1),b=d(),x={title:{ja:`フィードバックボタン`,zh:`状态反馈按钮`,en:`Feedback button`},group:`actions`},S=i({ja:{basic:`基本`,atRest:`待機中`,workingTitle:`処理中`,doneTitle:`完了`,failedTitle:`失敗`,failedNote:`スクリーンリーダーに通知され、すぐに押し直せます。`,notSaved:`保存できませんでした`,thinking:`処理中のドット`,check:`完了のチェックマーク`,states:`状態`,statesNote:`処理中から完了までボタンの幅が変わらないため、周囲の要素がずれません。`,saveChanges:`変更を保存`,copy:`コピー`,rewrite:`書き直す`,alone:`パーツ単体`,drafting:`下書きを作成中`,working:`処理中`,again:`もう一度再生`,scene:`保存やコピーのボタン`,sceneNote:``,saving:`保存中`,saved:`保存しました`,copyMinutes:`議事録をコピー`,copying:`コピー中`,copied:`コピーしました`,summarise:`要約を作成`,writing:`作成中`,written:`作成しました`},zh:{basic:`基本用法`,atRest:`默认`,workingTitle:`处理中`,doneTitle:`已完成`,failedTitle:`失败`,failedNote:`向屏幕阅读器播报失败状态，且可立即再次点击。`,notSaved:`保存失败`,thinking:`等待圆点`,check:`完成对勾`,states:`状态`,statesNote:`从点击、处理到完成，按钮宽度保持不变。`,saveChanges:`保存更改`,copy:`复制`,rewrite:`改写`,alone:`单独使用`,drafting:`正在起草`,working:`处理中`,again:`重新播放`,scene:`异步操作按钮`,sceneNote:`点击后在按钮内显示加载和完成对勾，边框闪动一次提示完成。`,saving:`正在保存`,saved:`已保存`,copyMinutes:`复制会议纪要`,copying:`正在复制`,copied:`已复制`,summarise:`生成摘要`,writing:`正在生成`,written:`已生成`},en:{basic:`Basic`,atRest:`Idle`,workingTitle:`Working`,doneTitle:`Done`,failedTitle:`Failed`,failedNote:`Announces the failure to screen readers and can be pressed again right away.`,notSaved:`Couldn’t save`,thinking:`Loading dots`,check:`Animated checkmark`,states:`States`,statesNote:`The button keeps a fixed width across idle, working, and done states so neighboring controls don’t shift.`,saveChanges:`Save changes`,copy:`Copy`,rewrite:`Rewrite`,alone:`Standalone`,drafting:`Drafting`,working:`Working`,again:`Play again`,scene:`Async actions`,sceneNote:`Click any button to preview the spinner, checkmark, and subtle border flash on completion.`,saving:`Saving`,saved:`Saved`,copyMinutes:`Copy notes`,copying:`Copying`,copied:`Copied`,summarise:`Summarize`,writing:`Summarizing`,written:`Done`}},`feedback.texts`);function C(){let e=c(S),{state:t,run:n}=a(),r=()=>new Promise(e=>setTimeout(e,1400));return(0,b.jsx)(u,{tone:`primary`,feedback:t,leading:(0,b.jsx)(o,{icon:v}),onClick:()=>void n(r),children:e.saveChanges})}function w(){let e=c(S);return(0,b.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`center`,gap:`var(--space-5)`},children:[(0,b.jsx)(u,{tone:`primary`,feedback:`idle`,leading:(0,b.jsx)(o,{icon:v}),children:e.saveChanges}),(0,b.jsx)(u,{tone:`ghost`,size:`small`,feedback:`idle`,leading:(0,b.jsx)(o,{icon:t}),children:e.copy}),(0,b.jsx)(u,{tone:`ai`,size:`compact`,feedback:`idle`,trailing:(0,b.jsx)(o,{icon:s}),children:e.rewrite})]})}function T(){let e=c(S);return(0,b.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`center`,gap:`var(--space-5)`},children:[(0,b.jsx)(u,{tone:`primary`,feedback:`working`,leading:(0,b.jsx)(o,{icon:v}),children:e.saveChanges}),(0,b.jsx)(u,{tone:`ghost`,size:`small`,feedback:`working`,leading:(0,b.jsx)(o,{icon:t}),children:e.copy}),(0,b.jsx)(u,{tone:`ai`,size:`compact`,feedback:`working`,trailing:(0,b.jsx)(o,{icon:s}),children:e.rewrite})]})}function E(){let e=c(S);return(0,b.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`center`,gap:`var(--space-5)`},children:[(0,b.jsx)(u,{tone:`primary`,feedback:`done`,leading:(0,b.jsx)(o,{icon:v}),children:e.saveChanges}),(0,b.jsx)(u,{tone:`ghost`,size:`small`,feedback:`done`,leading:(0,b.jsx)(o,{icon:t}),children:e.copy}),(0,b.jsx)(u,{tone:`ai`,size:`compact`,feedback:`done`,trailing:(0,b.jsx)(o,{icon:s}),children:e.rewrite})]})}function D(){let e=c(S),{state:t,run:n}=a(),r=async()=>{throw await new Promise(e=>setTimeout(e,1400)),Error(`No connection`)};return(0,b.jsx)(u,{tone:`primary`,feedback:t,failedLabel:e.notSaved,leading:(0,b.jsx)(o,{icon:v}),onClick:()=>void n(r),children:e.saveChanges})}function O(){let e=c(S);return(0,b.jsxs)(`div`,{style:{display:`flex`,gap:`var(--space-8)`},children:[(0,b.jsx)(m,{label:e.drafting}),(0,b.jsx)(m,{"aria-label":e.working})]})}function k(){let e=c(S),[t,n]=(0,y.useState)(0);return(0,b.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`var(--space-6)`},children:[(0,b.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:`var(--space-5)`,color:`var(--color-success)`},children:[(0,b.jsx)(h,{size:16}),(0,b.jsx)(h,{})]},t),(0,b.jsx)(f,{tone:`quiet`,size:`compact`,leading:(0,b.jsx)(o,{icon:g}),onClick:()=>n(t+1),children:e.again})]})}function A(){let e=c(S),n=a(),r=a(),i=a(),s=e=>new Promise(t=>setTimeout(t,e));return(0,b.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,justifyContent:`center`,gap:`var(--space-5)`},children:[(0,b.jsx)(u,{tone:`primary`,feedback:n.state,workingLabel:e.saving,doneLabel:e.saved,leading:(0,b.jsx)(o,{icon:v}),onClick:()=>void n.run(()=>s(1400)),children:e.saveChanges}),(0,b.jsx)(u,{tone:`ghost`,feedback:r.state,workingLabel:e.copying,doneLabel:e.copied,leading:(0,b.jsx)(o,{icon:t}),onClick:()=>void r.run(()=>s(200)),children:e.copyMinutes}),(0,b.jsx)(u,{tone:`ai`,feedback:i.state,workingLabel:e.writing,doneLabel:e.written,onClick:()=>void i.run(()=>s(2400)),children:e.summarise})]})}function j(){let e=c(S);return(0,b.jsxs)(p,{children:[(0,b.jsx)(l,{id:`basic`,code:{ja:`import { Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Basic() {
  const { state, run } = useFeedback();
  const save = () => new Promise<void>((done) => setTimeout(done, 1400));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      leading={<Icon icon={Save} />}
      onClick={() => void run(save)}
    >
      変更を保存
    </FeedbackButton>
  );
}`,zh:`import { Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Basic() {
  const { state, run } = useFeedback();
  const save = () => new Promise<void>((done) => setTimeout(done, 1400));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      leading={<Icon icon={Save} />}
      onClick={() => void run(save)}
    >
      保存更改
    </FeedbackButton>
  );
}`,en:`import { Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Basic() {
  const { state, run } = useFeedback();
  const save = () => new Promise<void>((done) => setTimeout(done, 1400));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      leading={<Icon icon={Save} />}
      onClick={() => void run(save)}
    >
      Save changes
    </FeedbackButton>
  );
}`,key:`feedback.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:C}),(0,b.jsx)(l,{id:`at-rest`,code:{ja:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function AtRest() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="idle"
        leading={<Icon icon={Save} />}
      >
        変更を保存
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="idle"
        leading={<Icon icon={Copy} />}
      >
        コピー
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="idle"
        trailing={<Icon icon={ArrowRight} />}
      >
        書き直す
      </FeedbackButton>
    </div>
  );
}`,zh:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function AtRest() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="idle"
        leading={<Icon icon={Save} />}
      >
        保存更改
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="idle"
        leading={<Icon icon={Copy} />}
      >
        复制
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="idle"
        trailing={<Icon icon={ArrowRight} />}
      >
        改写
      </FeedbackButton>
    </div>
  );
}`,en:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function AtRest() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="idle"
        leading={<Icon icon={Save} />}
      >
        Save changes
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="idle"
        leading={<Icon icon={Copy} />}
      >
        Copy
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="idle"
        trailing={<Icon icon={ArrowRight} />}
      >
        Rewrite
      </FeedbackButton>
    </div>
  );
}`,key:`feedback.code.at-rest`},needs:{parts:[],packages:[]},title:e.atRest,of:w}),(0,b.jsx)(l,{id:`working`,code:{ja:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Working() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="working"
        leading={<Icon icon={Save} />}
      >
        変更を保存
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="working"
        leading={<Icon icon={Copy} />}
      >
        コピー
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="working"
        trailing={<Icon icon={ArrowRight} />}
      >
        書き直す
      </FeedbackButton>
    </div>
  );
}`,zh:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Working() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="working"
        leading={<Icon icon={Save} />}
      >
        保存更改
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="working"
        leading={<Icon icon={Copy} />}
      >
        复制
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="working"
        trailing={<Icon icon={ArrowRight} />}
      >
        改写
      </FeedbackButton>
    </div>
  );
}`,en:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Working() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="working"
        leading={<Icon icon={Save} />}
      >
        Save changes
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="working"
        leading={<Icon icon={Copy} />}
      >
        Copy
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="working"
        trailing={<Icon icon={ArrowRight} />}
      >
        Rewrite
      </FeedbackButton>
    </div>
  );
}`,key:`feedback.code.working`},needs:{parts:[],packages:[]},title:e.workingTitle,note:e.statesNote,of:T}),(0,b.jsx)(l,{id:`done`,code:{ja:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Done() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="done"
        leading={<Icon icon={Save} />}
      >
        変更を保存
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="done"
        leading={<Icon icon={Copy} />}
      >
        コピー
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="done"
        trailing={<Icon icon={ArrowRight} />}
      >
        書き直す
      </FeedbackButton>
    </div>
  );
}`,zh:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Done() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="done"
        leading={<Icon icon={Save} />}
      >
        保存更改
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="done"
        leading={<Icon icon={Copy} />}
      >
        复制
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="done"
        trailing={<Icon icon={ArrowRight} />}
      >
        改写
      </FeedbackButton>
    </div>
  );
}`,en:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Done() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="done"
        leading={<Icon icon={Save} />}
      >
        Save changes
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="done"
        leading={<Icon icon={Copy} />}
      >
        Copy
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="done"
        trailing={<Icon icon={ArrowRight} />}
      >
        Rewrite
      </FeedbackButton>
    </div>
  );
}`,key:`feedback.code.done`},needs:{parts:[],packages:[]},title:e.doneTitle,of:E}),(0,b.jsx)(l,{id:`failed`,code:{ja:`import { Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Failed() {
  const { state, run } = useFeedback();
  const save = async () => {
    await new Promise<void>((done) => setTimeout(done, 1400));
    throw new Error("No connection");
  };
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      failedLabel="保存できませんでした"
      leading={<Icon icon={Save} />}
      onClick={() => void run(save)}
    >
      変更を保存
    </FeedbackButton>
  );
}`,zh:`import { Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Failed() {
  const { state, run } = useFeedback();
  const save = async () => {
    await new Promise<void>((done) => setTimeout(done, 1400));
    throw new Error("No connection");
  };
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      failedLabel="保存失败"
      leading={<Icon icon={Save} />}
      onClick={() => void run(save)}
    >
      保存更改
    </FeedbackButton>
  );
}`,en:`import { Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Failed() {
  const { state, run } = useFeedback();
  const save = async () => {
    await new Promise<void>((done) => setTimeout(done, 1400));
    throw new Error("No connection");
  };
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      failedLabel="Couldn’t save"
      leading={<Icon icon={Save} />}
      onClick={() => void run(save)}
    >
      Save changes
    </FeedbackButton>
  );
}`,key:`feedback.code.failed`},needs:{parts:[],packages:[]},title:e.failedTitle,note:e.failedNote,of:D}),(0,b.jsx)(l,{id:`thinking-dots`,code:{ja:`import { Thinking } from "./ui/feedback";

export function ThinkingDots() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Thinking label="下書きを作成中" />
      <Thinking aria-label="処理中" />
    </div>
  );
}`,zh:`import { Thinking } from "./ui/feedback";

export function ThinkingDots() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Thinking label="正在起草" />
      <Thinking aria-label="处理中" />
    </div>
  );
}`,en:`import { Thinking } from "./ui/feedback";

export function ThinkingDots() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Thinking label="Drafting" />
      <Thinking aria-label="Working" />
    </div>
  );
}`,key:`feedback.code.thinking-dots`},needs:{parts:[],packages:[]},title:e.thinking,of:O}),(0,b.jsx)(l,{id:`check`,code:{ja:`import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { DrawnCheck } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Check() {
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
      }}
    >
      <span
        key={round}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-5)",
          color: "var(--color-success)",
        }}
      >
        <DrawnCheck size={16} />
        <DrawnCheck />
      </span>
      <Button
        tone="quiet"
        size="compact"
        leading={<Icon icon={RefreshCw} />}
        onClick={() => setRound(round + 1)}
      >
        もう一度再生
      </Button>
    </div>
  );
}`,zh:`import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { DrawnCheck } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Check() {
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
      }}
    >
      <span
        key={round}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-5)",
          color: "var(--color-success)",
        }}
      >
        <DrawnCheck size={16} />
        <DrawnCheck />
      </span>
      <Button
        tone="quiet"
        size="compact"
        leading={<Icon icon={RefreshCw} />}
        onClick={() => setRound(round + 1)}
      >
        重新播放
      </Button>
    </div>
  );
}`,en:`import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { DrawnCheck } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Check() {
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
      }}
    >
      <span
        key={round}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-5)",
          color: "var(--color-success)",
        }}
      >
        <DrawnCheck size={16} />
        <DrawnCheck />
      </span>
      <Button
        tone="quiet"
        size="compact"
        leading={<Icon icon={RefreshCw} />}
        onClick={() => setRound(round + 1)}
      >
        Play again
      </Button>
    </div>
  );
}`,key:`feedback.code.check`},needs:{parts:[],packages:[]},title:e.check,of:k}),(0,b.jsx)(l,{id:`to-the-end`,code:{ja:`import { Copy, Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function ToTheEnd() {
  const saving = useFeedback();
  const copying = useFeedback();
  const writing = useFeedback();
  const wait = (ms: number) =>
    new Promise<void>((done) => setTimeout(done, ms));
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback={saving.state}
        workingLabel="保存中"
        doneLabel="保存しました"
        leading={<Icon icon={Save} />}
        onClick={() => void saving.run(() => wait(1400))}
      >
        変更を保存
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        feedback={copying.state}
        workingLabel="コピー中"
        doneLabel="コピーしました"
        leading={<Icon icon={Copy} />}
        onClick={() => void copying.run(() => wait(200))}
      >
        議事録をコピー
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        feedback={writing.state}
        workingLabel="作成中"
        doneLabel="作成しました"
        onClick={() => void writing.run(() => wait(2400))}
      >
        要約を作成
      </FeedbackButton>
    </div>
  );
}`,zh:`import { Copy, Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function ToTheEnd() {
  const saving = useFeedback();
  const copying = useFeedback();
  const writing = useFeedback();
  const wait = (ms: number) =>
    new Promise<void>((done) => setTimeout(done, ms));
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback={saving.state}
        workingLabel="正在保存"
        doneLabel="已保存"
        leading={<Icon icon={Save} />}
        onClick={() => void saving.run(() => wait(1400))}
      >
        保存更改
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        feedback={copying.state}
        workingLabel="正在复制"
        doneLabel="已复制"
        leading={<Icon icon={Copy} />}
        onClick={() => void copying.run(() => wait(200))}
      >
        复制会议纪要
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        feedback={writing.state}
        workingLabel="正在生成"
        doneLabel="已生成"
        onClick={() => void writing.run(() => wait(2400))}
      >
        生成摘要
      </FeedbackButton>
    </div>
  );
}`,en:`import { Copy, Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function ToTheEnd() {
  const saving = useFeedback();
  const copying = useFeedback();
  const writing = useFeedback();
  const wait = (ms: number) =>
    new Promise<void>((done) => setTimeout(done, ms));
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback={saving.state}
        workingLabel="Saving"
        doneLabel="Saved"
        leading={<Icon icon={Save} />}
        onClick={() => void saving.run(() => wait(1400))}
      >
        Save changes
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        feedback={copying.state}
        workingLabel="Copying"
        doneLabel="Copied"
        leading={<Icon icon={Copy} />}
        onClick={() => void copying.run(() => wait(200))}
      >
        Copy notes
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        feedback={writing.state}
        workingLabel="Summarizing"
        doneLabel="Done"
        onClick={() => void writing.run(() => wait(2400))}
      >
        Summarize
      </FeedbackButton>
    </div>
  );
}`,key:`feedback.code.to-the-end`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:A})]})}export{j as default,x as meta,S as texts};