import { RotateCw } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { StableWidthText } from "../../registry/ui/stable-width-text";
import {
  Toast,
  ToastProvider,
  ToastStack,
  useToast,
} from "../../registry/ui/toast";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "トースト", zh: "Toast", en: "Toast" },
  group: "overlays",
  order: 9,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    promise: "非同期処理の通知",
    summarise: "要約を作成",
    stack: "Provider なしで使う",
    stackNote:
      "ToastStack は単体でも使え、外側に ToastProvider があるときは同じ通知枠にまとまります。",
    imperativeNote:
      "ホバーしている間は自動で閉じません。右または下へのスワイプで閉じられます。",
    declarative: "コンポーネントとして表示",
    declarativeNote:
      "マウントされている間ずっと表示されるため、解消するまで残したいエラー通知に向いています。",
    copied: "リンクをコピーしました",
    oneLine: "メッセージのみ",
    sharedTitle: "議事録を共有しました",
    sharedText:
      "参加者6名にメールで通知しました。共有範囲は会議の設定からいつでも変更できます。",
    withTitle: "タイトルと説明文",
    several: "複数の通知",
    added: (count: number) => `タスクを${count}件追加しました`,
    success: "成功",
    failure: "失敗",
    saved: "変更を保存しました",
    notSaved: "保存できませんでした",
    offline: "通信が切れています。接続を確認してください。",
    action: "アクション付き",
    removed: "議題「来期の採用計画」を削除しました",
    undo: "元に戻す",
    restored: "元に戻しました",
    withUndo: "議題を削除",
    writing: "要約を作成しています…",
    written: "要約を作成しました",
    notWritten: "要約を作成できませんでした",
    clear: "エラーを解消する",
    raise: "エラーを表示",
    retry: "再試行",
    listFailed: "チェックリストを更新できませんでした",
    recordingError: "録音のエラー",
    micFailed: "録音を開始できませんでした。マイクの権限を確認してください。",
  },
  zh: {
    basic: "基本用法",
    promise: "跟踪异步操作",
    summarise: "生成摘要",
    stack: "单独使用 ToastStack",
    stackNote:
      "ToastStack 可以不包裹 Provider 单独渲染；如果外层有 Provider，会自动合并到同一队列。",
    imperativeNote: "鼠标悬停时暂停倒计时，向右或向下滑动可关闭。",
    declarative: "声明式用法",
    declarativeNote: "组件渲染期间会一直显示，适合需要持续提醒的错误。",
    copied: "已复制链接",
    oneLine: "单行提示",
    sharedTitle: "已分享会议纪要",
    sharedText: "已用邮件通知 6 位参会人。分享范围可随时在会议设置里更改。",
    withTitle: "带标题和说明",
    several: "连续触发多条",
    added: (count: number) => `已添加 ${count} 条待办`,
    success: "成功",
    failure: "失败",
    saved: "更改已保存",
    notSaved: "保存失败",
    offline: "网络已断开，请检查连接。",
    action: "带操作按钮",
    removed: "已删除议题“下一季度招聘计划”",
    undo: "撤销",
    restored: "已恢复",
    withUndo: "带撤销按钮",
    writing: "正在生成摘要…",
    written: "摘要已生成",
    notWritten: "生成摘要失败",
    clear: "清除错误",
    raise: "触发错误",
    retry: "重试",
    listFailed: "清单更新失败",
    recordingError: "录音出错",
    micFailed: "无法开始录音，请检查麦克风权限。",
  },
  en: {
    basic: "Basic",
    promise: "Promise",
    summarise: "Summarize",
    stack: "Without a provider",
    stackNote:
      "ToastStack can run standalone or join an enclosing provider’s stack.",
    imperativeNote:
      "Timers pause on hover, and users can swipe right or down to dismiss.",
    declarative: "Controlled",
    declarativeNote:
      "Controlled toasts stay on screen while rendered, which works well for persistent errors.",
    copied: "Link copied",
    oneLine: "One line",
    sharedTitle: "Notes shared",
    sharedText:
      "Six attendees were notified by email. Manage access in meeting settings.",
    withTitle: "With title",
    several: "Multiple toasts",
    added: (count: number) => `${count} follow-ups added`,
    success: "Success",
    failure: "Error",
    saved: "Changes saved",
    notSaved: "Could not save",
    offline: "You are offline. Check your connection.",
    action: "With action",
    removed: "Deleted “Q2 hiring plan”",
    undo: "Undo",
    restored: "Restored",
    withUndo: "Delete with undo",
    writing: "Writing summary…",
    written: "Summary ready",
    notWritten: "Couldn’t write summary",
    clear: "Clear error",
    raise: "Trigger error",
    retry: "Try again",
    listFailed: "Couldn’t update the checklist",
    recordingError: "Recording error",
    micFailed: "Couldn’t start recording. Check microphone permissions.",
  },
});

function CopyLink() {
  const t = useTexts(texts);
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => toast.add({ description: t.copied })}
    >
      {t.oneLine}
    </Button>
  );
}

function Basic() {
  return (
    <ToastProvider>
      <CopyLink />
    </ToastProvider>
  );
}

function ShareMinutes() {
  const t = useTexts(texts);
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({ title: t.sharedTitle, description: t.sharedText })
      }
    >
      {t.withTitle}
    </Button>
  );
}

function WithTitle() {
  return (
    <ToastProvider>
      <ShareMinutes />
    </ToastProvider>
  );
}

function AddFollowUp() {
  const t = useTexts(texts);
  const toast = useToast();
  const [count, setCount] = useState(1);
  return (
    <Button
      tone="secondary"
      onClick={() => {
        toast.add({ description: t.added(count) });
        setCount(count + 1);
      }}
    >
      {t.several}
    </Button>
  );
}

function Several() {
  return (
    <ToastProvider>
      <AddFollowUp />
    </ToastProvider>
  );
}

function SaveChanges() {
  const t = useTexts(texts);
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => toast.add({ type: "success", description: t.saved })}
    >
      {t.success}
    </Button>
  );
}

function Success() {
  return (
    <ToastProvider>
      <SaveChanges />
    </ToastProvider>
  );
}

function FailToSave() {
  const t = useTexts(texts);
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({
          type: "danger",
          priority: "high",
          timeout: 0,
          title: t.notSaved,
          description: t.offline,
        })
      }
    >
      {t.failure}
    </Button>
  );
}

function Failure() {
  return (
    <ToastProvider>
      <FailToSave />
    </ToastProvider>
  );
}

function DeleteTopic() {
  const t = useTexts(texts);
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const id = toast.add({
          description: t.removed,
          actionProps: {
            children: t.undo,
            onClick: () => {
              toast.close(id);
              toast.add({ type: "success", description: t.restored });
            },
          },
        });
      }}
    >
      {t.withUndo}
    </Button>
  );
}

function Undo() {
  return (
    <ToastProvider>
      <DeleteTopic />
    </ToastProvider>
  );
}

function Summarise() {
  const t = useTexts(texts);
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const work = new Promise((done) => window.setTimeout(done, 1800));
        void toast.promise(work, {
          loading: t.writing,
          success: t.written,
          error: t.notWritten,
        });
      }}
    >
      {t.summarise}
    </Button>
  );
}

function Waiting() {
  return (
    <ToastProvider>
      <Summarise />
    </ToastProvider>
  );
}

function WhileTrue() {
  const t = useTexts(texts);
  const [failed, setFailed] = useState(false);
  return (
    <ToastProvider>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        <StableWidthText
          current={failed ? t.clear : t.raise}
          variants={[t.clear, t.raise]}
          align="center"
        />
      </Button>
      {failed && (
        <Toast
          urgent
          tone="danger"
          action={
            <Button
              tone="ghost"
              size="compact"
              leading={<Icon icon={RotateCw} />}
              onClick={() => setFailed(false)}
            >
              {t.retry}
            </Button>
          }
          onClose={() => setFailed(false)}
        >
          {t.listFailed}
        </Toast>
      )}
    </ToastProvider>
  );
}

function WithoutProvider() {
  const t = useTexts(texts);
  const [failed, setFailed] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        {t.recordingError}
      </Button>
      {failed && (
        <ToastStack>
          <Toast urgent onClose={() => setFailed(false)}>
            {t.micFailed}
          </Toast>
        </ToastStack>
      )}
    </>
  );
}
export default function ToastDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.imperativeNote} of={Basic} />
      <Example title={t.withTitle} of={WithTitle} />
      <Example title={t.several} of={Several} />
      <Example title={t.success} of={Success} />
      <Example title={t.failure} of={Failure} />
      <Example title={t.action} of={Undo} />
      <Example title={t.promise} of={Waiting} />
      <Example title={t.declarative} note={t.declarativeNote} of={WhileTrue} />
      <Example title={t.stack} note={t.stackNote} of={WithoutProvider} />
    </Examples>
  );
}
