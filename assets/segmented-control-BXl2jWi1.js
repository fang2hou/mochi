var e={texts:{basic:`基本用法`,basicNote:``,sizes:`尺寸`,sizesNote:`提供 40、36 與 32 px 三種高度。`,icons:`搭配圖示`,iconOnly:`僅圖示`,shortNames:`自動縮短名稱`,shortIcons:`縮短為圖示`,shortening:`空間不足時的縮短效果`,weekday:`星期`,monday:`星期一`,tuesday:`星期二`,wednesday:`星期三`,mon:`週一`,tue:`週二`,wed:`週三`,iconColors:`彩色圖示`,app:`應用程式`,docs:`文件`,sheets:`試算表`,slides:`簡報`,counts:`顯示數量`,loading:`數量載入中`,disabled:`停用`,option:`單一選項停用`,fill:`等分填滿寬度`,scene:`篩選列表`,period:`期間`,day:`日`,week:`週`,month:`月`,quarter:`季`,view:`檢視方式`,list:`列表`,grid:`卡片`,board:`看板`,state:`狀態`,filter:`依狀態篩選`,all:`全部`,open:`即將舉行`,done:`已結束`,m1:`季度檢討會議`,m2:`V2 上線啟動會`,m3:`面試評量討論`,room:`適應可用空間`,roomNote:`設定 shorten="auto" 後，一旦其他內容導致空間不足，所有選項名稱會同時收合為圖示。`,projects:`專案`,search:`搜尋專案`,closeSearch:`關閉搜尋`},code:{basic:`import { useState } from "react";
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
}`,"with-icons":`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function WithIcons() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      label="檢視方式"
      options={[
        { value: "list", label: "列表", icon: List },
        { value: "grid", label: "卡片", icon: LayoutGrid },
        { value: "board", label: "看板", icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,"icon-only":`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function IconOnly() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      iconOnly
      label="檢視方式"
      options={[
        { value: "list", label: "列表", icon: List },
        { value: "grid", label: "卡片", icon: LayoutGrid },
        { value: "board", label: "看板", icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,"icon-colors":`import { FileText, Presentation, Table2 } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function IconColors() {
  const [app, setApp] = useState("docs");
  return (
    <SegmentedControl
      label="應用程式"
      options={[
        {
          value: "docs",
          label: "文件",
          icon: FileText,
          iconColor: "#2f80ed",
        },
        {
          value: "sheets",
          label: "試算表",
          icon: Table2,
          iconColor: "#1f9d61",
        },
        {
          value: "slides",
          label: "簡報",
          icon: Presentation,
          iconColor: "#f2994a",
        },
      ]}
      value={app}
      onValueChange={setApp}
    />
  );
}`,"short-names":`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function ShortNames() {
  const [day, setDay] = useState("monday");
  return (
    <SegmentedControl
      shorten="all"
      label="星期"
      options={[
        { value: "monday", label: "星期一", short: "週一" },
        { value: "tuesday", label: "星期二", short: "週二" },
        { value: "wednesday", label: "星期三", short: "週三" },
      ]}
      value={day}
      onValueChange={setDay}
    />
  );
}`,"short-icons":`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function ShortIcons() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      shorten="others"
      widths="own"
      label="檢視方式"
      options={[
        { value: "list", label: "列表", short: List },
        { value: "grid", label: "卡片", short: LayoutGrid },
        { value: "board", label: "看板", short: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,"beside-content":`import { Columns3, LayoutGrid, List, Search, X } from "lucide-react";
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
          專案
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
          <SearchField size="regular" label="搜尋專案" placeholder="搜尋專案" />
        </div>
        <IconButton
          label={searching ? "關閉搜尋" : "搜尋專案"}
          aria-expanded={searching}
          style={{ marginInline: "var(--group-gap)" }}
          onClick={() => setSearching(!searching)}
        >
          <Icon icon={searching ? X : Search} />
        </IconButton>
        <SegmentedControl
          shorten="auto"
          label="檢視方式"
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
}`,shortening:`import { useState } from "react";
import { ResizableFrame } from "./ui/resizable-frame";
import { SegmentedControl } from "./ui/segmented-control";

export function Shortening() {
  const [day, setDay] = useState("monday");
  const options = [
    { value: "monday", label: "星期一", short: "週一" },
    { value: "tuesday", label: "星期二", short: "週二" },
    { value: "wednesday", label: "星期三", short: "週三" },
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
}`,counts:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Counts() {
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label="狀態"
      options={[
        { value: "all", label: "全部", count: 24 },
        { value: "open", label: "即將舉行", count: 6 },
        { value: "done", label: "已結束", count: 18 },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}`,sizes:`import { useState } from "react";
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
}`,loading:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Loading() {
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label="狀態"
      options={[
        { value: "all", label: "全部", count: "loading" },
        { value: "open", label: "即將舉行", count: "loading" },
        { value: "done", label: "已結束", count: "loading" },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}`,disabled:`import { SegmentedControl } from "./ui/segmented-control";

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
}`,"disabled-option":`import { useState } from "react";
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
}`,fill:`import { useState } from "react";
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
          { value: "quarter", label: "季" },
        ]}
        value={period}
        onValueChange={setPeriod}
      />
    </div>
  );
}`,filtering:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Filtering() {
  const [state, setState] = useState("all");
  const meetings = [
    { title: "季度檢討會議", state: "done" },
    { title: "V2 上線啟動會", state: "open" },
    { title: "面試評量討論", state: "done" },
  ];
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 420 }}>
      <SegmentedControl
        size="large"
        label="依狀態篩選"
        options={[
          { value: "all", label: "全部", count: 24 },
          { value: "open", label: "即將舉行", count: 6 },
          { value: "done", label: "已結束", count: 18 },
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
}`}};export{e as default};