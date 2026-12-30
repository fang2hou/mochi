import { LogOut, Trash2, TriangleAlert } from "lucide-react";
import { useEffect, useState } from "react";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
  AlertDialogTrigger,
  ConfirmDialog,
} from "../../registry/ui/alert-dialog";
import { Button } from "../../registry/ui/button";
import { Field, FieldLabel } from "../../registry/ui/field";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "アラートダイアログ", zh: "确认对话框", en: "Alert dialog" },
  group: "overlays",
};

export const texts = defineTexts({
  ja: {
    danger: "取り消せない操作",
    warning: "注意が必要な操作",
    locked: "処理中のロック",
    lockedNote: "locked を指定している間は閉じられず、ボタンも無効になります。",
    confirm: "基本",
    confirmNote:
      "通常は ConfirmDialog を使います。初期フォーカスはキャンセルボタンに置かれ、背景をクリックしても閉じません。",
    end: "会議を終了",
    endTitle: "会議を終了しますか？",
    endText: "録音を止めて、議事録の作成を始めます。",
    endIt: "終了する",
    remove: "会議を削除",
    removeTitle: "この会議を削除しますか？",
    removeText: "議事録と録音も削除され、元に戻せません。",
    removeIt: "削除する",
    overwrite: "上書きして保存",
    overwriteTitle: "ほかの人の変更を上書きしますか？",
    overwriteText: "3分前に別の参加者がこのメモを更新しています。",
    overwriteIt: "上書きする",
    parts: "カスタム構成",
    partsNote:
      "ConfirmDialog に収まらない構成にしたいときは、サブコンポーネントを組み合わせます。",
    discard: "下書きを破棄",
    discardTitle: "下書きを破棄しますか？",
    discardText: "書きかけのメモは保存されていません。",
    backToEdit: "編集に戻る",
    discardIt: "破棄する",
    strongDanger: "重大で取り消せない操作",
    strongNote:
      'emphasis="strong" は、影響が大きく元に戻せない場合にだけ使います。',
    strongWarning: "重大な注意",
    erase: "ワークスペースを削除",
    eraseTitle: "ワークスペースを削除しますか？",
    eraseText:
      "42人のメンバー全員がアクセスできなくなり、すべてのデータが完全に消えます。",
    typeName: "確認のため「北星デザイン」と入力",
    workspace: "北星デザイン",
    cancel: "キャンセル",
    eraseIt: "完全に削除",
    transfer: "全額を送金",
    transferTitle: "¥4,800,000 を送金しますか？",
    transferText: "すぐに着金し、あとから取り消すことはできません。",
    transferIt: "送金する",
  },
  zh: {
    danger: "危险操作",
    warning: "警示操作",
    locked: "任务进行中禁止关闭",
    lockedNote: "异步操作完成前不能关闭对话框，按钮也会禁用。",
    confirm: "直接使用 ConfirmDialog",
    confirmNote: "打开后默认聚焦“取消”按钮，点击背景遮罩不会关闭。",
    end: "结束会议",
    endTitle: "要结束会议吗？",
    endText: "将停止录音，并开始整理会议纪要。",
    endIt: "结束",
    remove: "删除会议",
    removeTitle: "要删除这次会议吗？",
    removeText: "会议纪要和录音也会一并删除，无法恢复。",
    removeIt: "删除",
    overwrite: "覆盖并保存",
    overwriteTitle: "要覆盖别人的更改吗？",
    overwriteText: "另一位参会人 3 分钟前刚改过这份备忘。",
    overwriteIt: "覆盖",
    parts: "子组件组合",
    partsNote: "",
    discard: "放弃草稿",
    discardTitle: "要放弃草稿吗？",
    discardText: "刚才写的备忘还没保存。",
    backToEdit: "继续编辑",
    discardIt: "放弃",
    strongDanger: "后果严重且不可撤销",
    strongNote: '仅当后果严重且无法撤销时，才使用 emphasis="strong"。',
    strongWarning: "重要警示",
    erase: "删除工作区",
    eraseTitle: "要删除工作区吗？",
    eraseText: "42 名成员将全部失去访问权限，所有数据会被永久删除。",
    typeName: "输入“北星设计”以确认",
    workspace: "北星设计",
    cancel: "取消",
    eraseIt: "永久删除",
    transfer: "全额转账",
    transferTitle: "要转账 ¥480,000 吗？",
    transferText: "款项将立即到账，转出后无法撤回。",
    transferIt: "确认转账",
  },
  en: {
    danger: "Destructive action",
    warning: "Warning",
    locked: "Locked while pending",
    lockedNote:
      "Buttons stay disabled and the dialog remains open until the action finishes.",
    confirm: "Basic confirmation",
    confirmNote:
      "Focus starts on Cancel and backdrop clicks are ignored so users don’t confirm by accident.",
    end: "End meeting",
    endTitle: "End the meeting?",
    endText: "This stops the recording and generates the meeting notes.",
    endIt: "End",
    remove: "Delete meeting",
    removeTitle: "Delete this meeting?",
    removeText: "This permanently deletes the recording and meeting notes.",
    removeIt: "Delete",
    overwrite: "Overwrite",
    overwriteTitle: "Overwrite someone else’s changes?",
    overwriteText: "A teammate edited this note three minutes ago.",
    overwriteIt: "Overwrite",
    parts: "Composition",
    partsNote:
      "Build with the AlertDialog subcomponents directly when ConfirmDialog isn’t flexible enough.",
    discard: "Discard draft",
    discardTitle: "Discard draft?",
    discardText: "The note you started hasn’t been saved.",
    backToEdit: "Keep editing",
    discardIt: "Discard",
    strongDanger: "Severe and permanent",
    strongNote:
      'Use emphasis="strong" only when the consequences are severe and can’t be undone.',
    strongWarning: "Severe warning",
    erase: "Delete workspace",
    eraseTitle: "Delete this workspace?",
    eraseText:
      "All 42 members lose access, and all data is permanently deleted.",
    typeName: "Type “Northstar Design” to confirm",
    workspace: "Northstar Design",
    cancel: "Cancel",
    eraseIt: "Delete forever",
    transfer: "Transfer everything",
    transferTitle: "Transfer $48,000?",
    transferText: "The money arrives right away and can’t be recalled.",
    transferIt: "Transfer",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setOpen(true)}>
        {t.end}
      </Button>
      <ConfirmDialog
        open={open}
        icon={LogOut}
        title={t.endTitle}
        body={t.endText}
        confirmLabel={t.endIt}
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}

function Danger() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        {t.remove}
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title={t.removeTitle}
        body={t.removeText}
        confirmLabel={t.removeIt}
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}

function Warning() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="warning-soft" onClick={() => setOpen(true)}>
        {t.overwrite}
      </Button>
      <ConfirmDialog
        open={open}
        tone="warning"
        title={t.overwriteTitle}
        body={t.overwriteText}
        confirmLabel={t.overwriteIt}
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}

function Locked() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => {
      setRunning(false);
      setOpen(false);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [running]);
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        {t.remove}
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title={t.removeTitle}
        body={t.removeText}
        confirmLabel={t.removeIt}
        locked={running}
        onCancel={() => setOpen(false)}
        onConfirm={() => setRunning(true)}
      />
    </>
  );
}

function StrongDanger() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setTyped("");
      }}
    >
      <AlertDialogTrigger render={<Button tone="danger-soft" />}>
        {t.erase}
      </AlertDialogTrigger>
      <AlertDialogContent emphasis="strong" tone="danger">
        <AlertDialogHeader>
          <AlertDialogIcon tone="danger">
            <Icon icon={Trash2} size={20} />
          </AlertDialogIcon>
          <AlertDialogTitle>{t.eraseTitle}</AlertDialogTitle>
          <AlertDialogDescription>{t.eraseText}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogBody>
          <Field>
            <FieldLabel>{t.typeName}</FieldLabel>
            <Input
              autoComplete="off"
              spellCheck={false}
              value={typed}
              onValueChange={setTyped}
            />
          </Field>
        </AlertDialogBody>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button tone="ghost" />}>
            {t.cancel}
          </AlertDialogClose>
          <Button
            tone="danger"
            disabled={typed.trim() !== t.workspace}
            onClick={() => setOpen(false)}
          >
            {t.eraseIt}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function StrongWarning() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="warning-soft" onClick={() => setOpen(true)}>
        {t.transfer}
      </Button>
      <ConfirmDialog
        open={open}
        emphasis="strong"
        tone="warning"
        icon={TriangleAlert}
        title={t.transferTitle}
        body={t.transferText}
        confirmLabel={t.transferIt}
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}

function FromParts() {
  const t = useTexts(texts);
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button tone="secondary" />}>
        {t.discard}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogIcon tone="danger">
            <Icon icon={Trash2} size={20} />
          </AlertDialogIcon>
          <AlertDialogTitle>{t.discardTitle}</AlertDialogTitle>
          <AlertDialogDescription>{t.discardText}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button tone="ghost" />}>
            {t.backToEdit}
          </AlertDialogClose>
          <AlertDialogClose render={<Button tone="danger" />}>
            {t.discardIt}
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default function AlertDialogDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.confirm} note={t.confirmNote} of={Basic} />
      <Example title={t.danger} of={Danger} />
      <Example title={t.warning} of={Warning} />
      <Example title={t.strongDanger} note={t.strongNote} of={StrongDanger} />
      <Example title={t.strongWarning} of={StrongWarning} />
      <Example title={t.locked} note={t.lockedNote} of={Locked} />
      <Example title={t.parts} note={t.partsNote} of={FromParts} />
    </Examples>
  );
}
