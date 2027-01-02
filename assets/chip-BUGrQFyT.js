import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./building-complex-DVF8FGhI.js";import{Al as n,Au as r,Dd as i,Ji as a,Ld as o,Ul as s,b as c,qi as l,qu as u,x as d,xr as f,y as p,yr as m}from"./index-IO3qBKBs.js";import{t as h}from"./chip-D2Ahi-M0.js";var g=e(o(),1),_=r(),v={title:{ja:`チップ`,zh:`标签`,en:`Chip`},group:`text`},y=a({ja:{basic:`基本`,basicNote:`属性やタグ、担当者などを並べて示すときに使います。状態にはバッジを使います。`,tones:`トーン`,before:`会議前`,guests:`参加者`,client:`取引先`,logged:`記録済み`,unsaved:`未保存`,three:`3件`,ai:`AI 提案`,deeper:`トーンの暗い背景`,leading:`先頭アイコン`,loggedAt:`14:32に記録済み`,trailing:`末尾アイコン`,name:`佐藤 美咲`,scene:`保存状態の切り替え`,sceneNote:`クリックするたびに状態が切り替わります。`,title:`第4四半期の振り返り`,editing:`編集中`,saving:`保存中`,saved:`自動保存済み`,remove:`削除可能`,filters:`適用中の絞り込み`,filtersLabel:`絞り込み条件`,filterSize:`Mサイズ`,filterColour:`セージ`,filterPrice:`8,000円以下`,filterStock:`在庫あり`,clearAll:`すべて解除`,restore:`リセット`},zh:{basic:`基本用法`,basicNote:`视觉上比徽标更轻，适合展示分类、属性或相关人员。`,tones:`色调`,before:`会议前`,guests:`参会人`,client:`客户`,logged:`已记录`,unsaved:`未保存`,three:`3 项`,ai:`AI 建议`,deeper:`在深一层背景上`,leading:`前置内容`,loggedAt:`14:32 已记录`,trailing:`后置内容`,name:`林晓雯`,scene:`保存状态`,sceneNote:`点击标题，可以切换旁边的保存状态。`,title:`第四季度回顾`,editing:`编辑中`,saving:`正在保存`,saved:`已自动保存`,remove:`可移除`,filters:`已选筛选条件`,filtersLabel:`筛选条件`,filterSize:`M码`,filterColour:`鼠尾草绿`,filterPrice:`350元以下`,filterStock:`有货`,clearAll:`清除全部`,restore:`重置`},en:{basic:`Basic`,basicNote:`Use chips for tags, attributes, or active filters, and Badge for single-word status.`,tones:`Tones`,before:`Before the meeting`,guests:`Attendees`,client:`Client`,logged:`Recorded`,unsaved:`Unsaved`,three:`3 items`,ai:`AI suggestion`,deeper:`On a muted background`,leading:`Leading icon`,loggedAt:`Recorded at 2:32 PM`,trailing:`Trailing element`,name:`Maya Reed`,scene:`Save status`,sceneNote:`Click the document title to cycle through the save states.`,title:`Q4 business review`,editing:`Editing`,saving:`Saving`,saved:`Saved`,remove:`Removable`,filters:`Active filters`,filtersLabel:`Filters`,filterSize:`Size M`,filterColour:`Sage`,filterPrice:`Under $80`,filterStock:`In stock`,clearAll:`Clear all`,restore:`Reset`}},`chip.texts`);function b(){let e=l(y);return(0,_.jsx)(h,{children:e.before})}function x(){let e=l(y);return(0,_.jsxs)(d,{by:`tone`,children:[(0,_.jsx)(h,{tone:`neutral`,children:e.before}),(0,_.jsx)(h,{tone:`quiet`,children:e.guests}),(0,_.jsx)(h,{tone:`accent`,children:e.client}),(0,_.jsx)(h,{tone:`success`,children:e.logged}),(0,_.jsx)(h,{tone:`warning`,children:e.unsaved}),(0,_.jsx)(h,{tone:`danger`,children:e.three}),(0,_.jsx)(h,{tone:`ai`,children:e.ai})]})}function S(){return(0,_.jsx)(`div`,{style:{padding:`var(--space-4)`,borderRadius:`var(--surface-radius-control)`,background:`var(--color-sunken)`},children:(0,_.jsx)(h,{tone:`white`,children:`14:30`})})}function C(){let e=l(y);return(0,_.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--group-gap)`},children:[(0,_.jsx)(h,{tone:`accent`,leading:(0,_.jsx)(n,{icon:t,size:14}),children:e.client}),(0,_.jsx)(h,{tone:`success`,leading:(0,_.jsx)(n,{icon:i,size:14}),children:e.loggedAt})]})}function w(){let e=l(y);return(0,_.jsx)(h,{trailing:(0,_.jsx)(n,{icon:u,size:14}),children:e.name})}function T(){let e=l(y),[t,n]=(0,g.useState)(!0);return t?(0,_.jsx)(h,{onRemove:()=>n(!1),children:e.name}):(0,_.jsx)(s,{tone:`ghost`,size:`compact`,onClick:()=>n(!0),children:e.restore})}function E(){let e=l(y),t=[e.filterSize,e.filterColour,e.filterPrice,e.filterStock],[n,r]=(0,g.useState)(t);return(0,_.jsxs)(`div`,{role:`group`,"aria-label":e.filtersLabel,style:{display:`flex`,flexWrap:`wrap`,gap:`var(--group-gap)`,width:520},children:[n.map(e=>(0,_.jsx)(h,{onRemove:()=>r(n.filter(t=>t!==e)),children:e},e)),(0,_.jsx)(s,{tone:`plain`,size:`compact`,onClick:()=>r(n.length>0?[]:t),children:n.length>0?e.clearAll:e.restore})]})}function D(){let e=l(y),[t,n]=(0,g.useState)(0),r=t%3;return(0,_.jsx)(s,{tone:`plain`,onClick:()=>n(t+1),children:(0,_.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:`var(--space-5)`,fontSize:`var(--text-lead)`},children:[(0,_.jsx)(`strong`,{children:e.title}),(0,_.jsxs)(h,{tone:r===2?`success`:`quiet`,style:{justifyContent:`center`,minWidth:120},leading:r===2?(0,_.jsx)(m,{size:16}):void 0,children:[r===0&&e.editing,r===1&&(0,_.jsx)(f,{label:e.saving}),r===2&&e.saved]})]})})}function O(){let e=l(y);return(0,_.jsxs)(c,{children:[(0,_.jsx)(p,{id:`basic`,code:{ja:`import { Chip } from "./ui/chip";

export function Basic() {
  return <Chip>会議前</Chip>;
}`,zh:`import { Chip } from "./ui/chip";

export function Basic() {
  return <Chip>会议前</Chip>;
}`,en:`import { Chip } from "./ui/chip";

export function Basic() {
  return <Chip>Before the meeting</Chip>;
}`,key:`chip.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:b}),(0,_.jsx)(p,{id:`tones`,code:{ja:`import { Chip } from "./ui/chip";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Chip tone="neutral">会議前</Chip>
      <Chip tone="quiet">参加者</Chip>
      <Chip tone="accent">取引先</Chip>
      <Chip tone="success">記録済み</Chip>
      <Chip tone="warning">未保存</Chip>
      <Chip tone="danger">3件</Chip>
      <Chip tone="ai">AI 提案</Chip>
    </div>
  );
}`,zh:`import { Chip } from "./ui/chip";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Chip tone="neutral">会议前</Chip>
      <Chip tone="quiet">参会人</Chip>
      <Chip tone="accent">客户</Chip>
      <Chip tone="success">已记录</Chip>
      <Chip tone="warning">未保存</Chip>
      <Chip tone="danger">3 项</Chip>
      <Chip tone="ai">AI 建议</Chip>
    </div>
  );
}`,en:`import { Chip } from "./ui/chip";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Chip tone="neutral">Before the meeting</Chip>
      <Chip tone="quiet">Attendees</Chip>
      <Chip tone="accent">Client</Chip>
      <Chip tone="success">Recorded</Chip>
      <Chip tone="warning">Unsaved</Chip>
      <Chip tone="danger">3 items</Chip>
      <Chip tone="ai">AI suggestion</Chip>
    </div>
  );
}`,key:`chip.code.tones`},needs:{parts:[],packages:[]},title:e.tones,of:x}),(0,_.jsx)(p,{id:`on-sunken`,code:{ja:`import { Chip } from "./ui/chip";

export function OnSunken() {
  return (
    <div
      style={{
        padding: "var(--space-4)",
        borderRadius: "var(--surface-radius-control)",
        background: "var(--color-sunken)",
      }}
    >
      <Chip tone="white">14:30</Chip>
    </div>
  );
}`,zh:`import { Chip } from "./ui/chip";

export function OnSunken() {
  return (
    <div
      style={{
        padding: "var(--space-4)",
        borderRadius: "var(--surface-radius-control)",
        background: "var(--color-sunken)",
      }}
    >
      <Chip tone="white">14:30</Chip>
    </div>
  );
}`,en:`import { Chip } from "./ui/chip";

export function OnSunken() {
  return (
    <div
      style={{
        padding: "var(--space-4)",
        borderRadius: "var(--surface-radius-control)",
        background: "var(--color-sunken)",
      }}
    >
      <Chip tone="white">14:30</Chip>
    </div>
  );
}`,key:`chip.code.on-sunken`},needs:{parts:[],packages:[]},title:e.deeper,of:S}),(0,_.jsx)(p,{id:`with-icon`,code:{ja:`import { Building2, Check } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

export function WithIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Chip tone="accent" leading={<Icon icon={Building2} size={14} />}>
        取引先
      </Chip>
      <Chip tone="success" leading={<Icon icon={Check} size={14} />}>
        14:32に記録済み
      </Chip>
    </div>
  );
}`,zh:`import { Building2, Check } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

export function WithIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Chip tone="accent" leading={<Icon icon={Building2} size={14} />}>
        客户
      </Chip>
      <Chip tone="success" leading={<Icon icon={Check} size={14} />}>
        14:32 已记录
      </Chip>
    </div>
  );
}`,en:`import { Building2, Check } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

export function WithIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Chip tone="accent" leading={<Icon icon={Building2} size={14} />}>
        Client
      </Chip>
      <Chip tone="success" leading={<Icon icon={Check} size={14} />}>
        Recorded at 2:32 PM
      </Chip>
    </div>
  );
}`,key:`chip.code.with-icon`},needs:{parts:[],packages:[]},title:e.leading,of:C}),(0,_.jsx)(p,{id:`trailing`,code:{ja:`import { X } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

export function Trailing() {
  return <Chip trailing={<Icon icon={X} size={14} />}>佐藤 美咲</Chip>;
}`,zh:`import { X } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

export function Trailing() {
  return <Chip trailing={<Icon icon={X} size={14} />}>林晓雯</Chip>;
}`,en:`import { X } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

export function Trailing() {
  return <Chip trailing={<Icon icon={X} size={14} />}>Maya Reed</Chip>;
}`,key:`chip.code.trailing`},needs:{parts:[],packages:[]},title:e.trailing,of:w}),(0,_.jsx)(p,{id:`removable`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";

export function Removable() {
  const [isThere, setIsThere] = useState(true);
  return isThere ? (
    <Chip onRemove={() => setIsThere(false)}>佐藤 美咲</Chip>
  ) : (
    <Button tone="ghost" size="compact" onClick={() => setIsThere(true)}>
      リセット
    </Button>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";

export function Removable() {
  const [isThere, setIsThere] = useState(true);
  return isThere ? (
    <Chip onRemove={() => setIsThere(false)}>林晓雯</Chip>
  ) : (
    <Button tone="ghost" size="compact" onClick={() => setIsThere(true)}>
      重置
    </Button>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";

export function Removable() {
  const [isThere, setIsThere] = useState(true);
  return isThere ? (
    <Chip onRemove={() => setIsThere(false)}>Maya Reed</Chip>
  ) : (
    <Button tone="ghost" size="compact" onClick={() => setIsThere(true)}>
      Reset
    </Button>
  );
}`,key:`chip.code.removable`},needs:{parts:[`button`],packages:[]},title:e.remove,of:T}),(0,_.jsx)(p,{id:`active-filters`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";

export function ActiveFilters() {
  const all = ["Mサイズ", "セージ", "8,000円以下", "在庫あり"];
  const [filters, setFilters] = useState(all);
  return (
    <div
      role="group"
      aria-label="絞り込み条件"
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "var(--group-gap)",
        width: 520,
      }}
    >
      {filters.map((filter) => (
        <Chip
          key={filter}
          onRemove={() => setFilters(filters.filter((each) => each !== filter))}
        >
          {filter}
        </Chip>
      ))}
      <Button
        tone="plain"
        size="compact"
        onClick={() => setFilters(filters.length > 0 ? [] : all)}
      >
        {filters.length > 0 ? "すべて解除" : "リセット"}
      </Button>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";

export function ActiveFilters() {
  const all = ["M码", "鼠尾草绿", "350元以下", "有货"];
  const [filters, setFilters] = useState(all);
  return (
    <div
      role="group"
      aria-label="筛选条件"
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "var(--group-gap)",
        width: 520,
      }}
    >
      {filters.map((filter) => (
        <Chip
          key={filter}
          onRemove={() => setFilters(filters.filter((each) => each !== filter))}
        >
          {filter}
        </Chip>
      ))}
      <Button
        tone="plain"
        size="compact"
        onClick={() => setFilters(filters.length > 0 ? [] : all)}
      >
        {filters.length > 0 ? "清除全部" : "重置"}
      </Button>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";

export function ActiveFilters() {
  const all = ["Size M", "Sage", "Under $80", "In stock"];
  const [filters, setFilters] = useState(all);
  return (
    <div
      role="group"
      aria-label="Filters"
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "var(--group-gap)",
        width: 520,
      }}
    >
      {filters.map((filter) => (
        <Chip
          key={filter}
          onRemove={() => setFilters(filters.filter((each) => each !== filter))}
        >
          {filter}
        </Chip>
      ))}
      <Button
        tone="plain"
        size="compact"
        onClick={() => setFilters(filters.length > 0 ? [] : all)}
      >
        {filters.length > 0 ? "Clear all" : "Reset"}
      </Button>
    </div>
  );
}`,key:`chip.code.active-filters`},needs:{parts:[`button`],packages:[]},title:e.filters,of:E}),(0,_.jsx)(p,{id:`saving-state`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";
import { DrawnCheck, Thinking } from "./ui/feedback";

export function SavingState() {
  const [step, setStep] = useState(0);
  const state = step % 3;
  return (
    <Button tone="plain" onClick={() => setStep(step + 1)}>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-5)",
          fontSize: "var(--text-lead)",
        }}
      >
        <strong>第4四半期の振り返り</strong>
        <Chip
          tone={state === 2 ? "success" : "quiet"}
          style={{ justifyContent: "center", minWidth: 120 }}
          leading={state === 2 ? <DrawnCheck size={16} /> : undefined}
        >
          {state === 0 && "編集中"}
          {state === 1 && <Thinking label="保存中" />}
          {state === 2 && "自動保存済み"}
        </Chip>
      </span>
    </Button>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";
import { DrawnCheck, Thinking } from "./ui/feedback";

export function SavingState() {
  const [step, setStep] = useState(0);
  const state = step % 3;
  return (
    <Button tone="plain" onClick={() => setStep(step + 1)}>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-5)",
          fontSize: "var(--text-lead)",
        }}
      >
        <strong>第四季度回顾</strong>
        <Chip
          tone={state === 2 ? "success" : "quiet"}
          style={{ justifyContent: "center", minWidth: 120 }}
          leading={state === 2 ? <DrawnCheck size={16} /> : undefined}
        >
          {state === 0 && "编辑中"}
          {state === 1 && <Thinking label="正在保存" />}
          {state === 2 && "已自动保存"}
        </Chip>
      </span>
    </Button>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";
import { DrawnCheck, Thinking } from "./ui/feedback";

export function SavingState() {
  const [step, setStep] = useState(0);
  const state = step % 3;
  return (
    <Button tone="plain" onClick={() => setStep(step + 1)}>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-5)",
          fontSize: "var(--text-lead)",
        }}
      >
        <strong>Q4 business review</strong>
        <Chip
          tone={state === 2 ? "success" : "quiet"}
          style={{ justifyContent: "center", minWidth: 120 }}
          leading={state === 2 ? <DrawnCheck size={16} /> : undefined}
        >
          {state === 0 && "Editing"}
          {state === 1 && <Thinking label="Saving" />}
          {state === 2 && "Saved"}
        </Chip>
      </span>
    </Button>
  );
}`,key:`chip.code.saving-state`},needs:{parts:[`button`,`feedback`],packages:[]},title:e.scene,note:e.sceneNote,of:D})]})}export{O as default,v as meta,y as texts};