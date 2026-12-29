import {
  BellFilled,
  BookmarkFilled,
  PinFilled,
  StarFilled,
} from "lucide-extended-react";
import {
  Bell,
  Bold,
  Bookmark,
  Italic,
  Pin,
  Star,
  Strikethrough,
  Underline,
} from "lucide-react";
import { useState } from "react";
import { Icon } from "../../registry/ui/icon";
import { Toggle, ToggleGroup } from "../../registry/ui/toggle";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "トグルボタン", zh: "切换按钮", en: "Toggle" },
  group: "actions",
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    pressed: "オンの状態",
    pressedTones: "オンのときのトーン",
    iconOnly: "アイコンのみ",
    pressedIcons: "オンのときのアイコン",
    counted: "件数付き",
    iconSizes: "アイコンボタンのサイズ",
    iconNote: "label に操作名を渡します。",
    tones: "トーン",
    tonesNote: "オンにすると太字になりますが、幅は変わりません。",
    unread: "未読のみ",
    pin: "ピン留め",
    disabled: "無効",
    sizes: "サイズ",
    star: "お気に入り",
    filled: "塗りつぶしアイコンへの切り替え",
    filledNote: "pressedIcon にオン用の塗りつぶしアイコンを渡します。",
    bookmark: "ブックマーク",
    notify: "通知",
    mine: "自分の担当",
    bold: "太字",
    scene: "更新の通知",
    follow: "更新を受け取る",
    group: "トグルグループ",
    several: "複数選択",
    joined: "ボタンをつなげる",
    joinedNote:
      "joined を指定すると、ボタンを隙間なく1つにつなげて表示します。",
    kind: "種類",
    customer: "お客様",
    product: "製品",
    person: "人物",
    term: "用語",
    format: "文字の書式",
    italic: "斜体",
    underline: "下線",
    strike: "取り消し線",
    sentence: "選んだ書式がこのテキストに反映されます。",
    groupNote: "選べるのは1つだけで、もう一度クリックすると選択が外れます。",
    styled: "文字の書式",
  },
  zh: {
    basic: "基本用法",
    pressed: "已按下",
    pressedTones: "按下时的色调",
    iconOnly: "纯图标",
    pressedIcons: "已按下的纯图标",
    counted: "带数量",
    iconSizes: "纯图标尺寸",
    iconNote: "用 label 设置无障碍名称。",
    tones: "色调",
    tonesNote: "按下后文字加粗，按钮宽度保持不变。",
    unread: "只看未读",
    pin: "置顶",
    disabled: "禁用",
    sizes: "尺寸",
    star: "收藏",
    filled: "按下时换用填充图标",
    filledNote: "用 pressedIcon 指定按下后显示的填充图标。",
    bookmark: "书签",
    notify: "通知",
    mine: "我负责的",
    bold: "粗体",
    scene: "订阅更新",
    follow: "订阅更新",
    group: "切换按钮组",
    several: "多选",
    joined: "紧凑相连",
    joinedNote: "设置 joined 后，整组按钮合在同一个背景框里。",
    kind: "种类",
    customer: "客户",
    product: "产品",
    person: "人物",
    term: "术语",
    format: "文字格式",
    italic: "斜体",
    underline: "下划线",
    strike: "删除线",
    sentence: "选中的格式会直接应用到这句话上。",
    groupNote: "默认单选，再次点击取消选中。",
    styled: "文字格式工具栏",
  },
  en: {
    basic: "Basic",
    pressed: "Pressed",
    pressedTones: "Pressed tones",
    iconOnly: "Icon only",
    pressedIcons: "Pressed icons",
    counted: "With count",
    iconSizes: "Icon sizes",
    iconNote: "Pass label to give icon-only toggles an accessible name.",
    tones: "Tones",
    tonesNote:
      "Labels turn bold when active without changing the button’s width.",
    unread: "Unread only",
    pin: "Pin",
    disabled: "Disabled",
    sizes: "Sizes",
    star: "Favorite",
    filled: "Filled when pressed",
    filledNote:
      "Use pressedIcon to swap in a filled icon when the toggle is active.",
    bookmark: "Bookmark",
    notify: "Notifications",
    mine: "Mine",
    bold: "Bold",
    scene: "Follow button",
    follow: "Follow updates",
    group: "Toggle group",
    several: "Multiple selection",
    joined: "Joined",
    joinedNote: "Pass joined so the toggles share a single connected bar.",
    kind: "Type",
    customer: "Customers",
    product: "Products",
    person: "People",
    term: "Terms",
    format: "Text style",
    italic: "Italic",
    underline: "Underline",
    strike: "Strikethrough",
    sentence: "This sentence reflects the selected styles.",
    groupNote:
      "By default, users can select one item and click it again to clear the selection.",
    styled: "Text formatting",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <Toggle>{t.unread}</Toggle>;
}

function Pressed() {
  const t = useTexts(texts);
  return <Toggle defaultPressed>{t.unread}</Toggle>;
}

function Group() {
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

function Tones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone">
      <Toggle tone="outline">{t.unread}</Toggle>
      <Toggle tone="quiet">{t.unread}</Toggle>
      <Toggle tone="plain">{t.unread}</Toggle>
    </Variants>
  );
}

function PressedTones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone">
      <Toggle tone="outline" defaultPressed>
        {t.unread}
      </Toggle>
      <Toggle tone="quiet" defaultPressed>
        {t.unread}
      </Toggle>
      <Toggle tone="plain" defaultPressed>
        {t.unread}
      </Toggle>
    </Variants>
  );
}

function IconOnly() {
  const t = useTexts(texts);
  return (
    <Variants by="tone">
      <Toggle
        tone="outline"
        label={t.pin}
        pressedIcon={<Icon icon={PinFilled} />}
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="quiet"
        label={t.pin}
        pressedIcon={<Icon icon={PinFilled} />}
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="plain"
        label={t.pin}
        pressedIcon={<Icon icon={PinFilled} />}
      >
        <Icon icon={Pin} />
      </Toggle>
    </Variants>
  );
}

function PressedIcons() {
  const t = useTexts(texts);
  return (
    <Variants by="tone">
      <Toggle
        tone="outline"
        label={t.pin}
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="quiet"
        label={t.pin}
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="plain"
        label={t.pin}
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
    </Variants>
  );
}

function FilledWhenOn() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Toggle
        label={t.pin}
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        label={t.star}
        pressedIcon={<Icon icon={StarFilled} />}
        defaultPressed
      >
        <Icon icon={Star} />
      </Toggle>
      <Toggle label={t.bookmark} pressedIcon={<Icon icon={BookmarkFilled} />}>
        <Icon icon={Bookmark} />
      </Toggle>
      <Toggle label={t.notify} pressedIcon={<Icon icon={BellFilled} />}>
        <Icon icon={Bell} />
      </Toggle>
    </div>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Toggle disabled>{t.unread}</Toggle>
      <Toggle disabled defaultPressed>
        {t.unread}
      </Toggle>
    </div>
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <Toggle
        size="regular"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        {t.star}
      </Toggle>
      <Toggle
        size="small"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        {t.star}
      </Toggle>
      <Toggle
        size="compact"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        {t.star}
      </Toggle>
      <Toggle
        size="tiny"
        leading={<Icon icon={Star} size={14} />}
        pressedIcon={<Icon icon={StarFilled} size={14} />}
      >
        {t.star}
      </Toggle>
    </Variants>
  );
}

function WithCount() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <Toggle size="regular" count={12} defaultPressed>
        {t.mine}
      </Toggle>
      <Toggle size="small" count={12} defaultPressed>
        {t.mine}
      </Toggle>
      <Toggle size="compact" count={12} defaultPressed>
        {t.mine}
      </Toggle>
      <Toggle size="tiny" count={12} defaultPressed>
        {t.mine}
      </Toggle>
    </Variants>
  );
}

function IconSizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <Toggle size="regular" label={t.bold} tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="small" label={t.bold} tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="compact" label={t.bold} tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="tiny" label={t.bold} tone="plain">
        <Icon icon={Bold} size={14} />
      </Toggle>
    </Variants>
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

function Following() {
  const t = useTexts(texts);
  const [followed, setFollowed] = useState(false);
  return (
    <Toggle
      pressed={followed}
      onPressedChange={setFollowed}
      leading={<Icon icon={Bell} />}
      pressedIcon={<Icon icon={BellFilled} />}
    >
      {t.follow}
    </Toggle>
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

export default function ToggleDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.tonesNote} of={Basic} />
      <Example title={t.group} note={t.groupNote} of={Group} />
      <Example title={t.several} of={Several} />
      <Example title={t.pressed} of={Pressed} />
      <Example title={t.tones} of={Tones} />
      <Example title={t.pressedTones} of={PressedTones} />
      <Example title={t.iconOnly} note={t.iconNote} of={IconOnly} />
      <Example title={t.pressedIcons} of={PressedIcons} />
      <Example title={t.filled} note={t.filledNote} of={FilledWhenOn} />
      <Example title={t.joined} note={t.joinedNote} of={Joined} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.counted} of={WithCount} />
      <Example title={t.iconSizes} of={IconSizes} />
      <Example title={t.scene} of={Following} />
      <Example title={t.styled} of={StyledSentence} />
    </Examples>
  );
}
