import type { VirtualElement } from "@floating-ui/dom";
import {
  Bell,
  Bold,
  Highlighter,
  MessageSquare,
  Plus,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import { useRef, useState } from "react";
import { Button, IconButton } from "../../registry/ui/button";
import { Field, FieldLabel } from "../../registry/ui/field";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "../../registry/ui/menu";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { useRoundSelection } from "../../registry/ui/round-selection";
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
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    side: "表示方向",
    align: "揃え位置",
    emptyText: "空の状態",
    sidesNote: "",
    top: "上",
    bottom: "下",
    left: "左",
    right: "右",
    start: "先頭",
    center: "中央",
    end: "末尾",
    notices: "通知",
    two: "新しい議事録が2件あります。",
    padded: "テキストやフォームを入れる",
    paddedNote:
      "デフォルトの余白はリスト向けの4pxです。テキストや入力欄を置くときは padded を指定して余白を広げます。",
    view: "表示の設定",
    viewText: "一覧に表示する期間を指定します。",
    days: "過去の日数",
    apply: "適用する",
    none: "通知はありません",
    noneText: "会議が終わると、議事録の通知がここに届きます。",
    grows: "表示方向の固定",
    growsNote:
      "lockSide を指定すると、開いたあとに中身が増えても反対側へ反転しません。",
    addGuests: "参加者を追加",
    guests: "参加者",
    oneMore: "もう1人追加",
    sato: "佐藤 美咲",
    tanaka: "田中 健",
    suzuki: "鈴木 遥",
    takahashi: "高橋 悠",
    ito: "伊藤 葵",
    app: "要素を指定して開く",
    appNote:
      "基準にする要素を anchor に渡して開閉します。Esc キーで閉じるとフォーカスは元のボタンに戻ります。",
    draft: "外側クリックで閉じない",
    draftNote:
      "disablePointerDismissal を指定すると、外側をクリックしても閉じません。",
    menu: "メニューから開く",
    text: "テキスト選択ツールバー",
    textNote: "",
    remove: "会議を削除",
    removeTitle: "この会議を削除しますか？",
    which: "3月の定例会議",
    cancel: "キャンセル",
    removeIt: "削除する",
    saveTemplate: "テンプレートとして保存",
    templateName: "テンプレート名",
    weekly: "週次の定例",
    giveUp: "キャンセル",
    save: "保存する",
    actions: "操作",
    addComment: "コメントを付ける",
    comment: "コメント",
    commentText: "メニューから開いた場合も、フォーカスはこのパネルへ移ります。",
    passage:
      "見積もりは、利用者40名、契約1年を前提に作り直すことになりました。導入は4月の第2週から始め、最初の2週間は営業部だけで使います。テキストを選択すると、その位置にツールバーが表示されます。",
    chosen: "選んだ文字",
    bold: "太字",
    marker: "ハイライト",
    menuNote:
      "メニューからコメント欄を開く例です。initialFocus でボタンに戻さず入力欄へすぐフォーカスを移します。",
  },
  zh: {
    basic: "基本用法",
    side: "弹出方向",
    align: "对齐方式",
    emptyText: "空状态",
    sidesNote: "",
    top: "上",
    bottom: "下",
    left: "左",
    right: "右",
    start: "首端",
    center: "居中",
    end: "末端",
    notices: "通知",
    two: "有 2 份新的会议纪要。",
    padded: "内嵌文本与表单",
    paddedNote:
      "默认只有和菜单一样的 4 px 内边距；放文字或表单控件时加上 padded 留出空间。",
    view: "显示设置",
    viewText: "设置列表展示最近多少天的会议。",
    days: "展示天数",
    apply: "应用",
    none: "没有通知",
    noneText: "会议结束后，生成的纪要会显示在这里。",
    grows: "展开后内容变高",
    growsNote:
      "加上 lockSide 后，内容变高时面板仍留在弹出的一侧，不会翻到另一侧。",
    addGuests: "添加参会人",
    guests: "参会人",
    oneMore: "再加一人",
    sato: "林晓雯",
    tanaka: "陈宇",
    suzuki: "赵一帆",
    takahashi: "王思远",
    ito: "周可欣",
    app: "受控打开与定位",
    appNote:
      "何时打开、贴在哪个元素旁都由代码控制；按 Esc 关闭后焦点回到原按钮。",
    draft: "点击外部不关闭",
    draftNote: "适合带输入的面板，避免误点外部关闭面板而丢失已填内容。",
    menu: "从菜单触发",
    text: "跟随选中的文字",
    textNote: "用鼠标选中一段文字，面板会出现在选区上方。",
    remove: "删除会议",
    removeTitle: "要删除这次会议吗？",
    which: "3 月例会",
    cancel: "取消",
    removeIt: "删除",
    saveTemplate: "存为模板",
    templateName: "模板名称",
    weekly: "每周例会",
    giveUp: "放弃",
    save: "保存",
    actions: "操作",
    addComment: "添加评论",
    comment: "评论",
    commentText: "从菜单打开时，焦点也会移到这个面板。",
    passage:
      "报价单按 40 个账号、一年合同期重新出一版。4 月第二周上线，前两周先在销售部试用。试着选中这里的一段文字，上方就会弹出操作面板。",
    chosen: "选中的文字",
    bold: "粗体",
    marker: "高亮",
    menuNote:
      "从菜单项打开评论框时传入 initialFocus，让焦点直接进入输入框而非回到菜单按钮。",
  },
  en: {
    basic: "Basic",
    side: "Side",
    align: "Alignment",
    emptyText: "Empty state",
    sidesNote: "",
    top: "Top",
    bottom: "Bottom",
    left: "Left",
    right: "Right",
    start: "Start",
    center: "Center",
    end: "End",
    notices: "Notifications",
    two: "Two new sets of meeting notes are ready.",
    padded: "Padded content",
    paddedNote:
      "Pass padded for text and form controls; default padding is 4 px to fit menu-like lists.",
    view: "View settings",
    viewText: "Choose how many days of activity to show.",
    days: "Days back",
    apply: "Apply",
    none: "No notifications",
    noneText: "Meeting notes appear here once a call ends.",
    grows: "Locking the side",
    growsNote:
      "Set lockSide to prevent the popover from flipping sides as its content grows.",
    addGuests: "Add attendees",
    guests: "Attendees",
    oneMore: "Add another",
    sato: "Maya Reed",
    tanaka: "Owen Clarke",
    suzuki: "Ines Duarte",
    takahashi: "Theo Lang",
    ito: "Ruth Okoye",
    app: "Custom anchor",
    appNote:
      "Open the popover in code against any element; pressing Esc closes it and restores focus.",
    draft: "With a form",
    draftNote:
      "Clicking outside won’t close the popover, so typed input isn’t lost.",
    menu: "Opened from a menu",
    text: "Text selection",
    textNote: "Select text to anchor the popover above the selection.",
    remove: "Delete meeting",
    removeTitle: "Delete this meeting?",
    which: "The March meeting",
    cancel: "Cancel",
    removeIt: "Delete",
    saveTemplate: "Save as template",
    templateName: "Template name",
    weekly: "Weekly meeting",
    giveUp: "Cancel",
    save: "Save",
    actions: "Actions",
    addComment: "Add a comment",
    comment: "Comment",
    commentText: "Focus lands right here after the menu closes.",
    passage:
      "We’ll update the quote for 40 users on a one-year contract. Rollout starts the second week of April, beginning with Sales for the first two weeks. Highlight any text here to try the formatting toolbar.",
    chosen: "Selected text",
    bold: "Bold",
    marker: "Highlight",
    menuNote:
      "A menu item opens a comment box. Pass initialFocus to focus the field on open rather than the menu button.",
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

function Confirm() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="danger-soft"
        leading={<Icon icon={Trash2} />}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {t.remove}
      </Button>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={trigger}
          aria-label={t.removeTitle}
          align="start"
        >
          <div
            style={{
              display: "grid",
              gap: "var(--space-4)",
              width: 280,
              padding: "var(--space-6)",
            }}
          >
            <strong>{t.removeTitle}</strong>
            <span
              style={{
                color: "var(--color-text-3)",
                fontSize: "var(--text-note)",
              }}
            >
              {t.which}
            </span>
            <div
              style={{
                display: "grid",
                gridAutoFlow: "column",
                gridAutoColumns: "minmax(0, 1fr)",
                gap: "var(--space-4)",
              }}
            >
              <Button
                tone="ghost"
                size="small"
                autoFocus
                onClick={() => setOpen(false)}
              >
                {t.cancel}
              </Button>
              <Button tone="danger" size="small" onClick={() => setOpen(false)}>
                {t.removeIt}
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}

function Draft() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="secondary"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {t.saveTemplate}
      </Button>
      <Popover open={open} onOpenChange={setOpen} disablePointerDismissal>
        <PopoverContent
          anchor={trigger}
          aria-label={t.saveTemplate}
          side="top"
          align="start"
        >
          <div
            style={{
              display: "grid",
              gap: "var(--space-4)",
              width: 280,
              padding: "var(--space-6)",
            }}
          >
            <Field>
              <FieldLabel>{t.templateName}</FieldLabel>
              <Input
                value={name}
                placeholder={t.weekly}
                autoFocus
                onValueChange={setName}
              />
            </Field>
            <div
              style={{
                display: "grid",
                gridAutoFlow: "column",
                gridAutoColumns: "minmax(0, 1fr)",
                gap: "var(--space-4)",
              }}
            >
              <Button tone="ghost" size="small" onClick={() => setOpen(false)}>
                {t.giveUp}
              </Button>
              <Button
                tone="primary"
                size="small"
                disabled={name.trim() === ""}
                onClick={() => setOpen(false)}
              >
                {t.save}
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}

function FromMenu() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Menu>
        <MenuTrigger ref={trigger} render={<Button tone="secondary" />}>
          {t.actions}
        </MenuTrigger>
        <MenuContent align="start">
          <MenuItem onClick={() => setOpen(true)}>
            <Icon icon={MessageSquare} />
            {t.addComment}
          </MenuItem>
        </MenuContent>
      </Menu>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={trigger}
          aria-label={t.comment}
          align="start"
          initialFocus
        >
          <div
            style={{
              display: "grid",
              gap: "var(--space-4)",
              width: 280,
              padding: "var(--space-6)",
            }}
          >
            <strong>{t.comment}</strong>
            <span
              style={{
                color: "var(--color-text-3)",
                fontSize: "var(--text-note)",
              }}
            >
              {t.commentText}
            </span>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}

function AtText() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  const anchor = useRef<VirtualElement | null>(null);
  const text = useRef<HTMLParagraphElement>(null);
  useRoundSelection(text, { held: open });
  const place = () => {
    const selection = document.getSelection();
    if (
      selection === null ||
      selection.isCollapsed ||
      !text.current?.contains(selection.anchorNode)
    ) {
      setOpen(false);
      return;
    }
    const range = selection.getRangeAt(0).cloneRange();
    anchor.current = {
      getBoundingClientRect: () => range.getBoundingClientRect(),
      getClientRects: () => range.getClientRects(),
      contextElement: text.current,
    };
    setOpen(true);
  };
  return (
    <>
      <p
        ref={text}
        onPointerUp={place}
        onKeyUp={(event) => event.key.startsWith("Arrow") && place()}
        style={{
          maxWidth: 560,
          margin: 0,
          lineHeight: "var(--leading-subtitle)",
        }}
      >
        {t.passage}
      </p>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={() => anchor.current}
          aria-label={t.chosen}
          side="top"
          sideOffset={8}
        >
          <div style={{ display: "flex", gap: "var(--control-gap)" }}>
            <IconButton
              label={t.bold}
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={Bold} />
            </IconButton>
            <IconButton
              label={t.marker}
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={Highlighter} />
            </IconButton>
            <IconButton
              label={t.comment}
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={MessageSquare} />
            </IconButton>
          </div>
        </PopoverContent>
      </Popover>
    </>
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
      <Example title={t.app} note={t.appNote} of={Confirm} />
      <Example title={t.draft} note={t.draftNote} of={Draft} />
      <Example title={t.menu} note={t.menuNote} of={FromMenu} />
      <Example title={t.text} note={t.textNote} of={AtText} />
    </Examples>
  );
}
