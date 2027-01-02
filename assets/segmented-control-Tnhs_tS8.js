import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./columns-3-CGs7a0br.js";import{Al as n,Au as r,Fd as i,Ji as a,Ld as o,Wl as s,_a as c,_d as l,b as u,id as d,ko as f,qi as p,qu as m,sd as h,x as g,xd as _,y as v}from"./index-IO3qBKBs.js";import{t as y}from"./list-CGPTvcjF.js";import{t as b}from"./resizable-frame-NEgzoKpl.js";var x={name:`table-2`,size:24,node:[[`path`,{d:`M3 9h18`,key:`1pudct`}],[`path`,{d:`M9 3v18`,key:`fh3hqa`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`,key:`h1oib`}]]};x.node;var S=i(x),C=e(o(),1),w=r(),T={title:{ja:`セグメントコントロール`,zh:`分段控制器`,en:`Segmented control`},group:`choices`},E=a({ja:{basic:`基本`,basicNote:``,sizes:`サイズ`,sizesNote:`高さは40px、36px、32pxの3段階です。`,icons:`アイコンとラベル`,iconOnly:`アイコンのみ`,shortNames:`短い名前`,shortIcons:`アイコンに短縮`,shortening:`短縮のしかた`,weekday:`曜日`,monday:`月曜日`,tuesday:`火曜日`,wednesday:`水曜日`,mon:`月`,tue:`火`,wed:`水`,iconColors:`アイコンの色`,app:`アプリ`,docs:`文書`,sheets:`表計算`,slides:`スライド`,counts:`件数付き`,loading:`件数の読み込み中`,disabled:`無効`,option:`無効な選択肢`,fill:`幅いっぱいの均等配置`,scene:`一覧の絞り込み`,period:`期間`,day:`日`,week:`週`,month:`月`,quarter:`四半期`,view:`表示`,list:`リスト`,grid:`カード`,board:`ボード`,state:`状態`,filter:`状態で絞り込む`,all:`すべて`,open:`準備中`,done:`終了`,m1:`四半期の振り返り`,m2:`新サービスの打ち合わせ`,m3:`採用面談`,room:`空きスペースへの適応`,roomNote:`shorten="auto"では、他の要素で余白が足りなくなると、すべてのラベルが一斉にアイコンへ切り替わります。`,projects:`プロジェクト`,search:`プロジェクトを検索`,closeSearch:`検索を閉じる`},zh:{basic:`基本用法`,basicNote:``,sizes:`尺寸`,sizesNote:`高度分别为 40、36、32 px。`,icons:`图标与文字`,iconOnly:`纯图标`,shortNames:`短名称`,shortIcons:`缩短为图标`,shortening:`何时缩短`,weekday:`星期`,monday:`星期一`,tuesday:`星期二`,wednesday:`星期三`,mon:`一`,tue:`二`,wed:`三`,iconColors:`图标颜色`,app:`应用`,docs:`文档`,sheets:`表格`,slides:`幻灯片`,counts:`带数量`,loading:`数量加载中`,disabled:`禁用`,option:`禁用其中一项`,fill:`等分整行宽度`,scene:`筛选列表`,period:`时间范围`,day:`日`,week:`周`,month:`月`,quarter:`季度`,view:`视图`,list:`列表`,grid:`卡片`,board:`看板`,state:`状态`,filter:`按状态筛选`,all:`全部`,open:`准备中`,done:`已结束`,m1:`季度回顾`,m2:`新服务讨论会`,m3:`招聘面试`,room:`适应可用空间`,roomNote:`设置 shorten="auto" 后，一旦其他内容导致空间不足，所有选项名称会同时收起为图标。`,projects:`项目`,search:`搜索项目`,closeSearch:`关闭搜索`},en:{basic:`Basic`,basicNote:``,sizes:`Sizes`,sizesNote:`Segmented controls come in 40, 36, and 32 px heights.`,icons:`With icons`,iconOnly:`Icon only`,shortNames:`Short names`,shortIcons:`Shortened to icons`,shortening:`When names shorten`,weekday:`Weekday`,monday:`Monday`,tuesday:`Tuesday`,wednesday:`Wednesday`,mon:`Mon`,tue:`Tue`,wed:`Wed`,iconColors:`Icon colors`,app:`App`,docs:`Docs`,sheets:`Sheets`,slides:`Slides`,counts:`With counts`,loading:`Loading counts`,disabled:`Disabled`,option:`Disabled option`,fill:`Filling the available width`,scene:`Filtering a list`,period:`Period`,day:`Day`,week:`Week`,month:`Month`,quarter:`Quarter`,view:`View`,list:`List`,grid:`Cards`,board:`Board`,state:`Status`,filter:`Filter by status`,all:`All`,open:`Upcoming`,done:`Completed`,m1:`Quarterly review`,m2:`V2 launch kickoff`,m3:`Candidate debrief`,room:`Adapting to available space`,roomNote:`With shorten="auto", all labels collapse into icons at once when surrounding content leaves too little room.`,projects:`Projects`,search:`Search projects`,closeSearch:`Close search`}},`segmented-control.texts`);function D(){let e=p(E),[t,n]=(0,C.useState)(`week`);return(0,w.jsx)(f,{label:e.period,options:[{value:`day`,label:e.day},{value:`week`,label:e.week},{value:`month`,label:e.month}],value:t,onValueChange:n})}function O(){let e=p(E),[t,n]=(0,C.useState)(`week`),r=[{value:`day`,label:e.day},{value:`week`,label:e.week},{value:`month`,label:e.month}];return(0,w.jsxs)(g,{by:`size`,wide:!0,children:[(0,w.jsx)(f,{size:`large`,label:e.period,options:r,value:t,onValueChange:n}),(0,w.jsx)(f,{size:`regular`,label:e.period,options:r,value:t,onValueChange:n}),(0,w.jsx)(f,{size:`compact`,label:e.period,options:r,value:t,onValueChange:n})]})}function k(){let e=p(E),[n,r]=(0,C.useState)(`list`);return(0,w.jsx)(f,{label:e.view,options:[{value:`list`,label:e.list,icon:y},{value:`grid`,label:e.grid,icon:l},{value:`board`,label:e.board,icon:t}],value:n,onValueChange:r})}function A(){let e=p(E),[n,r]=(0,C.useState)(`list`);return(0,w.jsx)(f,{iconOnly:!0,label:e.view,options:[{value:`list`,label:e.list,icon:y},{value:`grid`,label:e.grid,icon:l},{value:`board`,label:e.board,icon:t}],value:n,onValueChange:r})}function j(){let e=p(E),[t,n]=(0,C.useState)(`monday`);return(0,w.jsx)(f,{shorten:`all`,label:e.weekday,options:[{value:`monday`,label:e.monday,short:e.mon},{value:`tuesday`,label:e.tuesday,short:e.tue},{value:`wednesday`,label:e.wednesday,short:e.wed}],value:t,onValueChange:n})}function M(){let e=p(E),[n,r]=(0,C.useState)(`list`);return(0,w.jsx)(f,{shorten:`others`,widths:`own`,label:e.view,options:[{value:`list`,label:e.list,short:y},{value:`grid`,label:e.grid,short:l},{value:`board`,label:e.board,short:t}],value:n,onValueChange:r})}function N(){let e=p(E),[t,n]=(0,C.useState)(`monday`),r=[{value:`monday`,label:e.monday,short:e.mon},{value:`tuesday`,label:e.tuesday,short:e.tue},{value:`wednesday`,label:e.wednesday,short:e.wed}];return(0,w.jsx)(b,{defaultSize:{width:300},minSize:{width:160},style:{padding:`var(--space-10)`},children:(0,w.jsxs)(g,{by:`shorten`,wide:!0,children:[(0,w.jsx)(f,{shorten:`never`,label:e.weekday,options:r,value:t,onValueChange:n}),(0,w.jsx)(f,{shorten:`auto`,label:e.weekday,options:r,value:t,onValueChange:n}),(0,w.jsx)(f,{shorten:`others`,label:e.weekday,options:r,value:t,onValueChange:n}),(0,w.jsx)(f,{shorten:`all`,label:e.weekday,options:r,value:t,onValueChange:n})]})})}function P(){let e=p(E),[t,n]=(0,C.useState)(`docs`);return(0,w.jsx)(f,{label:e.app,options:[{value:`docs`,label:e.docs,icon:_,iconColor:`#2f80ed`},{value:`sheets`,label:e.sheets,icon:S,iconColor:`#1f9d61`},{value:`slides`,label:e.slides,icon:h,iconColor:`#f2994a`}],value:t,onValueChange:n})}function F(){let e=p(E),[t,n]=(0,C.useState)(`all`);return(0,w.jsx)(f,{label:e.state,options:[{value:`all`,label:e.all,count:24},{value:`open`,label:e.open,count:6},{value:`done`,label:e.done,count:18}],value:t,onValueChange:n})}function I(){let e=p(E),[t,n]=(0,C.useState)(`all`);return(0,w.jsx)(f,{label:e.state,options:[{value:`all`,label:e.all,count:`loading`},{value:`open`,label:e.open,count:`loading`},{value:`done`,label:e.done,count:`loading`}],value:t,onValueChange:n})}function L(){let e=p(E);return(0,w.jsx)(f,{disabled:!0,label:e.period,options:[{value:`day`,label:e.day},{value:`week`,label:e.week},{value:`month`,label:e.month}],value:`week`,onValueChange:()=>void 0})}function R(){let e=p(E),[t,n]=(0,C.useState)(`day`);return(0,w.jsx)(f,{label:e.period,options:[{value:`day`,label:e.day},{value:`week`,label:e.week},{value:`month`,label:e.month,disabled:!0}],value:t,onValueChange:n})}function z(){let e=p(E),[r,i]=(0,C.useState)(`list`),[a,o]=(0,C.useState)(!1),u=(0,C.useRef)(null);return(0,C.useEffect)(()=>{a&&u.current?.querySelector(`input`)?.focus()},[a]),(0,w.jsx)(b,{defaultSize:{width:440},minSize:{width:280},style:{padding:`var(--space-8)`},children:(0,w.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`},children:[(0,w.jsx)(`strong`,{style:{flex:`none`,maxWidth:a?0:120,marginInlineEnd:`auto`,overflow:`clip`,whiteSpace:`nowrap`,opacity:+!a,transition:`max-width var(--duration-screen) var(--ease-move), opacity var(--fade-out)`},children:e.projects}),(0,w.jsx)(`div`,{ref:u,inert:!a,style:{flex:a?`0 1 240px`:`0 1 0px`,minWidth:0,overflow:`clip`,overflowClipMargin:4,opacity:+!!a,transition:`flex-basis var(--duration-screen) var(--ease-move), opacity var(--fade-in)`},children:(0,w.jsx)(c,{size:`regular`,label:e.search,placeholder:e.search})}),(0,w.jsx)(s,{label:a?e.closeSearch:e.search,"aria-expanded":a,style:{marginInline:`var(--group-gap)`},onClick:()=>o(!a),children:(0,w.jsx)(n,{icon:a?m:d})}),(0,w.jsx)(f,{shorten:`auto`,label:e.view,options:[{value:`list`,label:e.list,short:y},{value:`grid`,label:e.grid,short:l},{value:`board`,label:e.board,short:t}],value:r,onValueChange:i})]})})}function B(){let e=p(E),[t,n]=(0,C.useState)(`week`);return(0,w.jsx)(`div`,{style:{width:420},children:(0,w.jsx)(f,{fill:!0,label:e.period,options:[{value:`day`,label:e.day},{value:`week`,label:e.week},{value:`month`,label:e.month},{value:`quarter`,label:e.quarter}],value:t,onValueChange:n})})}function V(){let e=p(E),[t,n]=(0,C.useState)(`all`),r=[{title:e.m1,state:`done`},{title:e.m2,state:`open`},{title:e.m3,state:`done`}];return(0,w.jsxs)(`div`,{style:{display:`grid`,justifyItems:`start`,width:420},children:[(0,w.jsx)(f,{size:`large`,label:e.filter,options:[{value:`all`,label:e.all,count:24},{value:`open`,label:e.open,count:6},{value:`done`,label:e.done,count:18}],value:t,onValueChange:n}),(0,w.jsx)(`ul`,{style:{height:108,margin:0,padding:`0 var(--space-6)`,lineHeight:`36px`,listStyle:`none`},children:r.filter(e=>t===`all`||e.state===t).map(e=>(0,w.jsx)(`li`,{children:e.title},e.title))})]})}function H(){let e=p(E);return(0,w.jsxs)(u,{children:[(0,w.jsx)(v,{id:`basic`,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Basic() {
  const [period, setPeriod] = useState("week");
  return (
    <SegmentedControl
      label="期間"
      options={[
        { value: "day", label: "日" },
        { value: "week", label: "週" },
        { value: "month", label: "月" },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Basic() {
  const [period, setPeriod] = useState("week");
  return (
    <SegmentedControl
      label="时间范围"
      options={[
        { value: "day", label: "日" },
        { value: "week", label: "周" },
        { value: "month", label: "月" },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Basic() {
  const [period, setPeriod] = useState("week");
  return (
    <SegmentedControl
      label="Period"
      options={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}`,key:`segmented-control.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:D}),(0,w.jsx)(v,{id:`with-icons`,code:{ja:`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function WithIcons() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      label="表示"
      options={[
        { value: "list", label: "リスト", icon: List },
        { value: "grid", label: "カード", icon: LayoutGrid },
        { value: "board", label: "ボード", icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,zh:`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function WithIcons() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      label="视图"
      options={[
        { value: "list", label: "列表", icon: List },
        { value: "grid", label: "卡片", icon: LayoutGrid },
        { value: "board", label: "看板", icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,en:`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function WithIcons() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      label="View"
      options={[
        { value: "list", label: "List", icon: List },
        { value: "grid", label: "Cards", icon: LayoutGrid },
        { value: "board", label: "Board", icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,key:`segmented-control.code.with-icons`},needs:{parts:[],packages:[]},title:e.icons,of:k}),(0,w.jsx)(v,{id:`icon-only`,code:{ja:`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function IconOnly() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      iconOnly
      label="表示"
      options={[
        { value: "list", label: "リスト", icon: List },
        { value: "grid", label: "カード", icon: LayoutGrid },
        { value: "board", label: "ボード", icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,zh:`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function IconOnly() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      iconOnly
      label="视图"
      options={[
        { value: "list", label: "列表", icon: List },
        { value: "grid", label: "卡片", icon: LayoutGrid },
        { value: "board", label: "看板", icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,en:`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function IconOnly() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      iconOnly
      label="View"
      options={[
        { value: "list", label: "List", icon: List },
        { value: "grid", label: "Cards", icon: LayoutGrid },
        { value: "board", label: "Board", icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,key:`segmented-control.code.icon-only`},needs:{parts:[],packages:[]},title:e.iconOnly,of:A}),(0,w.jsx)(v,{id:`icon-colors`,code:{ja:`import { FileText, Presentation, Table2 } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function IconColors() {
  const [app, setApp] = useState("docs");
  return (
    <SegmentedControl
      label="アプリ"
      options={[
        {
          value: "docs",
          label: "文書",
          icon: FileText,
          iconColor: "#2f80ed",
        },
        {
          value: "sheets",
          label: "表計算",
          icon: Table2,
          iconColor: "#1f9d61",
        },
        {
          value: "slides",
          label: "スライド",
          icon: Presentation,
          iconColor: "#f2994a",
        },
      ]}
      value={app}
      onValueChange={setApp}
    />
  );
}`,zh:`import { FileText, Presentation, Table2 } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function IconColors() {
  const [app, setApp] = useState("docs");
  return (
    <SegmentedControl
      label="应用"
      options={[
        {
          value: "docs",
          label: "文档",
          icon: FileText,
          iconColor: "#2f80ed",
        },
        {
          value: "sheets",
          label: "表格",
          icon: Table2,
          iconColor: "#1f9d61",
        },
        {
          value: "slides",
          label: "幻灯片",
          icon: Presentation,
          iconColor: "#f2994a",
        },
      ]}
      value={app}
      onValueChange={setApp}
    />
  );
}`,en:`import { FileText, Presentation, Table2 } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function IconColors() {
  const [app, setApp] = useState("docs");
  return (
    <SegmentedControl
      label="App"
      options={[
        {
          value: "docs",
          label: "Docs",
          icon: FileText,
          iconColor: "#2f80ed",
        },
        {
          value: "sheets",
          label: "Sheets",
          icon: Table2,
          iconColor: "#1f9d61",
        },
        {
          value: "slides",
          label: "Slides",
          icon: Presentation,
          iconColor: "#f2994a",
        },
      ]}
      value={app}
      onValueChange={setApp}
    />
  );
}`,key:`segmented-control.code.icon-colors`},needs:{parts:[],packages:[]},title:e.iconColors,of:P}),(0,w.jsx)(v,{id:`short-names`,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function ShortNames() {
  const [day, setDay] = useState("monday");
  return (
    <SegmentedControl
      shorten="all"
      label="曜日"
      options={[
        { value: "monday", label: "月曜日", short: "月" },
        { value: "tuesday", label: "火曜日", short: "火" },
        { value: "wednesday", label: "水曜日", short: "水" },
      ]}
      value={day}
      onValueChange={setDay}
    />
  );
}`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function ShortNames() {
  const [day, setDay] = useState("monday");
  return (
    <SegmentedControl
      shorten="all"
      label="星期"
      options={[
        { value: "monday", label: "星期一", short: "一" },
        { value: "tuesday", label: "星期二", short: "二" },
        { value: "wednesday", label: "星期三", short: "三" },
      ]}
      value={day}
      onValueChange={setDay}
    />
  );
}`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function ShortNames() {
  const [day, setDay] = useState("monday");
  return (
    <SegmentedControl
      shorten="all"
      label="Weekday"
      options={[
        { value: "monday", label: "Monday", short: "Mon" },
        { value: "tuesday", label: "Tuesday", short: "Tue" },
        { value: "wednesday", label: "Wednesday", short: "Wed" },
      ]}
      value={day}
      onValueChange={setDay}
    />
  );
}`,key:`segmented-control.code.short-names`},needs:{parts:[],packages:[]},title:e.shortNames,of:j}),(0,w.jsx)(v,{id:`short-icons`,code:{ja:`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function ShortIcons() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      shorten="others"
      widths="own"
      label="表示"
      options={[
        { value: "list", label: "リスト", short: List },
        { value: "grid", label: "カード", short: LayoutGrid },
        { value: "board", label: "ボード", short: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,zh:`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function ShortIcons() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      shorten="others"
      widths="own"
      label="视图"
      options={[
        { value: "list", label: "列表", short: List },
        { value: "grid", label: "卡片", short: LayoutGrid },
        { value: "board", label: "看板", short: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,en:`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function ShortIcons() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      shorten="others"
      widths="own"
      label="View"
      options={[
        { value: "list", label: "List", short: List },
        { value: "grid", label: "Cards", short: LayoutGrid },
        { value: "board", label: "Board", short: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,key:`segmented-control.code.short-icons`},needs:{parts:[],packages:[]},title:e.shortIcons,of:M}),(0,w.jsx)(v,{id:`beside-content`,code:{ja:`import { Columns3, LayoutGrid, List, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { ResizableFrame } from "./ui/resizable-frame";
import { SearchField } from "./ui/search-field";
import { SegmentedControl } from "./ui/segmented-control";

export function BesideContent() {
  const [view, setView] = useState("list");
  const [searching, setSearching] = useState(false);
  const field = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (searching) field.current?.querySelector("input")?.focus();
  }, [searching]);
  return (
    <ResizableFrame
      defaultSize={{ width: 440 }}
      minSize={{ width: 280 }}
      style={{ padding: "var(--space-8)" }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <strong
          style={{
            flex: "none",
            maxWidth: searching ? 0 : 120,
            marginInlineEnd: "auto",
            overflow: "clip",
            whiteSpace: "nowrap",
            opacity: searching ? 0 : 1,
            transition:
              "max-width var(--duration-screen) var(--ease-move), opacity var(--fade-out)",
          }}
        >
          プロジェクト
        </strong>
        <div
          ref={field}
          inert={!searching}
          style={{
            flex: searching ? "0 1 240px" : "0 1 0px",
            minWidth: 0,
            overflow: "clip",
            overflowClipMargin: 4,
            opacity: searching ? 1 : 0,
            transition:
              "flex-basis var(--duration-screen) var(--ease-move), opacity var(--fade-in)",
          }}
        >
          <SearchField
            size="regular"
            label="プロジェクトを検索"
            placeholder="プロジェクトを検索"
          />
        </div>
        <IconButton
          label={searching ? "検索を閉じる" : "プロジェクトを検索"}
          aria-expanded={searching}
          style={{ marginInline: "var(--group-gap)" }}
          onClick={() => setSearching(!searching)}
        >
          <Icon icon={searching ? X : Search} />
        </IconButton>
        <SegmentedControl
          shorten="auto"
          label="表示"
          options={[
            { value: "list", label: "リスト", short: List },
            { value: "grid", label: "カード", short: LayoutGrid },
            { value: "board", label: "ボード", short: Columns3 },
          ]}
          value={view}
          onValueChange={setView}
        />
      </div>
    </ResizableFrame>
  );
}`,zh:`import { Columns3, LayoutGrid, List, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { ResizableFrame } from "./ui/resizable-frame";
import { SearchField } from "./ui/search-field";
import { SegmentedControl } from "./ui/segmented-control";

export function BesideContent() {
  const [view, setView] = useState("list");
  const [searching, setSearching] = useState(false);
  const field = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (searching) field.current?.querySelector("input")?.focus();
  }, [searching]);
  return (
    <ResizableFrame
      defaultSize={{ width: 440 }}
      minSize={{ width: 280 }}
      style={{ padding: "var(--space-8)" }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <strong
          style={{
            flex: "none",
            maxWidth: searching ? 0 : 120,
            marginInlineEnd: "auto",
            overflow: "clip",
            whiteSpace: "nowrap",
            opacity: searching ? 0 : 1,
            transition:
              "max-width var(--duration-screen) var(--ease-move), opacity var(--fade-out)",
          }}
        >
          项目
        </strong>
        <div
          ref={field}
          inert={!searching}
          style={{
            flex: searching ? "0 1 240px" : "0 1 0px",
            minWidth: 0,
            overflow: "clip",
            overflowClipMargin: 4,
            opacity: searching ? 1 : 0,
            transition:
              "flex-basis var(--duration-screen) var(--ease-move), opacity var(--fade-in)",
          }}
        >
          <SearchField size="regular" label="搜索项目" placeholder="搜索项目" />
        </div>
        <IconButton
          label={searching ? "关闭搜索" : "搜索项目"}
          aria-expanded={searching}
          style={{ marginInline: "var(--group-gap)" }}
          onClick={() => setSearching(!searching)}
        >
          <Icon icon={searching ? X : Search} />
        </IconButton>
        <SegmentedControl
          shorten="auto"
          label="视图"
          options={[
            { value: "list", label: "列表", short: List },
            { value: "grid", label: "卡片", short: LayoutGrid },
            { value: "board", label: "看板", short: Columns3 },
          ]}
          value={view}
          onValueChange={setView}
        />
      </div>
    </ResizableFrame>
  );
}`,en:`import { Columns3, LayoutGrid, List, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { ResizableFrame } from "./ui/resizable-frame";
import { SearchField } from "./ui/search-field";
import { SegmentedControl } from "./ui/segmented-control";

export function BesideContent() {
  const [view, setView] = useState("list");
  const [searching, setSearching] = useState(false);
  const field = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (searching) field.current?.querySelector("input")?.focus();
  }, [searching]);
  return (
    <ResizableFrame
      defaultSize={{ width: 440 }}
      minSize={{ width: 280 }}
      style={{ padding: "var(--space-8)" }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <strong
          style={{
            flex: "none",
            maxWidth: searching ? 0 : 120,
            marginInlineEnd: "auto",
            overflow: "clip",
            whiteSpace: "nowrap",
            opacity: searching ? 0 : 1,
            transition:
              "max-width var(--duration-screen) var(--ease-move), opacity var(--fade-out)",
          }}
        >
          Projects
        </strong>
        <div
          ref={field}
          inert={!searching}
          style={{
            flex: searching ? "0 1 240px" : "0 1 0px",
            minWidth: 0,
            overflow: "clip",
            overflowClipMargin: 4,
            opacity: searching ? 1 : 0,
            transition:
              "flex-basis var(--duration-screen) var(--ease-move), opacity var(--fade-in)",
          }}
        >
          <SearchField
            size="regular"
            label="Search projects"
            placeholder="Search projects"
          />
        </div>
        <IconButton
          label={searching ? "Close search" : "Search projects"}
          aria-expanded={searching}
          style={{ marginInline: "var(--group-gap)" }}
          onClick={() => setSearching(!searching)}
        >
          <Icon icon={searching ? X : Search} />
        </IconButton>
        <SegmentedControl
          shorten="auto"
          label="View"
          options={[
            { value: "list", label: "List", short: List },
            { value: "grid", label: "Cards", short: LayoutGrid },
            { value: "board", label: "Board", short: Columns3 },
          ]}
          value={view}
          onValueChange={setView}
        />
      </div>
    </ResizableFrame>
  );
}`,key:`segmented-control.code.beside-content`},needs:{parts:[`button`,`resizable-frame`,`search-field`],packages:[]},title:e.room,note:e.roomNote,of:z}),(0,w.jsx)(v,{id:`shortening`,code:{ja:`import { useState } from "react";
import { ResizableFrame } from "./ui/resizable-frame";
import { SegmentedControl } from "./ui/segmented-control";

export function Shortening() {
  const [day, setDay] = useState("monday");
  const options = [
    { value: "monday", label: "月曜日", short: "月" },
    { value: "tuesday", label: "火曜日", short: "火" },
    { value: "wednesday", label: "水曜日", short: "水" },
  ];
  return (
    <ResizableFrame
      defaultSize={{ width: 300 }}
      minSize={{ width: 160 }}
      style={{ padding: "var(--space-10)" }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <SegmentedControl
          shorten="never"
          label="曜日"
          options={options}
          value={day}
          onValueChange={setDay}
        />
        <SegmentedControl
          shorten="auto"
          label="曜日"
          options={options}
          value={day}
          onValueChange={setDay}
        />
        <SegmentedControl
          shorten="others"
          label="曜日"
          options={options}
          value={day}
          onValueChange={setDay}
        />
        <SegmentedControl
          shorten="all"
          label="曜日"
          options={options}
          value={day}
          onValueChange={setDay}
        />
      </div>
    </ResizableFrame>
  );
}`,zh:`import { useState } from "react";
import { ResizableFrame } from "./ui/resizable-frame";
import { SegmentedControl } from "./ui/segmented-control";

export function Shortening() {
  const [day, setDay] = useState("monday");
  const options = [
    { value: "monday", label: "星期一", short: "一" },
    { value: "tuesday", label: "星期二", short: "二" },
    { value: "wednesday", label: "星期三", short: "三" },
  ];
  return (
    <ResizableFrame
      defaultSize={{ width: 300 }}
      minSize={{ width: 160 }}
      style={{ padding: "var(--space-10)" }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <SegmentedControl
          shorten="never"
          label="星期"
          options={options}
          value={day}
          onValueChange={setDay}
        />
        <SegmentedControl
          shorten="auto"
          label="星期"
          options={options}
          value={day}
          onValueChange={setDay}
        />
        <SegmentedControl
          shorten="others"
          label="星期"
          options={options}
          value={day}
          onValueChange={setDay}
        />
        <SegmentedControl
          shorten="all"
          label="星期"
          options={options}
          value={day}
          onValueChange={setDay}
        />
      </div>
    </ResizableFrame>
  );
}`,en:`import { useState } from "react";
import { ResizableFrame } from "./ui/resizable-frame";
import { SegmentedControl } from "./ui/segmented-control";

export function Shortening() {
  const [day, setDay] = useState("monday");
  const options = [
    { value: "monday", label: "Monday", short: "Mon" },
    { value: "tuesday", label: "Tuesday", short: "Tue" },
    { value: "wednesday", label: "Wednesday", short: "Wed" },
  ];
  return (
    <ResizableFrame
      defaultSize={{ width: 300 }}
      minSize={{ width: 160 }}
      style={{ padding: "var(--space-10)" }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <SegmentedControl
          shorten="never"
          label="Weekday"
          options={options}
          value={day}
          onValueChange={setDay}
        />
        <SegmentedControl
          shorten="auto"
          label="Weekday"
          options={options}
          value={day}
          onValueChange={setDay}
        />
        <SegmentedControl
          shorten="others"
          label="Weekday"
          options={options}
          value={day}
          onValueChange={setDay}
        />
        <SegmentedControl
          shorten="all"
          label="Weekday"
          options={options}
          value={day}
          onValueChange={setDay}
        />
      </div>
    </ResizableFrame>
  );
}`,key:`segmented-control.code.shortening`},needs:{parts:[`resizable-frame`],packages:[]},title:e.shortening,of:N}),(0,w.jsx)(v,{id:`counts`,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Counts() {
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label="状態"
      options={[
        { value: "all", label: "すべて", count: 24 },
        { value: "open", label: "準備中", count: 6 },
        { value: "done", label: "終了", count: 18 },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Counts() {
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label="状态"
      options={[
        { value: "all", label: "全部", count: 24 },
        { value: "open", label: "准备中", count: 6 },
        { value: "done", label: "已结束", count: 18 },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Counts() {
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label="Status"
      options={[
        { value: "all", label: "All", count: 24 },
        { value: "open", label: "Upcoming", count: 6 },
        { value: "done", label: "Completed", count: 18 },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}`,key:`segmented-control.code.counts`},needs:{parts:[],packages:[]},title:e.counts,of:F}),(0,w.jsx)(v,{id:`sizes`,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Sizes() {
  const [period, setPeriod] = useState("week");
  const options = [
    { value: "day", label: "日" },
    { value: "week", label: "週" },
    { value: "month", label: "月" },
  ];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SegmentedControl
        size="large"
        label="期間"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="regular"
        label="期間"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="compact"
        label="期間"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Sizes() {
  const [period, setPeriod] = useState("week");
  const options = [
    { value: "day", label: "日" },
    { value: "week", label: "周" },
    { value: "month", label: "月" },
  ];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SegmentedControl
        size="large"
        label="时间范围"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="regular"
        label="时间范围"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="compact"
        label="时间范围"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Sizes() {
  const [period, setPeriod] = useState("week");
  const options = [
    { value: "day", label: "Day" },
    { value: "week", label: "Week" },
    { value: "month", label: "Month" },
  ];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SegmentedControl
        size="large"
        label="Period"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="regular"
        label="Period"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="compact"
        label="Period"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
    </div>
  );
}`,key:`segmented-control.code.sizes`},needs:{parts:[],packages:[]},title:e.sizes,note:e.sizesNote,of:O}),(0,w.jsx)(v,{id:`loading`,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Loading() {
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label="状態"
      options={[
        { value: "all", label: "すべて", count: "loading" },
        { value: "open", label: "準備中", count: "loading" },
        { value: "done", label: "終了", count: "loading" },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Loading() {
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label="状态"
      options={[
        { value: "all", label: "全部", count: "loading" },
        { value: "open", label: "准备中", count: "loading" },
        { value: "done", label: "已结束", count: "loading" },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Loading() {
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label="Status"
      options={[
        { value: "all", label: "All", count: "loading" },
        { value: "open", label: "Upcoming", count: "loading" },
        { value: "done", label: "Completed", count: "loading" },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}`,key:`segmented-control.code.loading`},needs:{parts:[],packages:[]},title:e.loading,of:I}),(0,w.jsx)(v,{id:`disabled`,code:{ja:`import { SegmentedControl } from "./ui/segmented-control";

export function Disabled() {
  return (
    <SegmentedControl
      disabled
      label="期間"
      options={[
        { value: "day", label: "日" },
        { value: "week", label: "週" },
        { value: "month", label: "月" },
      ]}
      value="week"
      onValueChange={() => undefined}
    />
  );
}`,zh:`import { SegmentedControl } from "./ui/segmented-control";

export function Disabled() {
  return (
    <SegmentedControl
      disabled
      label="时间范围"
      options={[
        { value: "day", label: "日" },
        { value: "week", label: "周" },
        { value: "month", label: "月" },
      ]}
      value="week"
      onValueChange={() => undefined}
    />
  );
}`,en:`import { SegmentedControl } from "./ui/segmented-control";

export function Disabled() {
  return (
    <SegmentedControl
      disabled
      label="Period"
      options={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
      ]}
      value="week"
      onValueChange={() => undefined}
    />
  );
}`,key:`segmented-control.code.disabled`},needs:{parts:[],packages:[]},title:e.disabled,of:L}),(0,w.jsx)(v,{id:`disabled-option`,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function DisabledOption() {
  const [period, setPeriod] = useState("day");
  return (
    <SegmentedControl
      label="期間"
      options={[
        { value: "day", label: "日" },
        { value: "week", label: "週" },
        { value: "month", label: "月", disabled: true },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function DisabledOption() {
  const [period, setPeriod] = useState("day");
  return (
    <SegmentedControl
      label="时间范围"
      options={[
        { value: "day", label: "日" },
        { value: "week", label: "周" },
        { value: "month", label: "月", disabled: true },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function DisabledOption() {
  const [period, setPeriod] = useState("day");
  return (
    <SegmentedControl
      label="Period"
      options={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month", disabled: true },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}`,key:`segmented-control.code.disabled-option`},needs:{parts:[],packages:[]},title:e.option,of:R}),(0,w.jsx)(v,{id:`fill`,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Fill() {
  const [period, setPeriod] = useState("week");
  return (
    <div style={{ width: 420 }}>
      <SegmentedControl
        fill
        label="期間"
        options={[
          { value: "day", label: "日" },
          { value: "week", label: "週" },
          { value: "month", label: "月" },
          { value: "quarter", label: "四半期" },
        ]}
        value={period}
        onValueChange={setPeriod}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Fill() {
  const [period, setPeriod] = useState("week");
  return (
    <div style={{ width: 420 }}>
      <SegmentedControl
        fill
        label="时间范围"
        options={[
          { value: "day", label: "日" },
          { value: "week", label: "周" },
          { value: "month", label: "月" },
          { value: "quarter", label: "季度" },
        ]}
        value={period}
        onValueChange={setPeriod}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Fill() {
  const [period, setPeriod] = useState("week");
  return (
    <div style={{ width: 420 }}>
      <SegmentedControl
        fill
        label="Period"
        options={[
          { value: "day", label: "Day" },
          { value: "week", label: "Week" },
          { value: "month", label: "Month" },
          { value: "quarter", label: "Quarter" },
        ]}
        value={period}
        onValueChange={setPeriod}
      />
    </div>
  );
}`,key:`segmented-control.code.fill`},needs:{parts:[],packages:[]},title:e.fill,of:B}),(0,w.jsx)(v,{id:`filtering`,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Filtering() {
  const [state, setState] = useState("all");
  const meetings = [
    { title: "四半期の振り返り", state: "done" },
    { title: "新サービスの打ち合わせ", state: "open" },
    { title: "採用面談", state: "done" },
  ];
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 420 }}>
      <SegmentedControl
        size="large"
        label="状態で絞り込む"
        options={[
          { value: "all", label: "すべて", count: 24 },
          { value: "open", label: "準備中", count: 6 },
          { value: "done", label: "終了", count: 18 },
        ]}
        value={state}
        onValueChange={setState}
      />
      <ul
        style={{
          height: 108,
          margin: 0,
          padding: "0 var(--space-6)",
          lineHeight: "36px",
          listStyle: "none",
        }}
      >
        {meetings
          .filter((meeting) => state === "all" || meeting.state === state)
          .map((meeting) => (
            <li key={meeting.title}>{meeting.title}</li>
          ))}
      </ul>
    </div>
  );
}`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Filtering() {
  const [state, setState] = useState("all");
  const meetings = [
    { title: "季度回顾", state: "done" },
    { title: "新服务讨论会", state: "open" },
    { title: "招聘面试", state: "done" },
  ];
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 420 }}>
      <SegmentedControl
        size="large"
        label="按状态筛选"
        options={[
          { value: "all", label: "全部", count: 24 },
          { value: "open", label: "准备中", count: 6 },
          { value: "done", label: "已结束", count: 18 },
        ]}
        value={state}
        onValueChange={setState}
      />
      <ul
        style={{
          height: 108,
          margin: 0,
          padding: "0 var(--space-6)",
          lineHeight: "36px",
          listStyle: "none",
        }}
      >
        {meetings
          .filter((meeting) => state === "all" || meeting.state === state)
          .map((meeting) => (
            <li key={meeting.title}>{meeting.title}</li>
          ))}
      </ul>
    </div>
  );
}`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Filtering() {
  const [state, setState] = useState("all");
  const meetings = [
    { title: "Quarterly review", state: "done" },
    { title: "V2 launch kickoff", state: "open" },
    { title: "Candidate debrief", state: "done" },
  ];
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 420 }}>
      <SegmentedControl
        size="large"
        label="Filter by status"
        options={[
          { value: "all", label: "All", count: 24 },
          { value: "open", label: "Upcoming", count: 6 },
          { value: "done", label: "Completed", count: 18 },
        ]}
        value={state}
        onValueChange={setState}
      />
      <ul
        style={{
          height: 108,
          margin: 0,
          padding: "0 var(--space-6)",
          lineHeight: "36px",
          listStyle: "none",
        }}
      >
        {meetings
          .filter((meeting) => state === "all" || meeting.state === state)
          .map((meeting) => (
            <li key={meeting.title}>{meeting.title}</li>
          ))}
      </ul>
    </div>
  );
}`,key:`segmented-control.code.filtering`},needs:{parts:[],packages:[]},title:e.scene,of:V})]})}export{H as default,T as meta,E as texts};