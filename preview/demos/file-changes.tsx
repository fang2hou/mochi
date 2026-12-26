import { useState } from "react";
import { InlineMeta } from "../../registry/ui/metadata";
import { FileChanges } from "../../registry/ui/file-changes";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ファイル変更", zh: "文件变更", en: "File changes" },
  group: "agents",
  order: 15,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote:
      "フォルダーは押すと折りたため、開く操作がなければファイルはボタンになりません。",
    open: "ファイルを開く操作",
    openNote: "ファイルを押したときに何を開くかは利用側で指定します。",
    opened: "開いたファイル",
    nothing: "まだ何も開いていません。",
    title: "見出しの変更",
    heading: "今回変更したファイル",
    contract: "契約/2027年度/業務委託契約書.docx",
    secrecy: "契約/2027年度/秘密保持契約書_みなと工業_改訂版_第4版.docx",
    minutes: "議事録/12月定例.md",
    draft: "議事録/12月定例_下書き.md",
    month: "今月の予定.xlsx",
  },
  zh: {
    basic: "基本用法",
    basicNote: "点击文件夹可收起；无打开操作时，文件不渲染为按钮。",
    open: "打开文件",
    openNote: "点击文件后的打开行为由调用方决定。",
    opened: "打开的文件",
    nothing: "还没有打开文件。",
    title: "自定义标题",
    heading: "本次文件变更",
    contract: "合同/2027年度/业务外包合同.docx",
    secrecy: "合同/2027年度/保密协议_海港工业股份有限公司_修订稿_第4版.docx",
    minutes: "会议纪要/12月例会.md",
    draft: "会议纪要/12月例会_草稿.md",
    month: "本月安排.xlsx",
  },
  en: {
    basic: "Basic",
    basicNote:
      "Click a folder to collapse it; without an open handler, files render as static rows.",
    open: "Clickable files",
    openNote: "Handle file clicks to open a diff or preview.",
    opened: "Opened",
    nothing: "No file opened yet.",
    title: "Custom title",
    heading: "Changed files",
    contract: "Contracts/2027/Service agreement.docx",
    secrecy:
      "Contracts/2027/Confidentiality agreement Harbor Works revised v4.docx",
    minutes: "Minutes/December meeting.md",
    draft: "Minutes/December meeting draft.md",
    month: "This month.xlsx",
  },
});

function Basic() {
  return (
    <FileChanges
      style={{ width: 560 }}
      files={[
        { path: "site/pages/contact/form.tsx", added: 38, removed: 12 },
        { path: "site/pages/contact/thanks.tsx", change: "added", added: 27 },
        { path: "site/styles/form.css", added: 9, removed: 4 },
      ]}
    />
  );
}

function Openable() {
  const t = useTexts(texts);
  const [opened, setOpened] = useState<string>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-5)",
        width: 560,
      }}
    >
      <FileChanges
        files={[
          { path: t.contract, added: 24, removed: 9 },
          { path: t.secrecy, change: "added", added: 86 },
          { path: t.minutes, added: 12, removed: 3 },
          { path: t.draft, change: "deleted", removed: 41 },
          { path: t.month, added: 5 },
        ]}
        onOpenFile={(file) => setOpened(file.path)}
      />
      <p
        style={{
          margin: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
        }}
        aria-live="polite"
      >
        {opened === undefined ? (
          t.nothing
        ) : (
          <InlineMeta items={[t.opened, opened]} />
        )}
      </p>
    </div>
  );
}

function WithTitle() {
  const t = useTexts(texts);
  return (
    <FileChanges
      style={{ width: 560 }}
      title={t.heading}
      files={[{ path: t.minutes, added: 12, removed: 3 }]}
    />
  );
}

export default function FileChangesDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.open} note={t.openNote} of={Openable} />
      <Example title={t.title} of={WithTitle} />
    </Examples>
  );
}
