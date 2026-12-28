import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { StatChange } from "../../registry/ui/stat-change";
import { StatGroup, StatTile } from "../../registry/ui/stat-tile";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "数値タイル", zh: "数据卡片", en: "Stat tile" },
  group: "content",
};

export const texts = defineTexts({
  ja: {
    compared: "前月からの変化",
    comparedNote:
      "増加と減少のどちらが望ましいかをbetterで指定します。省略すると変化は中立として扱われます。",
    orders: "注文数",
    returns: "返品数",
    visitors: "訪問者数",
    since: "前月比",
    basic: "基本",
    main: "強調表示",
    noted: "補足テキスト付き",
    long: "長い値",
    loading: "読み込み中",
    mainNote: "StatGroup の中で primary を付けるのは1つだけにします。",
    loadingNote: "読み込み中もタイルの高さは変わりません。",
    figures: "グループ表示",
    month: "今月の利用",
    made: "作成した文書",
    items: "件",
    time: "編集時間",
    change: "先月より12%増",
    hours: "時間",
    cost: "費用",
    toggle: "読み込み状態を切り替え",
    spent: "¥12,400",
  },
  zh: {
    compared: "较上月变化",
    comparedNote:
      "better用于指定上升还是下降为正向变化。未指定时，变化显示为中性。",
    orders: "订单数",
    returns: "退货数",
    visitors: "访客数",
    since: "较上月",
    basic: "基本用法",
    main: "主指标",
    noted: "带说明",
    long: "长数值",
    loading: "加载中",
    mainNote: "每组最多突出一个主指标。",
    loadingNote: "加载期间高度保持不变。",
    figures: "组合展示",
    month: "本月使用情况",
    made: "新建文档",
    items: "份",
    time: "编辑时长",
    change: "比上月多 12%",
    hours: "小时",
    cost: "费用",
    toggle: "切换加载状态",
    spent: "¥12,400",
  },
  en: {
    compared: "Change from last month",
    comparedNote:
      "better says whether up or down is good. Without it, the change is neutral.",
    orders: "Orders",
    returns: "Returns",
    visitors: "Visitors",
    since: "from last month",
    basic: "Basic",
    main: "Primary metric",
    noted: "With note",
    long: "Long value",
    loading: "Loading",
    mainNote: "Pass primary to highlight at most one key metric in a group.",
    loadingNote:
      "The tile keeps its height while loading so surrounding content doesn’t shift.",
    figures: "Metric group",
    month: "This month",
    made: "Documents",
    items: "created",
    time: "Active time",
    change: "Up 12%",
    hours: "hours",
    cost: "Cost",
    toggle: "Toggle loading",
    spent: "¥12,400",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label={t.made} value="128" unit={t.items} />
        <StatTile label={t.time} value="46.5" unit={t.hours} />
      </StatGroup>
    </Card>
  );
}

function Main() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label={t.made} value="128" unit={t.items} primary />
        <StatTile label={t.time} value="46.5" unit={t.hours} />
      </StatGroup>
    </Card>
  );
}

function WithNote() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label={t.time} note={t.change} value="46.5" unit={t.hours} />
      </StatGroup>
    </Card>
  );
}

function Compared() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile
          label={t.orders}
          value="264"
          change={<StatChange value={0.12} better="up" note={t.since} />}
        />
        <StatTile
          label={t.returns}
          value="19"
          change={<StatChange value={0.08} better="down" note={t.since} />}
        />
        <StatTile
          label={t.visitors}
          value="1,820"
          change={<StatChange value={-0.034} note={t.since} />}
        />
      </StatGroup>
    </Card>
  );
}

function LongValue() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label={t.made} value="128" unit={t.items} />
        <StatTile label={t.cost} value={t.spent} wrap />
      </StatGroup>
    </Card>
  );
}

function Loading() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label={t.made} value={undefined} unit={t.items} />
        <StatTile label={t.time} value={undefined} unit={t.hours} />
      </StatGroup>
    </Card>
  );
}

function Month() {
  const t = useTexts(texts);
  const [loaded, setLoaded] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card style={{ width: 620, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>{t.month}</CardTitle>
        </CardHeader>
        <StatGroup>
          <StatTile
            label={t.made}
            value={loaded ? "128" : undefined}
            unit={t.items}
            primary
          />
          <StatTile
            label={t.time}
            note={t.change}
            value={loaded ? "46.5" : undefined}
            unit={t.hours}
          />
          <StatTile label={t.cost} value={loaded ? t.spent : undefined} wrap />
        </StatGroup>
      </Card>
      <Button tone="ghost" size="small" onClick={() => setLoaded(!loaded)}>
        {t.toggle}
      </Button>
    </div>
  );
}

export default function StatTileDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} ground="desk" of={Basic} />
      <Example title={t.main} note={t.mainNote} ground="desk" of={Main} />
      <Example title={t.noted} ground="desk" of={WithNote} />
      <Example
        title={t.compared}
        note={t.comparedNote}
        ground="desk"
        of={Compared}
      />
      <Example title={t.long} ground="desk" of={LongValue} />
      <Example
        title={t.loading}
        note={t.loadingNote}
        ground="desk"
        of={Loading}
      />
      <Example title={t.figures} ground="desk" of={Month} />
    </Examples>
  );
}
