import { ArrowLeft, FolderInput, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "../../registry/ui/button";
import { ActionBar, ActionBarText } from "../../registry/ui/action-bar";
import { Icon } from "../../registry/ui/icon";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "アクションバー", zh: "操作栏", en: "Action bar" },
  group: "layout",
  order: 15,
};

export const texts = defineTexts({
  ja: {
    centred: "基本",
    centredNote: "framed を指定すると、バー全体を1つの枠にまとめます。",
    selection: "選択中の操作",
    backButton: "戻るボタン",
    three: "3件を選択中",
    move: "移動",
    remove: "削除",
    clear: "選択を解除",
    back: "一覧へ戻る",
  },
  zh: {
    centred: "底部悬浮",
    centredNote:
      "加上 framed 可把列表和操作栏放入同一容器，出现和收起都有过渡动画。",
    selection: "批量操作栏",
    backButton: "返回按钮",
    three: "已选 3 项",
    move: "移动",
    remove: "删除",
    clear: "取消选择",
    back: "返回列表",
  },
  en: {
    centred: "Selection bar",
    centredNote: "Pass framed to group the actions in a single floating bar.",
    selection: "Selection actions",
    backButton: "Back button",
    three: "3 selected",
    move: "Move",
    remove: "Delete",
    clear: "Clear selection",
    back: "Back to list",
  },
});

function Selection() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        {t.selection}
      </Button>
      <ActionBar framed open={open}>
        <ActionBarText>{t.three}</ActionBarText>
        <Button tone="quiet" size="small" leading={<Icon icon={FolderInput} />}>
          {t.move}
        </Button>
        <Button
          tone="danger-tint"
          size="small"
          leading={<Icon icon={Trash2} />}
        >
          {t.remove}
        </Button>
        <IconButton
          label={t.clear}
          tone="plain"
          size="small"
          tooltipSide="top"
          onClick={() => setOpen(false)}
        >
          <Icon icon={X} />
        </IconButton>
      </ActionBar>
    </>
  );
}

function BackButton() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        {t.backButton}
      </Button>
      <ActionBar open={open}>
        <Button
          tone="ghost"
          leading={<Icon icon={ArrowLeft} />}
          onClick={() => setOpen(false)}
        >
          {t.back}
        </Button>
      </ActionBar>
    </>
  );
}

export default function ActionBarDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.centred} note={t.centredNote} of={Selection} />
      <Example title={t.backButton} of={BackButton} />
    </Examples>
  );
}
