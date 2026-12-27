import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Textarea } from "../../registry/ui/textarea";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "テキストエリア", zh: "多行输入框", en: "Textarea" },
  group: "inputs",
  order: 2,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    memo: "先方は来月の導入を希望している。\n見積もりは2案で提出し、保守の範囲を分けて書く。\n次回は開発チームも同席する。",
    grows: "最大行数の指定",
    growsNote: "maxRows まで伸び、超えた分はスクロールで表示します。",
    fromOne: "1行から伸びる",
    note: "メモ",
    notePlaceholder: "気づいたことを入力",
    short: "ひとこと",
    oneLine: "資料の差し替え版を金曜までに共有します。",
    minutes: "議事メモ",
    invalid: "エラー",
    reason: "理由",
    undecided: "未定",
    readOnly: "読み取り専用",
    lastNotes: "前回のメモ",
    disabled: "無効",
    locked: "会議が終わると書き込めます。",
    scene: "コメント投稿",
    sceneNote: "⌘ + Enter で送信します。",
    comment: "コメント",
    write: "コメントを書く",
    send: "送信",
    none: "まだコメントはありません",
    left: (count: number) => `残り${count}字`,
  },
  zh: {
    basic: "基本用法",
    memo: "对方希望下个月上线。\n报价给两个方案，维护范围单独写清楚。\n下次开发团队也一起参加。",
    grows: "自适应高度",
    growsNote: "超过最大行数后变为框内滚动。",
    fromOne: "初始单行",
    note: "备忘",
    notePlaceholder: "写下要点或待办",
    short: "一句话",
    oneLine: "默认显示一行，内容多了自动变高。",
    minutes: "会议记录",
    invalid: "校验未通过",
    reason: "修改原因",
    undecided: "待定",
    readOnly: "只读",
    lastNotes: "上次会议记录",
    disabled: "禁用",
    locked: "会议结束后可填写。",
    scene: "发表评论",
    sceneNote: "按 ⌘ + Enter 发送。",
    comment: "评论",
    write: "写评论",
    send: "发送",
    none: "还没有评论",
    left: (count: number) => `还可以输入 ${count} 字`,
  },
  en: {
    basic: "Basic",
    memo: "They want to launch next month.\nSend two quote options and break out maintenance separately.\nInclude engineering in the next sync.",
    grows: "Auto-resize",
    growsNote: "The field grows as you type up to maxRows, then scrolls.",
    fromOne: "Single-line start",
    note: "Notes",
    notePlaceholder: "Jot down a note",
    short: "Short message",
    oneLine: "Starts at one row and expands as you type.",
    minutes: "Meeting notes",
    invalid: "Invalid",
    reason: "Reason",
    undecided: "TBD",
    readOnly: "Read-only",
    lastNotes: "Previous notes",
    disabled: "Disabled",
    locked: "Available once the meeting ends.",
    scene: "Comment box",
    sceneNote: "Press ⌘ + Enter to submit.",
    comment: "Comment",
    write: "Write a comment",
    send: "Send",
    none: "No comments yet",
    left: (count: number) => `${count} left`,
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Textarea
      aria-label={t.note}
      placeholder={t.notePlaceholder}
      style={{ width: 440 }}
    />
  );
}

function FromOneRow() {
  const t = useTexts(texts);
  return (
    <Textarea
      aria-label={t.short}
      minRows={1}
      maxRows={5}
      defaultValue={t.oneLine}
      style={{ width: 440 }}
    />
  );
}

function Scrolling() {
  const t = useTexts(texts);
  return (
    <Textarea
      aria-label={t.minutes}
      maxRows={5}
      defaultValue={[t.memo, t.memo, t.memo].join("\n")}
      style={{ width: 440 }}
    />
  );
}

function Invalid() {
  const t = useTexts(texts);
  return (
    <Textarea
      aria-label={t.reason}
      aria-invalid
      minRows={2}
      defaultValue={t.undecided}
      style={{ width: 440 }}
    />
  );
}

function ReadOnly() {
  const t = useTexts(texts);
  return (
    <Textarea
      aria-label={t.lastNotes}
      readOnly
      minRows={2}
      defaultValue={t.memo}
      style={{ width: 440 }}
    />
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Textarea
      aria-label={t.note}
      disabled
      minRows={2}
      defaultValue={t.locked}
      style={{ width: 440 }}
    />
  );
}

function Commenting() {
  const t = useTexts(texts);
  const [text, setText] = useState("");
  const [sent, setSent] = useState<string>();
  const send = () => {
    if (text.trim() === "") return;
    setSent(text.trim());
    setText("");
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 480 }}>
      <Textarea
        aria-label={t.comment}
        placeholder={t.write}
        minRows={2}
        maxRows={8}
        maxLength={200}
        value={text}
        onValueChange={setText}
        onSubmit={send}
        footer={
          <>
            <span className="ui-tabular">{t.left(200 - text.length)}</span>
            <Button
              tone="primary"
              size="small"
              disabled={text.trim() === ""}
              onClick={send}
            >
              {t.send}
            </Button>
          </>
        }
      />
      <p
        aria-live="polite"
        style={{
          margin: 0,
          padding: "0 var(--space-6)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
          whiteSpace: "pre-wrap",
        }}
      >
        {sent ?? t.none}
      </p>
    </div>
  );
}

export default function TextareaDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.fromOne} of={FromOneRow} />
      <Example title={t.grows} note={t.growsNote} of={Scrolling} />
      <Example title={t.invalid} of={Invalid} />
      <Example title={t.readOnly} of={ReadOnly} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.scene} note={t.sceneNote} of={Commenting} />
    </Examples>
  );
}
