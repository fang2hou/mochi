import { useState } from "react";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarGroupLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "../../registry/ui/menubar";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "メニューバー", zh: "菜单栏", en: "Menubar" },
  group: "actions",
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote:
      "メニューが1つ開いている間は、ポインターや左右の矢印キーで隣のメニューがすぐに開きます。",
    choices: "チェック項目とラジオ項目",
    disabled: "無効",
    commands: "文書の操作",
    file: "ファイル",
    edit: "編集",
    view: "表示",
    zoom: "ズーム",
    help: "ヘルプ",
    newDocument: "新規文書",
    open: "開く…",
    export: "書き出し",
    plainText: "プレーンテキスト",
    print: "印刷…",
    undo: "元に戻す",
    redo: "やり直す",
    cut: "切り取り",
    copy: "コピー",
    paste: "貼り付け",
    shortcuts: "キーボードショートカット",
    contact: "サポートに連絡",
    ruler: "ルーラー",
    outline: "アウトライン",
    pageSize: "用紙サイズ",
  },
  zh: {
    basic: "基本用法",
    basicNote: "当一个菜单打开时，移动指针或按左右方向键会立即切换到相邻菜单。",
    choices: "复选与单选项",
    disabled: "禁用",
    commands: "文档命令",
    file: "文件",
    edit: "编辑",
    view: "视图",
    zoom: "缩放",
    help: "帮助",
    newDocument: "新建文档",
    open: "打开…",
    export: "导出",
    plainText: "纯文本",
    print: "打印…",
    undo: "撤销",
    redo: "重做",
    cut: "剪切",
    copy: "复制",
    paste: "粘贴",
    shortcuts: "键盘快捷键",
    contact: "联系支持",
    ruler: "标尺",
    outline: "大纲",
    pageSize: "页面大小",
  },
  en: {
    basic: "Basic",
    basicNote:
      "Hover or press the left and right arrow keys while a menu is open to switch to the next menu immediately.",
    choices: "Checkboxes and radios",
    disabled: "Disabled",
    commands: "Document commands",
    file: "File",
    edit: "Edit",
    view: "View",
    zoom: "Zoom",
    help: "Help",
    newDocument: "New document",
    open: "Open…",
    export: "Export",
    plainText: "Plain text",
    print: "Print…",
    undo: "Undo",
    redo: "Redo",
    cut: "Cut",
    copy: "Copy",
    paste: "Paste",
    shortcuts: "Keyboard shortcuts",
    contact: "Contact support",
    ruler: "Ruler",
    outline: "Outline",
    pageSize: "Page size",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Menubar aria-label={t.commands}>
      <MenubarMenu>
        <MenubarTrigger>{t.file}</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            {t.newDocument}
            <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            {t.open}
            <MenubarShortcut>⌘O</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>{t.export}</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>PDF</MenubarItem>
              <MenubarItem>Markdown</MenubarItem>
              <MenubarItem>{t.plainText}</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarItem>
            {t.print}
            <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>{t.edit}</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            {t.undo}
            <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled>
            {t.redo}
            <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            {t.cut}
            <MenubarShortcut>⌘X</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            {t.copy}
            <MenubarShortcut>⌘C</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            {t.paste}
            <MenubarShortcut>⌘V</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>{t.help}</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>{t.shortcuts}</MenubarItem>
          <MenubarItem>{t.contact}</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}

function Choices() {
  const t = useTexts(texts);
  const [hasRuler, setRuler] = useState(true);
  const [hasOutline, setOutline] = useState(false);
  const [zoom, setZoom] = useState("100");
  return (
    <Menubar aria-label={t.commands}>
      <MenubarMenu>
        <MenubarTrigger>{t.view}</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked={hasRuler} onCheckedChange={setRuler}>
            {t.ruler}
          </MenubarCheckboxItem>
          <MenubarCheckboxItem
            checked={hasOutline}
            onCheckedChange={setOutline}
          >
            {t.outline}
          </MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>{t.zoom}</MenubarTrigger>
        <MenubarContent>
          <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
            <MenubarGroupLabel>{t.pageSize}</MenubarGroupLabel>
            <MenubarRadioItem value="75">75%</MenubarRadioItem>
            <MenubarRadioItem value="100">100%</MenubarRadioItem>
            <MenubarRadioItem value="150">150%</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}

function DisabledMenu() {
  const t = useTexts(texts);
  return (
    <Menubar aria-label={t.commands}>
      <MenubarMenu>
        <MenubarTrigger>{t.file}</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>{t.newDocument}</MenubarItem>
          <MenubarItem>{t.open}</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu disabled>
        <MenubarTrigger>{t.edit}</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>{t.copy}</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>{t.help}</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>{t.contact}</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}

export default function MenubarDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.choices} of={Choices} />
      <Example title={t.disabled} of={DisabledMenu} />
    </Examples>
  );
}
