import { Building2, Check, X } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Chip } from "../../registry/ui/chip";
import { DrawnCheck, Thinking } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "チップ", zh: "标签", en: "Chip" },
  group: "content",
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote:
      "属性やタグ、担当者などを並べて示すときに使います。状態にはバッジを使います。",
    tones: "トーン",
    before: "会議前",
    guests: "参加者",
    client: "取引先",
    logged: "記録済み",
    unsaved: "未保存",
    three: "3件",
    ai: "AI 提案",
    deeper: "トーンの暗い背景",
    leading: "先頭アイコン",
    loggedAt: "14:32に記録済み",
    trailing: "末尾アイコン",
    name: "佐藤 美咲",
    scene: "保存状態の切り替え",
    sceneNote: "クリックするたびに状態が切り替わります。",
    title: "第4四半期の振り返り",
    editing: "編集中",
    saving: "保存中",
    saved: "自動保存済み",
    remove: "削除可能",
    filters: "適用中の絞り込み",
    filtersLabel: "絞り込み条件",
    filterSize: "Mサイズ",
    filterColour: "セージ",
    filterPrice: "8,000円以下",
    filterStock: "在庫あり",
    clearAll: "すべて解除",
    restore: "リセット",
  },
  zh: {
    basic: "基本用法",
    basicNote: "视觉上比徽标更轻，适合展示分类、属性或相关人员。",
    tones: "色调",
    before: "会议前",
    guests: "参会人",
    client: "客户",
    logged: "已记录",
    unsaved: "未保存",
    three: "3 项",
    ai: "AI 建议",
    deeper: "在深一层背景上",
    leading: "前置内容",
    loggedAt: "14:32 已记录",
    trailing: "后置内容",
    name: "林晓雯",
    scene: "保存状态",
    sceneNote: "点击标题，可以切换旁边的保存状态。",
    title: "第四季度回顾",
    editing: "编辑中",
    saving: "正在保存",
    saved: "已自动保存",
    remove: "可移除",
    filters: "已选筛选条件",
    filtersLabel: "筛选条件",
    filterSize: "M码",
    filterColour: "鼠尾草绿",
    filterPrice: "350元以下",
    filterStock: "有货",
    clearAll: "清除全部",
    restore: "重置",
  },
  en: {
    basic: "Basic",
    basicNote:
      "Use chips for tags, attributes, or active filters, and Badge for single-word status.",
    tones: "Tones",
    before: "Before the meeting",
    guests: "Attendees",
    client: "Client",
    logged: "Recorded",
    unsaved: "Unsaved",
    three: "3 items",
    ai: "AI suggestion",
    deeper: "On a muted background",
    leading: "Leading icon",
    loggedAt: "Recorded at 2:32 PM",
    trailing: "Trailing element",
    name: "Maya Reed",
    scene: "Save status",
    sceneNote: "Click the document title to cycle through the save states.",
    title: "Q4 business review",
    editing: "Editing",
    saving: "Saving",
    saved: "Saved",
    remove: "Removable",
    filters: "Active filters",
    filtersLabel: "Filters",
    filterSize: "Size M",
    filterColour: "Sage",
    filterPrice: "Under $80",
    filterStock: "In stock",
    clearAll: "Clear all",
    restore: "Reset",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <Chip>{t.before}</Chip>;
}

function Tones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone">
      <Chip tone="neutral">{t.before}</Chip>
      <Chip tone="quiet">{t.guests}</Chip>
      <Chip tone="accent">{t.client}</Chip>
      <Chip tone="success">{t.logged}</Chip>
      <Chip tone="warning">{t.unsaved}</Chip>
      <Chip tone="danger">{t.three}</Chip>
      <Chip tone="ai">{t.ai}</Chip>
    </Variants>
  );
}

function OnSunken() {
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
}

function WithIcon() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Chip tone="accent" leading={<Icon icon={Building2} size={14} />}>
        {t.client}
      </Chip>
      <Chip tone="success" leading={<Icon icon={Check} size={14} />}>
        {t.loggedAt}
      </Chip>
    </div>
  );
}

function Trailing() {
  const t = useTexts(texts);
  return <Chip trailing={<Icon icon={X} size={14} />}>{t.name}</Chip>;
}

function Removable() {
  const t = useTexts(texts);
  const [isThere, setIsThere] = useState(true);
  return isThere ? (
    <Chip onRemove={() => setIsThere(false)}>{t.name}</Chip>
  ) : (
    <Button tone="ghost" size="compact" onClick={() => setIsThere(true)}>
      {t.restore}
    </Button>
  );
}

function ActiveFilters() {
  const t = useTexts(texts);
  const all = [t.filterSize, t.filterColour, t.filterPrice, t.filterStock];
  const [filters, setFilters] = useState(all);
  return (
    <div
      role="group"
      aria-label={t.filtersLabel}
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
        {filters.length > 0 ? t.clearAll : t.restore}
      </Button>
    </div>
  );
}

function SavingState() {
  const t = useTexts(texts);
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
        <strong>{t.title}</strong>
        <Chip
          tone={state === 2 ? "success" : "quiet"}
          style={{ justifyContent: "center", minWidth: 120 }}
          leading={state === 2 ? <DrawnCheck size={16} /> : undefined}
        >
          {state === 0 && t.editing}
          {state === 1 && <Thinking label={t.saving} />}
          {state === 2 && t.saved}
        </Chip>
      </span>
    </Button>
  );
}

export default function ChipDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.tones} of={Tones} />
      <Example title={t.deeper} of={OnSunken} />
      <Example title={t.leading} of={WithIcon} />
      <Example title={t.trailing} of={Trailing} />
      <Example title={t.remove} of={Removable} />
      <Example title={t.filters} of={ActiveFilters} />
      <Example title={t.scene} note={t.sceneNote} of={SavingState} />
    </Examples>
  );
}
