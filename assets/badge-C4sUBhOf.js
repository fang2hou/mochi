import{Qi as e,Rd as t,S as n,Ul as r,Zi as i,b as a,fu as o,lr as s,td as c,x as l}from"./index-DU5dCm-t.js";import{t as u}from"./mic-Ceut9iG5.js";var d=o(),f={title:{ja:`バッジ`,zh:`徽标`,en:`Badge`},group:`status`},p=e({ja:{basic:`基本`,sizes:`サイズ`,tones:`トーン`,tonesNote:`先頭の点がトーンを表し、バッジは状態だけを示すため、タグには Chip、操作には Button を使います。`,draft:`下書き`,selected:`選択中`,done:`完了`,check:`要確認`,expired:`期限切れ`,ai:`AI 提案`,withIcon:`アイコン付き`,withIconNote:`点の代わりに置いたアイコンは、そのトーンの色で表示されます。`,saved:`保存済み`,left3:`残り3件`,recording:`録音中`,scene:`タスク一覧`,sceneNote:`状態バッジは行末に揃えて配置します。`,task1:`見積書の金額を再確認する`,task2:`次回の打ち合わせ日を決める`,task3:`導入スケジュールを共有する`,overdue:`2日超過`,numberOnly:`数字のみ`,unread:`未読`},zh:{basic:`基本用法`,sizes:`尺寸`,tones:`色调`,tonesNote:`圆点表示色调，徽标仅用于展示状态；标签请用 Chip，操作请用 Button。`,draft:`草稿`,selected:`已选`,done:`已完成`,check:`待确认`,expired:`已过期`,ai:`AI 建议`,withIcon:`带图标`,withIconNote:`用图标代替圆点时，图标会呈现对应色调的颜色。`,saved:`已保存`,left3:`剩余 3 项`,recording:`录音中`,scene:`待办列表`,sceneNote:``,task1:`再次核对报价金额`,task2:`确定下次开会的日期`,task3:`同步上线排期`,overdue:`逾期 2 天`,numberOnly:`仅数字`,unread:`未读`},en:{basic:`Basic`,sizes:`Sizes`,tones:`Tones`,tonesNote:`The dot shows the tone; a badge only states a status, while tags belong in Chip and actions in Button.`,draft:`Draft`,selected:`Selected`,done:`Done`,check:`Needs review`,expired:`Expired`,ai:`AI suggestion`,withIcon:`With icon`,withIconNote:`An icon in place of the dot takes on the color of the tone.`,saved:`Saved`,left3:`3 left`,recording:`Recording`,scene:`In a list`,sceneNote:`Place status badges at the right end of a row so they’re easy to scan.`,task1:`Check the numbers in the quote`,task2:`Set the next meeting date`,task3:`Share the launch schedule`,overdue:`2 days overdue`,numberOnly:`Number only`,unread:`Unread`}},`badge.texts`);function m(){let e=i(p);return(0,d.jsx)(s,{tone:`success`,children:e.done})}function h(){let e=i(p);return(0,d.jsxs)(n,{by:`tone`,children:[(0,d.jsx)(s,{tone:`neutral`,children:e.draft}),(0,d.jsx)(s,{tone:`info`,children:e.selected}),(0,d.jsx)(s,{tone:`success`,children:e.done}),(0,d.jsx)(s,{tone:`warning`,children:e.check}),(0,d.jsx)(s,{tone:`danger`,children:e.expired}),(0,d.jsx)(s,{tone:`ai`,children:e.ai})]})}function g(){let e=i(p);return(0,d.jsxs)(n,{by:`size`,children:[(0,d.jsx)(s,{size:`regular`,children:e.draft}),(0,d.jsx)(s,{size:`row`,children:e.draft})]})}function _(){let e=i(p);return(0,d.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--group-gap)`},children:[(0,d.jsx)(s,{tone:`success`,size:`row`,leading:(0,d.jsx)(r,{icon:t,size:14}),children:e.saved}),(0,d.jsx)(s,{tone:`warning`,size:`row`,leading:(0,d.jsx)(r,{icon:c,size:14}),children:e.left3}),(0,d.jsx)(s,{tone:`danger`,size:`row`,leading:(0,d.jsx)(r,{icon:u,size:14}),children:e.recording})]})}function v(){let e=i(p);return(0,d.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:`var(--group-gap)`},children:[e.unread,(0,d.jsx)(s,{leading:null,children:`12`})]})}function y(){let e=i(p),t=[{title:e.task1,tone:`warning`,state:e.check},{title:e.task2,tone:`success`,state:e.done},{title:e.task3,tone:`danger`,state:e.overdue}];return(0,d.jsx)(`ul`,{style:{width:420,margin:0,padding:0,listStyle:`none`},children:t.map(({title:e,tone:t,state:n},r)=>(0,d.jsxs)(`li`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--space-6)`,paddingBlock:`var(--space-5)`,borderTop:r>0?`1px solid var(--color-border)`:void 0},children:[(0,d.jsx)(`span`,{children:e}),(0,d.jsx)(s,{tone:t,children:n})]},e))})}function b(){let e=i(p);return(0,d.jsxs)(l,{children:[(0,d.jsx)(a,{id:`basic`,code:{ja:`import { Badge } from "./ui/badge";

export function Basic() {
  return <Badge tone="success">完了</Badge>;
}`,zh:`import { Badge } from "./ui/badge";

export function Basic() {
  return <Badge tone="success">已完成</Badge>;
}`,en:`import { Badge } from "./ui/badge";

export function Basic() {
  return <Badge tone="success">Done</Badge>;
}`,key:`badge.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:m}),(0,d.jsx)(a,{id:`tones`,code:{ja:`import { Badge } from "./ui/badge";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge tone="neutral">下書き</Badge>
      <Badge tone="info">選択中</Badge>
      <Badge tone="success">完了</Badge>
      <Badge tone="warning">要確認</Badge>
      <Badge tone="danger">期限切れ</Badge>
      <Badge tone="ai">AI 提案</Badge>
    </div>
  );
}`,zh:`import { Badge } from "./ui/badge";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge tone="neutral">草稿</Badge>
      <Badge tone="info">已选</Badge>
      <Badge tone="success">已完成</Badge>
      <Badge tone="warning">待确认</Badge>
      <Badge tone="danger">已过期</Badge>
      <Badge tone="ai">AI 建议</Badge>
    </div>
  );
}`,en:`import { Badge } from "./ui/badge";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge tone="neutral">Draft</Badge>
      <Badge tone="info">Selected</Badge>
      <Badge tone="success">Done</Badge>
      <Badge tone="warning">Needs review</Badge>
      <Badge tone="danger">Expired</Badge>
      <Badge tone="ai">AI suggestion</Badge>
    </div>
  );
}`,key:`badge.code.tones`},needs:{parts:[],packages:[]},title:e.tones,note:e.tonesNote,of:h}),(0,d.jsx)(a,{id:`sizes`,code:{ja:`import { Badge } from "./ui/badge";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge size="regular">下書き</Badge>
      <Badge size="row">下書き</Badge>
    </div>
  );
}`,zh:`import { Badge } from "./ui/badge";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge size="regular">草稿</Badge>
      <Badge size="row">草稿</Badge>
    </div>
  );
}`,en:`import { Badge } from "./ui/badge";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge size="regular">Draft</Badge>
      <Badge size="row">Draft</Badge>
    </div>
  );
}`,key:`badge.code.sizes`},needs:{parts:[],packages:[]},title:e.sizes,of:g}),(0,d.jsx)(a,{id:`with-icon`,code:{ja:`import { Check, Mic, TriangleAlert } from "lucide-react";
import { Badge } from "./ui/badge";
import { Icon } from "./ui/icon";

export function WithIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Badge
        tone="success"
        size="row"
        leading={<Icon icon={Check} size={14} />}
      >
        保存済み
      </Badge>
      <Badge
        tone="warning"
        size="row"
        leading={<Icon icon={TriangleAlert} size={14} />}
      >
        残り3件
      </Badge>
      <Badge tone="danger" size="row" leading={<Icon icon={Mic} size={14} />}>
        録音中
      </Badge>
    </div>
  );
}`,zh:`import { Check, Mic, TriangleAlert } from "lucide-react";
import { Badge } from "./ui/badge";
import { Icon } from "./ui/icon";

export function WithIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Badge
        tone="success"
        size="row"
        leading={<Icon icon={Check} size={14} />}
      >
        已保存
      </Badge>
      <Badge
        tone="warning"
        size="row"
        leading={<Icon icon={TriangleAlert} size={14} />}
      >
        剩余 3 项
      </Badge>
      <Badge tone="danger" size="row" leading={<Icon icon={Mic} size={14} />}>
        录音中
      </Badge>
    </div>
  );
}`,en:`import { Check, Mic, TriangleAlert } from "lucide-react";
import { Badge } from "./ui/badge";
import { Icon } from "./ui/icon";

export function WithIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Badge
        tone="success"
        size="row"
        leading={<Icon icon={Check} size={14} />}
      >
        Saved
      </Badge>
      <Badge
        tone="warning"
        size="row"
        leading={<Icon icon={TriangleAlert} size={14} />}
      >
        3 left
      </Badge>
      <Badge tone="danger" size="row" leading={<Icon icon={Mic} size={14} />}>
        Recording
      </Badge>
    </div>
  );
}`,key:`badge.code.with-icon`},needs:{parts:[],packages:[]},title:e.withIcon,note:e.withIconNote,of:_}),(0,d.jsx)(a,{id:`number-only`,code:{ja:`import { Badge } from "./ui/badge";

export function NumberOnly() {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--group-gap)",
      }}
    >
      未読
      <Badge leading={null}>12</Badge>
    </span>
  );
}`,zh:`import { Badge } from "./ui/badge";

export function NumberOnly() {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--group-gap)",
      }}
    >
      未读
      <Badge leading={null}>12</Badge>
    </span>
  );
}`,en:`import { Badge } from "./ui/badge";

export function NumberOnly() {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--group-gap)",
      }}
    >
      Unread
      <Badge leading={null}>12</Badge>
    </span>
  );
}`,key:`badge.code.number-only`},needs:{parts:[],packages:[]},title:e.numberOnly,of:v}),(0,d.jsx)(a,{id:`in-a-list`,code:{ja:`import { Badge } from "./ui/badge";

export function InAList() {
  const tasks = [
    { title: "見積書の金額を再確認する", tone: "warning", state: "要確認" },
    { title: "次回の打ち合わせ日を決める", tone: "success", state: "完了" },
    { title: "導入スケジュールを共有する", tone: "danger", state: "2日超過" },
  ] as const;
  return (
    <ul style={{ width: 420, margin: 0, padding: 0, listStyle: "none" }}>
      {tasks.map(({ title, tone, state }, index) => (
        <li
          key={title}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-6)",
            paddingBlock: "var(--space-5)",
            borderTop: index > 0 ? "1px solid var(--color-border)" : undefined,
          }}
        >
          <span>{title}</span>
          <Badge tone={tone}>{state}</Badge>
        </li>
      ))}
    </ul>
  );
}`,zh:`import { Badge } from "./ui/badge";

export function InAList() {
  const tasks = [
    { title: "再次核对报价金额", tone: "warning", state: "待确认" },
    { title: "确定下次开会的日期", tone: "success", state: "已完成" },
    { title: "同步上线排期", tone: "danger", state: "逾期 2 天" },
  ] as const;
  return (
    <ul style={{ width: 420, margin: 0, padding: 0, listStyle: "none" }}>
      {tasks.map(({ title, tone, state }, index) => (
        <li
          key={title}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-6)",
            paddingBlock: "var(--space-5)",
            borderTop: index > 0 ? "1px solid var(--color-border)" : undefined,
          }}
        >
          <span>{title}</span>
          <Badge tone={tone}>{state}</Badge>
        </li>
      ))}
    </ul>
  );
}`,en:`import { Badge } from "./ui/badge";

export function InAList() {
  const tasks = [
    {
      title: "Check the numbers in the quote",
      tone: "warning",
      state: "Needs review",
    },
    { title: "Set the next meeting date", tone: "success", state: "Done" },
    {
      title: "Share the launch schedule",
      tone: "danger",
      state: "2 days overdue",
    },
  ] as const;
  return (
    <ul style={{ width: 420, margin: 0, padding: 0, listStyle: "none" }}>
      {tasks.map(({ title, tone, state }, index) => (
        <li
          key={title}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-6)",
            paddingBlock: "var(--space-5)",
            borderTop: index > 0 ? "1px solid var(--color-border)" : undefined,
          }}
        >
          <span>{title}</span>
          <Badge tone={tone}>{state}</Badge>
        </li>
      ))}
    </ul>
  );
}`,key:`badge.code.in-a-list`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:y})]})}export{b as default,f as meta,p as texts};