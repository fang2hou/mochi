import {
  Bold,
  Building2,
  Italic,
  Package,
  Strikethrough,
  Underline,
  UserRound,
} from "lucide-react";
import { useState } from "react";
import { Icon } from "../../registry/ui/icon";
import { Toggle } from "../../registry/ui/toggle";
import { ToggleGroup } from "../../registry/ui/toggle-group";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "トグルグループ", zh: "切换按钮组", en: "Toggle group" },
  group: "inputs",
  order: 17,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote: "選べるのは1つだけです。もう一度押すと解除されます。",
    several: "複数選択",
    withCount: "件数付き",
    withIcon: "アイコン付き",
    joined: "一体型グループ",
    joinedNote: "joined でボタンを 1 つのコンテナにまとめます。",
    scene: "テキスト書式の切り替え",
    kind: "種類",
    customer: "お客様",
    product: "製品",
    person: "人物",
    term: "用語",
    format: "文字の書式",
    bold: "太字",
    italic: "斜体",
    underline: "下線",
    strike: "取り消し線",
    sentence: "選んだ書式がこの文に付きます。",
    disabled: "無効",
  },
  zh: {
    basic: "基本用法",
    basicNote: "默认单选，再次点击取消选中。",
    several: "多选",
    withCount: "带数量",
    withIcon: "带图标",
    joined: "合并底板",
    joinedNote: "传入 joined 后，按钮共享同一块底板。",
    scene: "文本样式工具栏",
    kind: "种类",
    customer: "客户",
    product: "产品",
    person: "人物",
    term: "术语",
    format: "文字格式",
    bold: "粗体",
    italic: "斜体",
    underline: "下划线",
    strike: "删除线",
    sentence: "选中的格式会用在这句话上。",
    disabled: "禁用",
  },
  en: {
    basic: "Basic",
    basicNote:
      "Selects one item at a time; press the active item again to clear it.",
    several: "Multiple selection",
    withCount: "With counts",
    withIcon: "With icons",
    joined: "Joined",
    joinedNote: "Use joined so toggles share a single background.",
    scene: "Text formatting",
    kind: "Type",
    customer: "Customers",
    product: "Products",
    person: "People",
    term: "Terms",
    format: "Text style",
    bold: "Bold",
    italic: "Italic",
    underline: "Underline",
    strike: "Strikethrough",
    sentence: "This sentence reflects the selected styles.",
    disabled: "Disabled",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <ToggleGroup label={t.kind} defaultValue={["customer"]}>
      <Toggle value="customer">{t.customer}</Toggle>
      <Toggle value="product">{t.product}</Toggle>
      <Toggle value="person">{t.person}</Toggle>
    </ToggleGroup>
  );
}

function Several() {
  const t = useTexts(texts);
  const [kinds, setKinds] = useState(["customer", "person"]);
  return (
    <ToggleGroup label={t.kind} multiple value={kinds} onValueChange={setKinds}>
      <Toggle value="customer">{t.customer}</Toggle>
      <Toggle value="product">{t.product}</Toggle>
      <Toggle value="person">{t.person}</Toggle>
      <Toggle value="term">{t.term}</Toggle>
    </ToggleGroup>
  );
}

function WithIcon() {
  const t = useTexts(texts);
  return (
    <ToggleGroup label={t.kind} defaultValue={["product"]}>
      <Toggle value="customer" leading={<Icon icon={Building2} />}>
        {t.customer}
      </Toggle>
      <Toggle value="product" leading={<Icon icon={Package} />}>
        {t.product}
      </Toggle>
      <Toggle value="person" leading={<Icon icon={UserRound} />}>
        {t.person}
      </Toggle>
    </ToggleGroup>
  );
}

function WithCount() {
  const t = useTexts(texts);
  return (
    <ToggleGroup label={t.kind} multiple defaultValue={["customer"]}>
      <Toggle value="customer" size="small" count={12}>
        {t.customer}
      </Toggle>
      <Toggle value="product" size="small" count={8}>
        {t.product}
      </Toggle>
      <Toggle value="person" size="small" count={21}>
        {t.person}
      </Toggle>
    </ToggleGroup>
  );
}

function Joined() {
  const t = useTexts(texts);
  return (
    <ToggleGroup label={t.format} joined multiple defaultValue={["bold"]}>
      <Toggle value="bold" label={t.bold} tone="plain" size="compact">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle value="italic" label={t.italic} tone="plain" size="compact">
        <Icon icon={Italic} />
      </Toggle>
      <Toggle value="underline" label={t.underline} tone="plain" size="compact">
        <Icon icon={Underline} />
      </Toggle>
    </ToggleGroup>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <ToggleGroup label={t.kind} disabled defaultValue={["product"]}>
      <Toggle value="customer">{t.customer}</Toggle>
      <Toggle value="product">{t.product}</Toggle>
      <Toggle value="person">{t.person}</Toggle>
    </ToggleGroup>
  );
}

function StyledSentence() {
  const t = useTexts(texts);
  const [styles, setStyles] = useState(["bold"]);
  const lines = [
    styles.includes("underline") && "underline",
    styles.includes("strike") && "line-through",
  ].filter(Boolean);
  return (
    <div
      style={{ display: "grid", gap: "var(--space-6)", justifyItems: "center" }}
    >
      <ToggleGroup
        label={t.format}
        joined
        multiple
        value={styles}
        onValueChange={setStyles}
      >
        <Toggle value="bold" label={t.bold} tone="plain" size="compact">
          <Icon icon={Bold} />
        </Toggle>
        <Toggle value="italic" label={t.italic} tone="plain" size="compact">
          <Icon icon={Italic} />
        </Toggle>
        <Toggle
          value="underline"
          label={t.underline}
          tone="plain"
          size="compact"
        >
          <Icon icon={Underline} />
        </Toggle>
        <Toggle value="strike" label={t.strike} tone="plain" size="compact">
          <Icon icon={Strikethrough} />
        </Toggle>
      </ToggleGroup>
      <p
        style={{
          margin: 0,
          fontWeight: styles.includes("bold") ? 700 : undefined,
          fontStyle: styles.includes("italic") ? "italic" : undefined,
          textDecoration: lines.join(" ") || undefined,
        }}
      >
        {t.sentence}
      </p>
    </div>
  );
}

export default function ToggleGroupDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.several} of={Several} />
      <Example title={t.withIcon} of={WithIcon} />
      <Example title={t.withCount} of={WithCount} />
      <Example title={t.joined} note={t.joinedNote} of={Joined} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.scene} of={StyledSentence} />
    </Examples>
  );
}
