import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Ga as n,Id as r,Ji as i,Kl as a,b as o,qi as s,y as c}from"./index-CipTsyGi.js";var l=e(r(),1),u=t(),d={title:{ja:`リストハイライト`,zh:`列表高亮`,en:`List highlight`},group:`motion`},f=i({ja:{current:`選択項目のあるリスト`,currentNote:`選択中の行とホバー中の行の背景をまとめて表示します。`,hover:`ホバーのみのリスト`,hoverNote:``,periods:`期間`,today:`今日`,yesterday:`昨日`,week:`この1週間`,month:`この1か月`,all:`すべての期間`},zh:{current:`带选中项`,currentNote:`切换选中行时背景平滑跟随，中途改选也不会跳回起点。`,hover:`无选中项`,hoverNote:`不设选中行时，可单独作为悬停跟随背景使用。`,periods:`时间范围`,today:`今天`,yesterday:`昨天`,week:`最近一周`,month:`最近一个月`,all:`全部时间`},en:{current:`With active selection`,currentNote:`Place ListHighlight first in the list container to animate both hover and the selected row.`,hover:`Hover only`,hoverNote:`Omit the selection to use the highlight for pointer hover alone.`,periods:`Period`,today:`Today`,yesterday:`Yesterday`,week:`Past week`,month:`Past month`,all:`All time`}},`list-highlight.texts`),p={height:36,padding:`0 var(--space-6)`,border:0,outlineOffset:-2,borderRadius:`var(--radius-button)`,background:`none`,textAlign:`start`,cursor:`pointer`};function m(){let e=s(f),t=[e.today,e.yesterday,e.week,e.month,e.all],[r,i]=(0,l.useState)(e.yesterday);return(0,u.jsxs)(`div`,{role:`group`,"aria-label":e.periods,style:{position:`relative`,display:`grid`,gap:`var(--menu-gap)`,width:280},children:[(0,u.jsx)(n,{}),t.map(e=>(0,u.jsx)(`button`,{type:`button`,className:`ui-highlight-row ${a}`,style:p,"aria-current":e===r||void 0,onClick:()=>i(e),children:(0,u.jsx)(`span`,{className:`ui-bold-room`,"data-text":e,children:e})},e))]})}function h(){let e=s(f);return(0,u.jsxs)(`div`,{role:`group`,"aria-label":e.periods,style:{position:`relative`,display:`grid`,gap:`var(--menu-gap)`,width:280},children:[(0,u.jsx)(n,{}),(0,u.jsx)(`button`,{type:`button`,className:`ui-highlight-row ${a}`,style:p,children:e.today}),(0,u.jsx)(`button`,{type:`button`,className:`ui-highlight-row ${a}`,style:p,children:e.yesterday}),(0,u.jsx)(`button`,{type:`button`,className:`ui-highlight-row ${a}`,style:p,children:e.week})]})}function g(){let e=s(f);return(0,u.jsxs)(o,{children:[(0,u.jsx)(c,{id:`with-choice`,code:{ja:`import { useState } from "react";
import { ListHighlight } from "./ui/list-highlight";
import { pressClass } from "./ui/press";

const row = {
  height: 36,
  padding: "0 var(--space-6)",
  border: 0,
  outlineOffset: -2,
  borderRadius: "var(--radius-button)",
  background: "none",
  textAlign: "start",
  cursor: "pointer",
} as const;

export function WithChoice() {
  const periods = ["今日", "昨日", "この1週間", "この1か月", "すべての期間"];
  const [chosen, setChosen] = useState("昨日");
  return (
    <div
      role="group"
      aria-label="期間"
      style={{
        position: "relative",
        display: "grid",
        gap: "var(--menu-gap)",
        width: 280,
      }}
    >
      <ListHighlight />
      {periods.map((name) => (
        <button
          key={name}
          type="button"
          className={\`ui-highlight-row \${pressClass}\`}
          style={row}
          aria-current={name === chosen || undefined}
          onClick={() => setChosen(name)}
        >
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </div>
  );
}`,zh:`import { useState } from "react";
import { ListHighlight } from "./ui/list-highlight";
import { pressClass } from "./ui/press";

const row = {
  height: 36,
  padding: "0 var(--space-6)",
  border: 0,
  outlineOffset: -2,
  borderRadius: "var(--radius-button)",
  background: "none",
  textAlign: "start",
  cursor: "pointer",
} as const;

export function WithChoice() {
  const periods = ["今天", "昨天", "最近一周", "最近一个月", "全部时间"];
  const [chosen, setChosen] = useState("昨天");
  return (
    <div
      role="group"
      aria-label="时间范围"
      style={{
        position: "relative",
        display: "grid",
        gap: "var(--menu-gap)",
        width: 280,
      }}
    >
      <ListHighlight />
      {periods.map((name) => (
        <button
          key={name}
          type="button"
          className={\`ui-highlight-row \${pressClass}\`}
          style={row}
          aria-current={name === chosen || undefined}
          onClick={() => setChosen(name)}
        >
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </div>
  );
}`,en:`import { useState } from "react";
import { ListHighlight } from "./ui/list-highlight";
import { pressClass } from "./ui/press";

const row = {
  height: 36,
  padding: "0 var(--space-6)",
  border: 0,
  outlineOffset: -2,
  borderRadius: "var(--radius-button)",
  background: "none",
  textAlign: "start",
  cursor: "pointer",
} as const;

export function WithChoice() {
  const periods = ["Today", "Yesterday", "Past week", "Past month", "All time"];
  const [chosen, setChosen] = useState("Yesterday");
  return (
    <div
      role="group"
      aria-label="Period"
      style={{
        position: "relative",
        display: "grid",
        gap: "var(--menu-gap)",
        width: 280,
      }}
    >
      <ListHighlight />
      {periods.map((name) => (
        <button
          key={name}
          type="button"
          className={\`ui-highlight-row \${pressClass}\`}
          style={row}
          aria-current={name === chosen || undefined}
          onClick={() => setChosen(name)}
        >
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </div>
  );
}`,key:`list-highlight.code.with-choice`},needs:{parts:[`press`],packages:[]},title:e.current,note:e.currentNote,of:m}),(0,u.jsx)(c,{id:`without-choice`,code:{ja:`import { ListHighlight } from "./ui/list-highlight";
import { pressClass } from "./ui/press";

const row = {
  height: 36,
  padding: "0 var(--space-6)",
  border: 0,
  outlineOffset: -2,
  borderRadius: "var(--radius-button)",
  background: "none",
  textAlign: "start",
  cursor: "pointer",
} as const;

export function WithoutChoice() {
  return (
    <div
      role="group"
      aria-label="期間"
      style={{
        position: "relative",
        display: "grid",
        gap: "var(--menu-gap)",
        width: 280,
      }}
    >
      <ListHighlight />
      <button
        type="button"
        className={\`ui-highlight-row \${pressClass}\`}
        style={row}
      >
        今日
      </button>
      <button
        type="button"
        className={\`ui-highlight-row \${pressClass}\`}
        style={row}
      >
        昨日
      </button>
      <button
        type="button"
        className={\`ui-highlight-row \${pressClass}\`}
        style={row}
      >
        この1週間
      </button>
    </div>
  );
}`,zh:`import { ListHighlight } from "./ui/list-highlight";
import { pressClass } from "./ui/press";

const row = {
  height: 36,
  padding: "0 var(--space-6)",
  border: 0,
  outlineOffset: -2,
  borderRadius: "var(--radius-button)",
  background: "none",
  textAlign: "start",
  cursor: "pointer",
} as const;

export function WithoutChoice() {
  return (
    <div
      role="group"
      aria-label="时间范围"
      style={{
        position: "relative",
        display: "grid",
        gap: "var(--menu-gap)",
        width: 280,
      }}
    >
      <ListHighlight />
      <button
        type="button"
        className={\`ui-highlight-row \${pressClass}\`}
        style={row}
      >
        今天
      </button>
      <button
        type="button"
        className={\`ui-highlight-row \${pressClass}\`}
        style={row}
      >
        昨天
      </button>
      <button
        type="button"
        className={\`ui-highlight-row \${pressClass}\`}
        style={row}
      >
        最近一周
      </button>
    </div>
  );
}`,en:`import { ListHighlight } from "./ui/list-highlight";
import { pressClass } from "./ui/press";

const row = {
  height: 36,
  padding: "0 var(--space-6)",
  border: 0,
  outlineOffset: -2,
  borderRadius: "var(--radius-button)",
  background: "none",
  textAlign: "start",
  cursor: "pointer",
} as const;

export function WithoutChoice() {
  return (
    <div
      role="group"
      aria-label="Period"
      style={{
        position: "relative",
        display: "grid",
        gap: "var(--menu-gap)",
        width: 280,
      }}
    >
      <ListHighlight />
      <button
        type="button"
        className={\`ui-highlight-row \${pressClass}\`}
        style={row}
      >
        Today
      </button>
      <button
        type="button"
        className={\`ui-highlight-row \${pressClass}\`}
        style={row}
      >
        Yesterday
      </button>
      <button
        type="button"
        className={\`ui-highlight-row \${pressClass}\`}
        style={row}
      >
        Past week
      </button>
    </div>
  );
}`,key:`list-highlight.code.without-choice`},needs:{parts:[`press`],packages:[]},title:e.hover,note:e.hoverNote,of:h})]})}export{g as default,d as meta,f as texts};