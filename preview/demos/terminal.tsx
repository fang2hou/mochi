import { useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import { Terminal } from "../../registry/ui/terminal";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ターミナル", zh: "终端", en: "Terminal" },
  group: "agents",
  order: 10,
};

export const texts = defineTexts({
  ja: {
    scene: "ストリーミング出力",
    sceneNote:
      "新しい出力に合わせて自動スクロールし、上に戻すと追従を止めます。",
    failed: "失敗",
    done: "完了",
    doneNote: "完了すると1行にまとまり、クリックすると出力を展開できます。",
    running: "実行中",
    again: "もう一度再生",
    quiet: "出力なし",
    importing: "12月分の経費を会計システムに取り込んでいます",
    imported: "12月分の経費を会計システムに取り込みました",
    checked: "取り込んだ金額と領収書の合計が一致しませんでした",
    cleaned: "不要な一時ファイルを削除しました",
  },
  zh: {
    scene: "实时输出",
    sceneNote: "输出时自动滚到底部，往回翻看时暂停滚动。",
    failed: "失败",
    done: "已完成",
    doneNote: "命令执行完成后自动收起为一行，点击可查看终端输出。",
    running: "进行中",
    again: "重新播放",
    quiet: "无输出",
    importing: "正在把 12 月的报销导入财务系统",
    imported: "已把 12 月的报销导入财务系统",
    checked: "报销金额与发票核对不一致",
    cleaned: "清理了用完的临时文件",
  },
  en: {
    scene: "Streaming output",
    sceneNote: "Output auto-scrolls with new lines until you scroll up.",
    failed: "Failed",
    done: "Done",
    doneNote:
      "Finished commands collapse to one line. Click the row to view the full output.",
    running: "Running",
    again: "Play again",
    quiet: "No output",
    importing: "Importing December expenses into the accounting system",
    imported: "Imported December expenses into the accounting system",
    checked: "Receipt totals don’t match the imported amounts",
    cleaned: "Cleared temporary files",
  },
});

const output = `Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts
Writing entries
  214 entries, total 3,482,160
Finished`;

function Done() {
  const t = useTexts(texts);
  return (
    <Terminal
      command="ledger import expenses-2026-12.csv --match-receipts"
      output={output}
      state="done"
      text={t.imported}
      durationMs={5500}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}

function Running() {
  const t = useTexts(texts);
  const [since] = useState(() => Date.now() - 3000);
  return (
    <Terminal
      command="ledger import expenses-2026-12.csv --match-receipts"
      output={`Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts`}
      state="running"
      text={t.importing}
      since={since}
      style={{ width: 560 }}
    />
  );
}

function Failed() {
  const t = useTexts(texts);
  return (
    <Terminal
      command="ledger verify --period 2026-12"
      output={`Comparing 214 entries with 212 receipts

  row  88   entry 12,400   receipt  1,240
  row 131   entry  8,900   receipt missing
  row 132   entry  8,900   receipt missing

3 entries differ`}
      state="failed"
      text={t.checked}
      durationMs={1800}
      exitCode={1}
      style={{ width: 560 }}
    />
  );
}

function Quiet() {
  const t = useTexts(texts);
  return (
    <Terminal
      defaultOpen
      command="rm -r tmp/receipts-2026-12"
      state="done"
      text={t.cleaned}
      durationMs={300}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}

const rows = [
  "Reading expenses-2026-12.csv",
  "  214 rows, 9 columns",
  "Matching receipts",
  "  rows   1 to  30   ok",
  "  rows  31 to  60   ok",
  "  rows  61 to  90   ok",
  "  rows  91 to 120   ok",
  "  rows 121 to 150   ok",
  "  rows 151 to 180   ok",
  "  rows 181 to 214   ok",
  "Writing entries",
  "  214 entries, total 3,482,160",
  "Finished",
];

function ComingIn() {
  const t = useTexts(texts);
  const [shown, setShown] = useState(0);
  const [since, setSince] = useState(Date.now);
  const done = shown === rows.length;
  useEffect(() => {
    if (done) return undefined;
    const timer = window.setTimeout(() => setShown(shown + 1), 300);
    return () => window.clearTimeout(timer);
  }, [shown, done]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setShown(0);
          setSince(Date.now());
        }}
      >
        {t.again}
      </Button>
      <Terminal
        key={since}
        command="ledger import expenses-2026-12.csv --match-receipts"
        output={rows.slice(0, shown).join("\n")}
        state={done ? "done" : "running"}
        text={done ? t.imported : t.importing}
        since={since}
        durationMs={done ? 3900 : undefined}
        exitCode={done ? 0 : undefined}
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}

export default function TerminalDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.done} note={t.doneNote} of={Done} />
      <Example title={t.running} of={Running} />
      <Example title={t.failed} of={Failed} />
      <Example title={t.quiet} of={Quiet} />
      <Example title={t.scene} note={t.sceneNote} of={ComingIn} />
    </Examples>
  );
}
