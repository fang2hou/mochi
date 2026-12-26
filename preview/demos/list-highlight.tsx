import { useState } from "react";
import { ListHighlight } from "../../registry/ui/list-highlight";
import { pressClass } from "../../registry/ui/press";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "リストハイライト", zh: "列表高亮", en: "List highlight" },
  group: "motion",
  order: 21,
};

const texts = defineTexts({
  ja: {
    current: "選択項目のあるリスト",
    currentNote:
      "移動の途中で選択先が変わっても、その時点の位置と速度を引き継いで次の項目へ向かいます。",
    hover: "ホバーのみのリスト",
    hoverNote: "選択中の行がなければ、ホバーの背景だけが表示されます。",
    periods: "期間",
    today: "今日",
    yesterday: "昨日",
    week: "この1週間",
    month: "この1か月",
    all: "すべての期間",
  },
  zh: {
    current: "带选中项",
    currentNote: "移动中切换目标时，保持当前位置和速度继续过渡。",
    hover: "无选中项",
    hoverNote: "未选中任何行时，只显示悬停背景。",
    periods: "时间范围",
    today: "今天",
    yesterday: "昨天",
    week: "最近一周",
    month: "最近一个月",
    all: "全部时间",
  },
  en: {
    current: "With active selection",
    currentNote:
      "Interrupting a transition redirects smoothly from its current position and velocity.",
    hover: "Hover only",
    hoverNote:
      "Without a selected row, only the hover highlight follows the pointer.",
    periods: "Period",
    today: "Today",
    yesterday: "Yesterday",
    week: "Past week",
    month: "Past month",
    all: "All time",
  },
});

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

function WithChoice() {
  const t = useTexts(texts);
  const periods = [t.today, t.yesterday, t.week, t.month, t.all];
  const [chosen, setChosen] = useState(t.yesterday);
  return (
    <div
      role="group"
      aria-label={t.periods}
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
          className={`ui-highlight-row ${pressClass}`}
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
}

function WithoutChoice() {
  const t = useTexts(texts);
  return (
    <div
      role="group"
      aria-label={t.periods}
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
        className={`ui-highlight-row ${pressClass}`}
        style={row}
      >
        {t.today}
      </button>
      <button
        type="button"
        className={`ui-highlight-row ${pressClass}`}
        style={row}
      >
        {t.yesterday}
      </button>
      <button
        type="button"
        className={`ui-highlight-row ${pressClass}`}
        style={row}
      >
        {t.week}
      </button>
    </div>
  );
}

export default function ListHighlightDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.current} note={t.currentNote} of={WithChoice} />
      <Example title={t.hover} note={t.hoverNote} of={WithoutChoice} />
    </Examples>
  );
}
