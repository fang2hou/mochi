import type { VirtualElement } from "@floating-ui/dom";
import { Bold, Highlighter, MessageSquare, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Button, IconButton } from "../../registry/ui/button";
import { Field, FieldLabel } from "../../registry/ui/field";
import { AnchoredPopover } from "../../registry/ui/anchored-popover";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "../../registry/ui/menu";
import { useRoundSelection } from "../../registry/ui/round-selection";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: {
    ja: "アンカーポップオーバー",
    zh: "锚定气泡卡片",
    en: "Anchored popover",
  },
  group: "overlays",
  order: 4,
};

export const texts = defineTexts({
  ja: {
    app: "要素を指定して開く",
    appNote:
      "基準にする要素を anchor に渡して開閉します。Esc キーで閉じるとフォーカスは元のボタンに戻ります。",
    draft: "外側クリックで閉じない",
    draftNote:
      "disablePointerDismissal を指定すると、外側をクリックしても閉じません。",
    menu: "メニューから開く",
    menuNote: "focusOnOpen を指定すると、フォーカスがパネル内へ移ります。",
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
  },
  zh: {
    app: "受控打开与定位",
    appNote:
      "何时打开、贴在哪个元素旁都由代码控制；按 Esc 关闭后焦点回到原按钮。",
    draft: "点击外部不关闭",
    draftNote: "适合带输入的面板，避免误点外部关闭面板而丢失已填内容。",
    menu: "从菜单触发",
    menuNote: "从菜单打开后，焦点会直接进入面板，不会退回菜单按钮。",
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
  },
  en: {
    app: "Custom anchor",
    appNote:
      "Open the popover in code against any element; pressing Esc closes it and restores focus.",
    draft: "With a form",
    draftNote:
      "Clicking outside won’t close the popover, so typed input isn’t lost.",
    menu: "Opened from a menu",
    menuNote:
      "When opened from a menu item, focus moves into the popover instead of back to the menu trigger.",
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
  },
});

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
      <AnchoredPopover
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        label={t.removeTitle}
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
      </AnchoredPopover>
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
      <AnchoredPopover
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        label={t.saveTemplate}
        placement="top-start"
        disablePointerDismissal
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
      </AnchoredPopover>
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
      <AnchoredPopover
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        label={t.comment}
        focusOnOpen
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
      </AnchoredPopover>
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
      <AnchoredPopover
        open={open}
        anchor={anchor}
        onClose={() => setOpen(false)}
        label={t.chosen}
        placement="top"
        gap={8}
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
      </AnchoredPopover>
    </>
  );
}

export default function AnchoredPopoverDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.app} note={t.appNote} of={Confirm} />
      <Example title={t.draft} note={t.draftNote} of={Draft} />
      <Example title={t.menu} note={t.menuNote} of={FromMenu} />
      <Example title={t.text} note={t.textNote} of={AtText} />
    </Examples>
  );
}
