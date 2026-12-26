import { Bell, Plus, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Field, FieldLabel } from "../../registry/ui/field";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "../../registry/ui/popover";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ポップオーバー", zh: "气泡卡片", en: "Popover" },
  group: "overlays",
  order: 3,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    side: "表示方向",
    align: "揃え位置",
    emptyText: "空の状態",
    sidesNote: "トリガーの側から現れ、閉じるときは同じ方向へ戻ります。",
    top: "上",
    bottom: "下",
    left: "左",
    right: "右",
    start: "先頭",
    center: "中央",
    end: "末尾",
    notices: "通知",
    two: "新しい議事録が2件あります。",
    padded: "テキストやフォームの配置",
    paddedNote: "デフォルトの余白は、メニューと同じ 4 px です。",
    view: "表示の設定",
    viewText: "一覧に出す会議の期間を選びます。",
    days: "さかのぼる日数",
    apply: "適用する",
    none: "通知はありません",
    noneText: "会議が終わると、ここに議事録が届きます。",
    grows: "開いた後の高さ変化",
    growsNote: "lockSide を指定すると、内容が増えても反対側へ反転しません。",
    addGuests: "参加者を追加",
    guests: "参加者",
    oneMore: "もう1人追加",
    sato: "佐藤 美咲",
    tanaka: "田中 健",
    suzuki: "鈴木 遥",
    takahashi: "高橋 悠",
    ito: "伊藤 葵",
  },
  zh: {
    basic: "基本用法",
    side: "弹出方向",
    align: "对齐方式",
    emptyText: "空内容状态",
    sidesNote: "从触发器一侧淡入位移，关闭时原路退回。",
    top: "上",
    bottom: "下",
    left: "左",
    right: "右",
    start: "起点",
    center: "居中",
    end: "终点",
    notices: "通知",
    two: "有 2 份新的会议纪要。",
    padded: "内嵌文本与表单",
    paddedNote: "默认只留 4 px 内边距，与菜单一致。",
    view: "显示设置",
    viewText: "选择列表里显示多久以内的会议。",
    days: "往前天数",
    apply: "应用",
    none: "没有通知",
    noneText: "会议结束后，纪要会送到这里。",
    grows: "打开期间内容增高",
    growsNote: "内容增高时留在初始弹出侧，不会翻转到对侧。",
    addGuests: "添加参会人",
    guests: "参会人",
    oneMore: "再加一人",
    sato: "林晓雯",
    tanaka: "陈宇",
    suzuki: "赵一帆",
    takahashi: "王思远",
    ito: "周可欣",
  },
  en: {
    basic: "Basic",
    side: "Side",
    align: "Alignment",
    emptyText: "Empty state",
    sidesNote: "Animates in and out from the trigger’s edge.",
    top: "Top",
    bottom: "Bottom",
    left: "Remaining",
    right: "Right",
    start: "Start",
    center: "Center",
    end: "End",
    notices: "Notifications",
    two: "Two new sets of meeting notes are ready.",
    padded: "Padded content",
    paddedNote:
      "Use padded for text and controls; the default padding is 4 px, like a menu.",
    view: "View settings",
    viewText: "Choose how far back to show items.",
    days: "Days back",
    apply: "Apply",
    none: "No notifications",
    noneText: "Meeting notes appear here once a call ends.",
    grows: "Growing while open",
    growsNote:
      "With lockSide, the popover never flips to the opposite side as content grows.",
    addGuests: "Add guests",
    guests: "Guests",
    oneMore: "Add another",
    sato: "Maya Reed",
    tanaka: "Owen Clarke",
    suzuki: "Ines Duarte",
    takahashi: "Theo Lang",
    ito: "Ruth Okoye",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Popover>
      <PopoverTrigger render={<Button tone="secondary" />}>
        {t.notices}
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>{t.notices}</PopoverTitle>
        <PopoverDescription>{t.two}</PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}

function Sides() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          {t.top}
        </PopoverTrigger>
        <PopoverContent side="top">
          <PopoverTitle>{t.notices}</PopoverTitle>
          <PopoverDescription>{t.two}</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          {t.bottom}
        </PopoverTrigger>
        <PopoverContent side="bottom">
          <PopoverTitle>{t.notices}</PopoverTitle>
          <PopoverDescription>{t.two}</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          {t.left}
        </PopoverTrigger>
        <PopoverContent side="left">
          <PopoverTitle>{t.notices}</PopoverTitle>
          <PopoverDescription>{t.two}</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          {t.right}
        </PopoverTrigger>
        <PopoverContent side="right">
          <PopoverTitle>{t.notices}</PopoverTitle>
          <PopoverDescription>{t.two}</PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  );
}

function Alignment() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          {t.start}
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>{t.notices}</PopoverTitle>
          <PopoverDescription>{t.two}</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          {t.center}
        </PopoverTrigger>
        <PopoverContent align="center">
          <PopoverTitle>{t.notices}</PopoverTitle>
          <PopoverDescription>{t.two}</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          {t.end}
        </PopoverTrigger>
        <PopoverContent align="end">
          <PopoverTitle>{t.notices}</PopoverTitle>
          <PopoverDescription>{t.two}</PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  );
}

function ViewSettings() {
  const t = useTexts(texts);
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            tone="secondary"
            leading={<Icon icon={SlidersHorizontal} />}
          />
        }
      >
        {t.view}
      </PopoverTrigger>
      <PopoverContent padded align="start">
        <PopoverTitle>{t.view}</PopoverTitle>
        <PopoverDescription>{t.viewText}</PopoverDescription>
        <Field>
          <FieldLabel>{t.days}</FieldLabel>
          <Input inputMode="numeric" defaultValue="30" />
        </Field>
        <PopoverClose render={<Button tone="primary" size="small" />}>
          {t.apply}
        </PopoverClose>
      </PopoverContent>
    </Popover>
  );
}

function Empty() {
  const t = useTexts(texts);
  return (
    <Popover>
      <PopoverTrigger
        render={<Button tone="ghost" leading={<Icon icon={Bell} />} />}
      >
        {t.notices}
      </PopoverTrigger>
      <PopoverContent padded>
        <PopoverTitle>{t.none}</PopoverTitle>
        <PopoverDescription>{t.noneText}</PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}

function Growing() {
  const t = useTexts(texts);
  const people = [t.sato, t.tanaka, t.suzuki, t.takahashi, t.ito];
  const [shown, setShown] = useState(1);
  return (
    <Popover onOpenChange={(open) => open && setShown(1)}>
      <PopoverTrigger
        render={<Button tone="secondary" leading={<Icon icon={Plus} />} />}
      >
        {t.addGuests}
      </PopoverTrigger>
      <PopoverContent padded lockSide align="start">
        <PopoverTitle>{t.guests}</PopoverTitle>
        <ul
          style={{
            display: "grid",
            gap: "var(--space-4)",
            margin: 0,
            padding: 0,
            listStyle: "none",
          }}
        >
          {people.slice(0, shown).map((name) => (
            <li
              key={name}
              style={{
                padding: "var(--space-4) var(--space-6)",
                borderRadius: "var(--radius-button)",
                cornerShape: "squircle",
                background: "var(--color-subtle)",
              }}
            >
              {name}
            </li>
          ))}
        </ul>
        <Button
          tone="ghost"
          size="small"
          disabled={shown === people.length}
          onClick={() => setShown(shown + 1)}
        >
          {t.oneMore}
        </Button>
      </PopoverContent>
    </Popover>
  );
}

export default function PopoverDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.sidesNote} of={Basic} />
      <Example title={t.side} of={Sides} />
      <Example title={t.align} of={Alignment} />
      <Example title={t.padded} note={t.paddedNote} of={ViewSettings} />
      <Example title={t.emptyText} of={Empty} />
      <Example title={t.grows} note={t.growsNote} of={Growing} />
    </Examples>
  );
}
