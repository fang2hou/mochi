import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Id as n,Ji as r,b as i,qi as a,to as o,y as s}from"./index-CTq0M_w3.js";import{t as c}from"./date-picker-RvPJ0h7L.js";var l=e(n(),1),u=t(),d={title:{ja:`日付ピッカー`,zh:`日期选择器`,en:`Date picker`},group:`time`},f=r({ja:{period:`期間の選択`,periodNote:`mode="range"を指定すると、1つの入力欄で開始日と終了日を扱えます。`,reporting:`集計期間`,openEnd:`終了日未定の期間`,basic:`基本`,empty:`未選択`,kept:`クリアボタンなし`,bounds:`選択できる期間`,keptNote:`clearable={false} でクリアボタンを非表示にします。`,boundsNote:`min と max で12月7日から25日までに制限しています。`,langs:`多言語表示`,langsNote:`日付の書式、曜日、ラベルはロケールに従います。`,disabled:`無効`,due:`期限`,sceneNote:`終了日は開始日より前を選べません。`,start:`開始日`,end:`終了日`,open:`未定`},zh:{period:`日期范围`,periodNote:`设置mode="range"后，单个输入框即可容纳开始和结束日期。`,reporting:`统计周期`,openEnd:`可选的结束日期`,basic:`基本用法`,empty:`未选择`,kept:`隐藏清除按钮`,bounds:`可选范围`,keptNote:`设为 clearable={false} 后隐藏清除按钮。`,boundsNote:`只能选 12 月 7 日到 25 日。`,langs:`语言`,langsNote:`格式、星期和按钮文字都跟随界面语言。`,disabled:`禁用`,due:`截止日期`,sceneNote:`结束日期不能早于开始日期。`,start:`开始日期`,end:`结束日期`,open:`待定`},en:{period:`Date range`,periodNote:`With mode="range", one field holds both days.`,reporting:`Reporting period`,openEnd:`Open end date`,basic:`Basic`,empty:`Empty`,kept:`Without clear button`,bounds:`Min and max dates`,keptNote:`Pass clearable={false} to hide the clear button.`,boundsNote:`Dates outside Dec 7 to Dec 25 are disabled.`,langs:`Languages`,langsNote:`The date format, weekdays, and button labels follow the page locale.`,disabled:`Disabled`,due:`Due date`,sceneNote:`Pair two pickers so the end date can’t be set earlier than the start date.`,start:`Start date`,end:`End date`,open:`Not set`}},`date-picker.texts`);function p(){let e=a(f),[t,n]=(0,l.useState)(`2026-12-17`);return(0,u.jsx)(c,{label:e.due,value:t,onValueChange:n,style:{width:200}})}function m(){let e=a(f),[t,n]=(0,l.useState)(``);return(0,u.jsx)(c,{label:e.due,value:t,onValueChange:n,style:{width:200}})}function h(){let e=a(f),[t,n]=(0,l.useState)({from:`2026-12-07`,to:`2026-12-18`});return(0,u.jsx)(c,{mode:`range`,label:e.reporting,value:t,onValueChange:n,max:`2026-12-31`,style:{width:260}})}function g(){let e=a(f),[t,n]=(0,l.useState)(`2026-12-17`);return(0,u.jsx)(c,{label:e.due,value:t,onValueChange:n,clearable:!1,style:{width:200}})}function _(){let e=a(f),[t,n]=(0,l.useState)(`2026-12-17`);return(0,u.jsx)(c,{label:e.due,value:t,onValueChange:n,min:`2026-12-07`,max:`2026-12-25`,style:{width:200}})}function v(){let e=a(f),[t,n]=(0,l.useState)(`2026-12-17`);return(0,u.jsx)(c,{label:e.due,value:t,onValueChange:n,disabled:!0,style:{width:200}})}var y={display:`flex`,flexWrap:`wrap`,gap:`var(--space-6)`},b={width:200};function x(){let[e,t]=(0,l.useState)(`2026-12-17`),[n,r]=(0,l.useState)(``);return(0,u.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-6)`},children:[(0,u.jsx)(o,{language:`ja`,children:(0,u.jsxs)(`div`,{lang:`ja`,style:y,children:[(0,u.jsx)(c,{label:`期限`,value:e,onValueChange:t,style:b}),(0,u.jsx)(c,{label:`期限`,value:n,onValueChange:r,style:b})]})}),(0,u.jsx)(o,{language:`zh`,children:(0,u.jsxs)(`div`,{lang:`zh`,style:y,children:[(0,u.jsx)(c,{label:`截止日期`,value:e,onValueChange:t,style:b}),(0,u.jsx)(c,{label:`截止日期`,value:n,onValueChange:r,style:b})]})}),(0,u.jsx)(o,{language:`ko`,children:(0,u.jsxs)(`div`,{lang:`ko`,style:y,children:[(0,u.jsx)(c,{label:`마감일`,value:e,onValueChange:t,style:b}),(0,u.jsx)(c,{label:`마감일`,value:n,onValueChange:r,style:b})]})}),(0,u.jsx)(o,{language:`en`,children:(0,u.jsxs)(`div`,{lang:`en`,style:y,children:[(0,u.jsx)(c,{label:`Due date`,value:e,onValueChange:t,style:b}),(0,u.jsx)(c,{label:`Due date`,value:n,onValueChange:r,style:b})]})})]})}var S={display:`flex`,flexDirection:`column`,gap:`var(--space-3)`,width:188};function C(){let e=a(f),[t,n]=(0,l.useState)(`2026-12-07`),[r,i]=(0,l.useState)(`2026-12-25`);return(0,u.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-6)`},children:[(0,u.jsxs)(`div`,{style:S,children:[(0,u.jsx)(`span`,{className:`ui-label`,children:e.start}),(0,u.jsx)(c,{label:e.start,value:t,clearable:!1,onValueChange:e=>{n(e),r!==``&&e>r&&i(e)}})]}),(0,u.jsxs)(`div`,{style:S,children:[(0,u.jsx)(`span`,{className:`ui-label`,children:e.end}),(0,u.jsx)(c,{label:e.end,value:r,onValueChange:i,min:t,placeholder:e.open})]})]})}function w(){let e=a(f);return(0,u.jsxs)(i,{children:[(0,u.jsx)(s,{id:`basic`,code:{ja:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Basic() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="期限"
      value={date}
      onValueChange={setDate}
      style={{ width: 200 }}
    />
  );
}`,zh:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Basic() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="截止日期"
      value={date}
      onValueChange={setDate}
      style={{ width: 200 }}
    />
  );
}`,en:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Basic() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="Due date"
      value={date}
      onValueChange={setDate}
      style={{ width: 200 }}
    />
  );
}`,key:`date-picker.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:p}),(0,u.jsx)(s,{id:`empty`,code:{ja:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Empty() {
  const [date, setDate] = useState("");
  return (
    <DatePicker
      label="期限"
      value={date}
      onValueChange={setDate}
      style={{ width: 200 }}
    />
  );
}`,zh:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Empty() {
  const [date, setDate] = useState("");
  return (
    <DatePicker
      label="截止日期"
      value={date}
      onValueChange={setDate}
      style={{ width: 200 }}
    />
  );
}`,en:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Empty() {
  const [date, setDate] = useState("");
  return (
    <DatePicker
      label="Due date"
      value={date}
      onValueChange={setDate}
      style={{ width: 200 }}
    />
  );
}`,key:`date-picker.code.empty`},needs:{parts:[],packages:[]},title:e.empty,of:m}),(0,u.jsx)(s,{id:`reporting`,code:{ja:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Reporting() {
  const [period, setPeriod] = useState({
    from: "2026-12-07",
    to: "2026-12-18",
  });
  return (
    <DatePicker
      mode="range"
      label="集計期間"
      value={period}
      onValueChange={setPeriod}
      max="2026-12-31"
      style={{ width: 260 }}
    />
  );
}`,zh:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Reporting() {
  const [period, setPeriod] = useState({
    from: "2026-12-07",
    to: "2026-12-18",
  });
  return (
    <DatePicker
      mode="range"
      label="统计周期"
      value={period}
      onValueChange={setPeriod}
      max="2026-12-31"
      style={{ width: 260 }}
    />
  );
}`,en:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Reporting() {
  const [period, setPeriod] = useState({
    from: "2026-12-07",
    to: "2026-12-18",
  });
  return (
    <DatePicker
      mode="range"
      label="Reporting period"
      value={period}
      onValueChange={setPeriod}
      max="2026-12-31"
      style={{ width: 260 }}
    />
  );
}`,key:`date-picker.code.reporting`},needs:{parts:[],packages:[]},title:e.period,note:e.periodNote,of:h}),(0,u.jsx)(s,{id:`kept`,code:{ja:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Kept() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="期限"
      value={date}
      onValueChange={setDate}
      clearable={false}
      style={{ width: 200 }}
    />
  );
}`,zh:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Kept() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="截止日期"
      value={date}
      onValueChange={setDate}
      clearable={false}
      style={{ width: 200 }}
    />
  );
}`,en:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Kept() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="Due date"
      value={date}
      onValueChange={setDate}
      clearable={false}
      style={{ width: 200 }}
    />
  );
}`,key:`date-picker.code.kept`},needs:{parts:[],packages:[]},title:e.kept,note:e.keptNote,of:g}),(0,u.jsx)(s,{id:`bounds`,code:{ja:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Bounds() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="期限"
      value={date}
      onValueChange={setDate}
      min="2026-12-07"
      max="2026-12-25"
      style={{ width: 200 }}
    />
  );
}`,zh:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Bounds() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="截止日期"
      value={date}
      onValueChange={setDate}
      min="2026-12-07"
      max="2026-12-25"
      style={{ width: 200 }}
    />
  );
}`,en:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Bounds() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="Due date"
      value={date}
      onValueChange={setDate}
      min="2026-12-07"
      max="2026-12-25"
      style={{ width: 200 }}
    />
  );
}`,key:`date-picker.code.bounds`},needs:{parts:[],packages:[]},title:e.bounds,note:e.boundsNote,of:_}),(0,u.jsx)(s,{id:`disabled`,code:{ja:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Disabled() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="期限"
      value={date}
      onValueChange={setDate}
      disabled
      style={{ width: 200 }}
    />
  );
}`,zh:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Disabled() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="截止日期"
      value={date}
      onValueChange={setDate}
      disabled
      style={{ width: 200 }}
    />
  );
}`,en:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Disabled() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="Due date"
      value={date}
      onValueChange={setDate}
      disabled
      style={{ width: 200 }}
    />
  );
}`,key:`date-picker.code.disabled`},needs:{parts:[],packages:[]},title:e.disabled,of:v}),(0,u.jsx)(s,{id:`languages`,code:{ja:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";
import { UiTextProvider } from "./ui/ui-text";

const row = {
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--space-6)",
} as const;

const field = { width: 200 };

export function Languages() {
  const [date, setDate] = useState("2026-12-17");
  const [empty, setEmpty] = useState("");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <UiTextProvider language="ja">
        <div lang="ja" style={row}>
          <DatePicker
            label="期限"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="期限"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <div lang="zh" style={row}>
          <DatePicker
            label="截止日期"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="截止日期"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <div lang="ko" style={row}>
          <DatePicker
            label="마감일"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="마감일"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="en">
        <div lang="en" style={row}>
          <DatePicker
            label="Due date"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="Due date"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
    </div>
  );
}`,zh:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";
import { UiTextProvider } from "./ui/ui-text";

const row = {
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--space-6)",
} as const;

const field = { width: 200 };

export function Languages() {
  const [date, setDate] = useState("2026-12-17");
  const [empty, setEmpty] = useState("");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <UiTextProvider language="ja">
        <div lang="ja" style={row}>
          <DatePicker
            label="期限"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="期限"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <div lang="zh" style={row}>
          <DatePicker
            label="截止日期"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="截止日期"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <div lang="ko" style={row}>
          <DatePicker
            label="마감일"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="마감일"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="en">
        <div lang="en" style={row}>
          <DatePicker
            label="Due date"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="Due date"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
    </div>
  );
}`,en:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";
import { UiTextProvider } from "./ui/ui-text";

const row = {
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--space-6)",
} as const;

const field = { width: 200 };

export function Languages() {
  const [date, setDate] = useState("2026-12-17");
  const [empty, setEmpty] = useState("");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <UiTextProvider language="ja">
        <div lang="ja" style={row}>
          <DatePicker
            label="期限"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="期限"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <div lang="zh" style={row}>
          <DatePicker
            label="截止日期"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="截止日期"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <div lang="ko" style={row}>
          <DatePicker
            label="마감일"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="마감일"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="en">
        <div lang="en" style={row}>
          <DatePicker
            label="Due date"
            value={date}
            onValueChange={setDate}
            style={field}
          />
          <DatePicker
            label="Due date"
            value={empty}
            onValueChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
    </div>
  );
}`,key:`date-picker.code.languages`},needs:{parts:[],packages:[]},title:e.langs,note:e.langsNote,of:x}),(0,u.jsx)(s,{id:`period`,code:{ja:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-3)",
  width: 188,
} as const;

export function Period() {
  const [start, setStart] = useState("2026-12-07");
  const [end, setEnd] = useState("2026-12-25");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-6)" }}>
      <div style={column}>
        <span className="ui-label">開始日</span>
        <DatePicker
          label="開始日"
          value={start}
          clearable={false}
          onValueChange={(next) => {
            setStart(next);
            if (end !== "" && next > end) setEnd(next);
          }}
        />
      </div>
      <div style={column}>
        <span className="ui-label">終了日</span>
        <DatePicker
          label="終了日"
          value={end}
          onValueChange={setEnd}
          min={start}
          placeholder="未定"
        />
      </div>
    </div>
  );
}`,zh:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-3)",
  width: 188,
} as const;

export function Period() {
  const [start, setStart] = useState("2026-12-07");
  const [end, setEnd] = useState("2026-12-25");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-6)" }}>
      <div style={column}>
        <span className="ui-label">开始日期</span>
        <DatePicker
          label="开始日期"
          value={start}
          clearable={false}
          onValueChange={(next) => {
            setStart(next);
            if (end !== "" && next > end) setEnd(next);
          }}
        />
      </div>
      <div style={column}>
        <span className="ui-label">结束日期</span>
        <DatePicker
          label="结束日期"
          value={end}
          onValueChange={setEnd}
          min={start}
          placeholder="待定"
        />
      </div>
    </div>
  );
}`,en:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-3)",
  width: 188,
} as const;

export function Period() {
  const [start, setStart] = useState("2026-12-07");
  const [end, setEnd] = useState("2026-12-25");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-6)" }}>
      <div style={column}>
        <span className="ui-label">Start date</span>
        <DatePicker
          label="Start date"
          value={start}
          clearable={false}
          onValueChange={(next) => {
            setStart(next);
            if (end !== "" && next > end) setEnd(next);
          }}
        />
      </div>
      <div style={column}>
        <span className="ui-label">End date</span>
        <DatePicker
          label="End date"
          value={end}
          onValueChange={setEnd}
          min={start}
          placeholder="Not set"
        />
      </div>
    </div>
  );
}`,key:`date-picker.code.period`},needs:{parts:[],packages:[]},title:e.openEnd,note:e.sceneNote,of:C})]})}export{w as default,d as meta,f as texts};