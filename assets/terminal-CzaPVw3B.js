var e={texts:{scene:`串流輸出`,sceneNote:`新行出現時會自動捲動到底部；往上捲動檢視時則會暫停跟隨。`,failed:`執行失敗`,done:`已完成`,doneNote:`執行結束的指令會收合成單行，點擊即可檢視完整輸出。`,running:`執行中`,again:`重新播放`,quiet:`無輸出內容`,importing:`正在將 12 月報帳資料匯入會計系統`,imported:`已將 12 月報帳資料匯入會計系統`,checked:`單據總額與匯入金額不符`,cleaned:`已清除暫存檔案`},code:{done:`import { Terminal } from "./ui/terminal";

const output = \`Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts
Writing entries
  214 entries, total 3,482,160
Finished\`;

export function Done() {
  return (
    <Terminal
      command="ledger import expenses-2026-12.csv --match-receipts"
      output={output}
      state="done"
      text="已將 12 月報帳資料匯入會計系統"
      durationMs={5500}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}`,running:`import { useState } from "react";
import { Terminal } from "./ui/terminal";

export function Running() {
  const [since] = useState(() => Date.now() - 3000);
  return (
    <Terminal
      command="ledger import expenses-2026-12.csv --match-receipts"
      output={\`Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts\`}
      state="running"
      text="正在將 12 月報帳資料匯入會計系統"
      since={since}
      style={{ width: 560 }}
    />
  );
}`,failed:`import { Terminal } from "./ui/terminal";

export function Failed() {
  return (
    <Terminal
      command="ledger verify --period 2026-12"
      output={\`Comparing 214 entries with 212 receipts

  row  88   entry 12,400   receipt  1,240
  row 131   entry  8,900   receipt missing
  row 132   entry  8,900   receipt missing

3 entries differ\`}
      state="failed"
      text="單據總額與匯入金額不符"
      durationMs={1800}
      exitCode={1}
      style={{ width: 560 }}
    />
  );
}`,quiet:`import { Terminal } from "./ui/terminal";

export function Quiet() {
  return (
    <Terminal
      defaultOpen
      command="rm -r tmp/receipts-2026-12"
      state="done"
      text="已清除暫存檔案"
      durationMs={300}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}`,"coming-in":`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Terminal } from "./ui/terminal";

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

export function ComingIn() {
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
        重新播放
      </Button>
      <Terminal
        key={since}
        command="ledger import expenses-2026-12.csv --match-receipts"
        output={rows.slice(0, shown).join("\\n")}
        state={done ? "done" : "running"}
        text={
          done
            ? "已將 12 月報帳資料匯入會計系統"
            : "正在將 12 月報帳資料匯入會計系統"
        }
        since={since}
        durationMs={done ? 3900 : undefined}
        exitCode={done ? 0 : undefined}
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}`}};export{e as default};