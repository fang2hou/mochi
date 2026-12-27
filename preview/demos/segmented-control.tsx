import {
  Columns3,
  FileText,
  LayoutGrid,
  List,
  Presentation,
  Search,
  Table2,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { ResizableFrame } from "../../registry/ui/resizable-frame";
import { SearchField } from "../../registry/ui/search-field";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: {
    ja: "セグメントコントロール",
    zh: "分段控制器",
    en: "Segmented control",
  },
  group: "inputs",
  order: 14,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote: "",
    sizes: "サイズ",
    sizesNote: "高さは40px、36px、32pxの3段階です。",
    icons: "アイコンとラベル",
    iconOnly: "アイコンのみ",
    shortNames: "短い名前",
    shortIcons: "アイコンに短縮",
    shortening: "短縮のしかた",
    weekday: "曜日",
    monday: "月曜日",
    tuesday: "火曜日",
    wednesday: "水曜日",
    mon: "月",
    tue: "火",
    wed: "水",
    iconColors: "アイコンの色",
    app: "アプリ",
    docs: "文書",
    sheets: "表計算",
    slides: "スライド",
    counts: "件数付き",
    loading: "件数の読み込み中",
    disabled: "無効",
    option: "無効な選択肢",
    fill: "幅いっぱいの均等配置",
    scene: "一覧の絞り込み",
    period: "期間",
    day: "日",
    week: "週",
    month: "月",
    quarter: "四半期",
    view: "表示",
    list: "リスト",
    grid: "カード",
    board: "ボード",
    state: "状態",
    filter: "状態で絞り込む",
    all: "すべて",
    open: "準備中",
    done: "終了",
    m1: "四半期の振り返り",
    m2: "新サービスの打ち合わせ",
    m3: "採用面談",
    room: "空きスペースへの適応",
    roomNote:
      '他の要素が広がって余白が減ると、ラベルは shorten="auto" によって一つずつアイコンへ切り替わります。',
    projects: "プロジェクト",
    search: "プロジェクトを検索",
    closeSearch: "検索を閉じる",
  },
  zh: {
    basic: "基本用法",
    basicNote: "",
    sizes: "尺寸",
    sizesNote: "高度分别为 40、36、32 px。",
    icons: "图标与文字",
    iconOnly: "纯图标",
    shortNames: "短名称",
    shortIcons: "缩短为图标",
    shortening: "何时缩短",
    weekday: "星期",
    monday: "星期一",
    tuesday: "星期二",
    wednesday: "星期三",
    mon: "一",
    tue: "二",
    wed: "三",
    iconColors: "图标颜色",
    app: "应用",
    docs: "文档",
    sheets: "表格",
    slides: "幻灯片",
    counts: "带数量",
    loading: "数量加载中",
    disabled: "禁用",
    option: "禁用其中一项",
    fill: "等分整行宽度",
    scene: "筛选列表",
    period: "时间范围",
    day: "日",
    week: "周",
    month: "月",
    quarter: "季度",
    view: "视图",
    list: "列表",
    grid: "卡片",
    board: "看板",
    state: "状态",
    filter: "按状态筛选",
    all: "全部",
    open: "准备中",
    done: "已结束",
    m1: "季度回顾",
    m2: "新服务讨论会",
    m3: "招聘面试",
    room: "适应可用空间",
    roomNote:
      '设置 shorten="auto" 后，当其他内容占用空间时，选项名称会逐个收起为图标。',
    projects: "项目",
    search: "搜索项目",
    closeSearch: "关闭搜索",
  },
  en: {
    basic: "Basic",
    basicNote: "",
    sizes: "Sizes",
    sizesNote: "Segmented controls come in 40, 36, and 32 px heights.",
    icons: "With icons",
    iconOnly: "Icon only",
    shortNames: "Short names",
    shortIcons: "Shortened to icons",
    shortening: "When names shorten",
    weekday: "Weekday",
    monday: "Monday",
    tuesday: "Tuesday",
    wednesday: "Wednesday",
    mon: "Mon",
    tue: "Tue",
    wed: "Wed",
    iconColors: "Icon colors",
    app: "App",
    docs: "Docs",
    sheets: "Sheets",
    slides: "Slides",
    counts: "With counts",
    loading: "Loading counts",
    disabled: "Disabled",
    option: "Disabled option",
    fill: "Filling the available width",
    scene: "Filtering a list",
    period: "Period",
    day: "Day",
    week: "Week",
    month: "Month",
    quarter: "Quarter",
    view: "View",
    list: "List",
    grid: "Cards",
    board: "Board",
    state: "Status",
    filter: "Filter by status",
    all: "All",
    open: "Upcoming",
    done: "Completed",
    m1: "Quarterly review",
    m2: "V2 launch kickoff",
    m3: "Candidate debrief",
    room: "Adapting to available space",
    roomNote:
      'With shorten="auto", labels collapse into icons one by one as surrounding content takes up space.',
    projects: "Projects",
    search: "Search projects",
    closeSearch: "Close search",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [period, setPeriod] = useState("week");
  return (
    <SegmentedControl
      label={t.period}
      options={[
        { value: "day", label: t.day },
        { value: "week", label: t.week },
        { value: "month", label: t.month },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}

function Sizes() {
  const t = useTexts(texts);
  const [period, setPeriod] = useState("week");
  const options = [
    { value: "day", label: t.day },
    { value: "week", label: t.week },
    { value: "month", label: t.month },
  ];
  return (
    <Variants by="size" wide>
      <SegmentedControl
        size="large"
        label={t.period}
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="regular"
        label={t.period}
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="compact"
        label={t.period}
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
    </Variants>
  );
}

function WithIcons() {
  const t = useTexts(texts);
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      label={t.view}
      options={[
        { value: "list", label: t.list, icon: List },
        { value: "grid", label: t.grid, icon: LayoutGrid },
        { value: "board", label: t.board, icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}

function IconOnly() {
  const t = useTexts(texts);
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      iconOnly
      label={t.view}
      options={[
        { value: "list", label: t.list, icon: List },
        { value: "grid", label: t.grid, icon: LayoutGrid },
        { value: "board", label: t.board, icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}

function ShortNames() {
  const t = useTexts(texts);
  const [day, setDay] = useState("monday");
  return (
    <SegmentedControl
      shorten="all"
      label={t.weekday}
      options={[
        { value: "monday", label: t.monday, short: t.mon },
        { value: "tuesday", label: t.tuesday, short: t.tue },
        { value: "wednesday", label: t.wednesday, short: t.wed },
      ]}
      value={day}
      onValueChange={setDay}
    />
  );
}

function ShortIcons() {
  const t = useTexts(texts);
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      shorten="others"
      widths="own"
      label={t.view}
      options={[
        { value: "list", label: t.list, short: List },
        { value: "grid", label: t.grid, short: LayoutGrid },
        { value: "board", label: t.board, short: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}

function Shortening() {
  const t = useTexts(texts);
  const [day, setDay] = useState("monday");
  const options = [
    { value: "monday", label: t.monday, short: t.mon },
    { value: "tuesday", label: t.tuesday, short: t.tue },
    { value: "wednesday", label: t.wednesday, short: t.wed },
  ];
  return (
    <ResizableFrame
      defaultSize={{ width: 300 }}
      minSize={{ width: 160 }}
      style={{ padding: "var(--space-10)" }}
    >
      <Variants by="shorten" wide>
        <SegmentedControl
          shorten="never"
          label={t.weekday}
          options={options}
          value={day}
          onValueChange={setDay}
        />
        <SegmentedControl
          shorten="auto"
          label={t.weekday}
          options={options}
          value={day}
          onValueChange={setDay}
        />
        <SegmentedControl
          shorten="others"
          label={t.weekday}
          options={options}
          value={day}
          onValueChange={setDay}
        />
        <SegmentedControl
          shorten="all"
          label={t.weekday}
          options={options}
          value={day}
          onValueChange={setDay}
        />
      </Variants>
    </ResizableFrame>
  );
}

function IconColors() {
  const t = useTexts(texts);
  const [app, setApp] = useState("docs");
  return (
    <SegmentedControl
      label={t.app}
      options={[
        {
          value: "docs",
          label: t.docs,
          icon: FileText,
          iconColor: "#2f80ed",
        },
        {
          value: "sheets",
          label: t.sheets,
          icon: Table2,
          iconColor: "#1f9d61",
        },
        {
          value: "slides",
          label: t.slides,
          icon: Presentation,
          iconColor: "#f2994a",
        },
      ]}
      value={app}
      onValueChange={setApp}
    />
  );
}

function Counts() {
  const t = useTexts(texts);
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label={t.state}
      options={[
        { value: "all", label: t.all, count: 24 },
        { value: "open", label: t.open, count: 6 },
        { value: "done", label: t.done, count: 18 },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}

function Loading() {
  const t = useTexts(texts);
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label={t.state}
      options={[
        { value: "all", label: t.all, count: "loading" },
        { value: "open", label: t.open, count: "loading" },
        { value: "done", label: t.done, count: "loading" },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <SegmentedControl
      disabled
      label={t.period}
      options={[
        { value: "day", label: t.day },
        { value: "week", label: t.week },
        { value: "month", label: t.month },
      ]}
      value="week"
      onValueChange={() => undefined}
    />
  );
}

function DisabledOption() {
  const t = useTexts(texts);
  const [period, setPeriod] = useState("day");
  return (
    <SegmentedControl
      label={t.period}
      options={[
        { value: "day", label: t.day },
        { value: "week", label: t.week },
        { value: "month", label: t.month, disabled: true },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}

function BesideContent() {
  const t = useTexts(texts);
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
              "max-width var(--duration-screen) var(--ease-in-out), opacity var(--fade-out)",
          }}
        >
          {t.projects}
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
              "flex-basis var(--duration-screen) var(--ease-in-out), opacity var(--fade-in)",
          }}
        >
          <SearchField size="regular" label={t.search} placeholder={t.search} />
        </div>
        <IconButton
          label={searching ? t.closeSearch : t.search}
          aria-expanded={searching}
          style={{ marginInline: "var(--group-gap)" }}
          onClick={() => setSearching(!searching)}
        >
          <Icon icon={searching ? X : Search} />
        </IconButton>
        <SegmentedControl
          shorten="auto"
          label={t.view}
          options={[
            { value: "list", label: t.list, short: List },
            { value: "grid", label: t.grid, short: LayoutGrid },
            { value: "board", label: t.board, short: Columns3 },
          ]}
          value={view}
          onValueChange={setView}
        />
      </div>
    </ResizableFrame>
  );
}

function Fill() {
  const t = useTexts(texts);
  const [period, setPeriod] = useState("week");
  return (
    <div style={{ width: 420 }}>
      <SegmentedControl
        fill
        label={t.period}
        options={[
          { value: "day", label: t.day },
          { value: "week", label: t.week },
          { value: "month", label: t.month },
          { value: "quarter", label: t.quarter },
        ]}
        value={period}
        onValueChange={setPeriod}
      />
    </div>
  );
}

function Filtering() {
  const t = useTexts(texts);
  const [state, setState] = useState("all");
  const meetings = [
    { title: t.m1, state: "done" },
    { title: t.m2, state: "open" },
    { title: t.m3, state: "done" },
  ];
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 420 }}>
      <SegmentedControl
        size="large"
        label={t.filter}
        options={[
          { value: "all", label: t.all, count: 24 },
          { value: "open", label: t.open, count: 6 },
          { value: "done", label: t.done, count: 18 },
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
}

export default function SegmentedControlDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.icons} of={WithIcons} />
      <Example title={t.iconOnly} of={IconOnly} />
      <Example title={t.iconColors} of={IconColors} />
      <Example title={t.shortNames} of={ShortNames} />
      <Example title={t.shortIcons} of={ShortIcons} />
      <Example title={t.room} note={t.roomNote} of={BesideContent} />
      <Example title={t.shortening} of={Shortening} />
      <Example title={t.counts} of={Counts} />
      <Example title={t.sizes} note={t.sizesNote} of={Sizes} />
      <Example title={t.loading} of={Loading} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.option} of={DisabledOption} />
      <Example title={t.fill} of={Fill} />
      <Example title={t.scene} of={Filtering} />
    </Examples>
  );
}
