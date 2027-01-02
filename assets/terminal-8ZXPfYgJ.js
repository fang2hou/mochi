var e={texts:{scene:`실시간 출력`,sceneNote:`새 줄이 들어오면 자동으로 따라 내려가며, 위로 스크롤하면 멈춥니다.`,failed:`실패`,done:`완료됨`,doneNote:`실행이 끝난 명령은 한 줄로 접힙니다. 행을 클릭하면 전체 출력을 볼 수 있습니다.`,running:`실행 중`,again:`다시 재생`,quiet:`출력 없음`,importing:`12월 경비 내역을 회계 시스템에 반영하는 중`,imported:`12월 경비 내역을 회계 시스템에 반영 완료`,checked:`영수증 합계와 불러온 금액이 일치하지 않음`,cleaned:`임시 파일 정리 완료`},code:{done:`import { Terminal } from "./ui/terminal";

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
      text="12월 경비 내역을 회계 시스템에 반영 완료"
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
      text="12월 경비 내역을 회계 시스템에 반영하는 중"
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
      text="영수증 합계와 불러온 금액이 일치하지 않음"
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
      text="임시 파일 정리 완료"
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
        다시 재생
      </Button>
      <Terminal
        key={since}
        command="ledger import expenses-2026-12.csv --match-receipts"
        output={rows.slice(0, shown).join("\\n")}
        state={done ? "done" : "running"}
        text={
          done
            ? "12월 경비 내역을 회계 시스템에 반영 완료"
            : "12월 경비 내역을 회계 시스템에 반영하는 중"
        }
        since={since}
        durationMs={done ? 3900 : undefined}
        exitCode={done ? 0 : undefined}
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}`}};export{e as default};