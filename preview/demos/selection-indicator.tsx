import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { pressClass } from "../../registry/ui/press";
import { SelectionIndicator } from "../../registry/ui/selection-indicator";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: {
    ja: "選択インジケーター",
    zh: "选中高亮",
    en: "Selection indicator",
  },
  group: "motion",
  order: 20,
};

export const texts = defineTexts({
  ja: {
    own: "基本",
    ownNote:
      "選択中の要素に data-selected を付けると、インジケーターがそこへスライドします。",
    across: "コンポーネントをまたぐ移動",
    acrossNote:
      "別々の要素に分かれていても、同じ group を指定すれば前の位置からスライドします。",
    none: "未選択",
    switch: "画面の切り替え",
    meetings: "会議",
    knowledge: "ナレッジ",
    settings: "設定",
    clear: "選択を解除",
  },
  zh: {
    own: "自定义按钮组",
    ownNote: "给当前项加上 data-selected，高亮背景会自动滑动到位。",
    across: "跨页面",
    acrossNote:
      "给不同页面的按钮组设置相同的 group，切换页面时高亮会从原位置滑到新位置。",
    none: "无选中项",
    switch: "切换页面",
    meetings: "会议",
    knowledge: "知识库",
    settings: "设置",
    clear: "取消选择",
  },
  en: {
    own: "Custom buttons",
    ownNote:
      "Place SelectionIndicator first in the track and set data-selected on the active button.",
    across: "Across pages",
    acrossNote:
      "Give indicators in separate containers the same group prop so a single highlight slides from the old spot to the new one.",
    none: "No selection",
    switch: "Switch view",
    meetings: "Meetings",
    knowledge: "Docs",
    settings: "Settings",
    clear: "Clear selection",
  },
});

const track = {
  "--holder-height": "40px",
  "--holder-radius": "var(--radius-button-group)",
  "--segment-radius": "var(--inner-radius)",
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--control-gap)",
  padding: "var(--space-2)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-track)",
} as CSSProperties;

function Item({
  icon,
  name,
  selected,
  onSelect,
}: {
  readonly icon: LucideIcon;
  readonly name: string;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={`ui-hover-fade ${pressClass}`}
      data-selected={selected || undefined}
      aria-current={selected ? "page" : undefined}
      onClick={onSelect}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        height: 32,
        padding: "0 var(--space-7)",
        border: 0,
        borderRadius: "var(--inner-radius)",
        cornerShape: "squircle",
        background: "none",
        color: "var(--ground-ink, var(--color-text-2))",
        fontWeight: selected ? 700 : 500,
        cursor: "pointer",
      }}
    >
      <Icon icon={icon} />
      <span className="ui-bold-room" data-text={name}>
        {name}
      </span>
    </button>
  );
}

function OwnRow() {
  const t = useTexts(texts);
  const [place, setPlace] = useState("meetings");
  return (
    <nav className="ui-holder" style={track} aria-label={t.switch}>
      <SelectionIndicator />
      <Item
        icon={Calendar}
        name={t.meetings}
        selected={place === "meetings"}
        onSelect={() => setPlace("meetings")}
      />
      <Item
        icon={BookOpen}
        name={t.knowledge}
        selected={place === "knowledge"}
        onSelect={() => setPlace("knowledge")}
      />
      <Item
        icon={Settings}
        name={t.settings}
        selected={place === "settings"}
        onSelect={() => setPlace("settings")}
      />
    </nav>
  );
}

function Screen({
  place,
  onPlace,
}: {
  readonly place: string;
  readonly onPlace: (place: string) => void;
}) {
  const t = useTexts(texts);
  return (
    <nav className="ui-holder" style={track} aria-label={t.switch}>
      <SelectionIndicator group="pages" />
      <Item
        icon={Calendar}
        name={t.meetings}
        selected={place === "meetings"}
        onSelect={() => onPlace("meetings")}
      />
      <Item
        icon={BookOpen}
        name={t.knowledge}
        selected={place === "knowledge"}
        onSelect={() => onPlace("knowledge")}
      />
      <Item
        icon={Settings}
        name={t.settings}
        selected={place === "settings"}
        onSelect={() => onPlace("settings")}
      />
    </nav>
  );
}

function AcrossPages() {
  const [place, setPlace] = useState("meetings");
  // Every screen has a row of its own, so a new key stands for going to another one.
  return <Screen key={place} place={place} onPlace={setPlace} />;
}

function NothingChosen() {
  const t = useTexts(texts);
  const [place, setPlace] = useState<string>();
  return (
    <div
      style={{ display: "grid", justifyItems: "start", gap: "var(--space-5)" }}
    >
      <nav className="ui-holder" style={track} aria-label={t.switch}>
        <SelectionIndicator />
        <Item
          icon={Calendar}
          name={t.meetings}
          selected={place === "meetings"}
          onSelect={() => setPlace("meetings")}
        />
        <Item
          icon={BookOpen}
          name={t.knowledge}
          selected={place === "knowledge"}
          onSelect={() => setPlace("knowledge")}
        />
        <Item
          icon={Settings}
          name={t.settings}
          selected={place === "settings"}
          onSelect={() => setPlace("settings")}
        />
      </nav>
      <Button tone="ghost" size="small" onClick={() => setPlace(undefined)}>
        {t.clear}
      </Button>
    </div>
  );
}

export default function SelectionIndicatorDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.own} note={t.ownNote} of={OwnRow} />
      <Example title={t.across} note={t.acrossNote} of={AcrossPages} />
      <Example title={t.none} of={NothingChosen} />
    </Examples>
  );
}
