import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Jd as t,Qi as n,Zi as r,b as i,fu as a,nu as o,x as s}from"./index-DU5dCm-t.js";import{t as c}from"./terminal-FcO7LdG8.js";var l=e(t(),1),u=a(),d={title:{ja:`ターミナル`,zh:`终端`,en:`Terminal`},group:`agents`},f=n({ja:{scene:`ストリーミング出力`,sceneNote:`新しい出力に合わせて自動スクロールし、上に戻すと追従を止めます。`,failed:`失敗`,done:`完了`,doneNote:`完了すると1行にまとまり、クリックすると出力を展開できます。`,running:`実行中`,again:`もう一度再生`,quiet:`出力なし`,importing:`12月分の経費を会計システムに取り込んでいます`,imported:`12月分の経費を会計システムに取り込みました`,checked:`取り込んだ金額と領収書の合計が一致しませんでした`,cleaned:`不要な一時ファイルを削除しました`},zh:{scene:`实时输出`,sceneNote:`输出时自动滚到底部，往回翻看时暂停滚动。`,failed:`失败`,done:`已完成`,doneNote:`命令执行完成后自动收起为一行，点击可查看终端输出。`,running:`进行中`,again:`重新播放`,quiet:`无输出`,importing:`正在把 12 月的报销导入财务系统`,imported:`已把 12 月的报销导入财务系统`,checked:`报销金额与发票核对不一致`,cleaned:`清理了用完的临时文件`},en:{scene:`Streaming output`,sceneNote:`Output auto-scrolls with new lines until you scroll up.`,failed:`Failed`,done:`Done`,doneNote:`Finished commands collapse to one line. Click the row to view the full output.`,running:`Running`,again:`Play again`,quiet:`No output`,importing:`Importing December expenses into the accounting system`,imported:`Imported December expenses into the accounting system`,checked:`Receipt totals don’t match the imported amounts`,cleaned:`Cleared temporary files`}},`terminal.texts`),p=`Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts
Writing entries
  214 entries, total 3,482,160
Finished`;function m(){let e=r(f);return(0,u.jsx)(c,{command:`ledger import expenses-2026-12.csv --match-receipts`,output:p,state:`done`,text:e.imported,durationMs:5500,exitCode:0,style:{width:560}})}function h(){let e=r(f),[t]=(0,l.useState)(()=>Date.now()-3e3);return(0,u.jsx)(c,{command:`ledger import expenses-2026-12.csv --match-receipts`,output:`Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts`,state:`running`,text:e.importing,since:t,style:{width:560}})}function g(){let e=r(f);return(0,u.jsx)(c,{command:`ledger verify --period 2026-12`,output:`Comparing 214 entries with 212 receipts

  row  88   entry 12,400   receipt  1,240
  row 131   entry  8,900   receipt missing
  row 132   entry  8,900   receipt missing

3 entries differ`,state:`failed`,text:e.checked,durationMs:1800,exitCode:1,style:{width:560}})}function _(){let e=r(f);return(0,u.jsx)(c,{defaultOpen:!0,command:`rm -r tmp/receipts-2026-12`,state:`done`,text:e.cleaned,durationMs:300,exitCode:0,style:{width:560}})}var v=[`Reading expenses-2026-12.csv`,`  214 rows, 9 columns`,`Matching receipts`,`  rows   1 to  30   ok`,`  rows  31 to  60   ok`,`  rows  61 to  90   ok`,`  rows  91 to 120   ok`,`  rows 121 to 150   ok`,`  rows 151 to 180   ok`,`  rows 181 to 214   ok`,`Writing entries`,`  214 entries, total 3,482,160`,`Finished`];function y(){let e=r(f),[t,n]=(0,l.useState)(0),[i,a]=(0,l.useState)(Date.now),s=t===v.length;return(0,l.useEffect)(()=>{if(s)return;let e=window.setTimeout(()=>n(t+1),300);return()=>window.clearTimeout(e)},[t,s]),(0,u.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-5)`,justifyItems:`start`,width:560},children:[(0,u.jsx)(o,{tone:`quiet`,size:`compact`,onClick:()=>{n(0),a(Date.now())},children:e.again}),(0,u.jsx)(c,{command:`ledger import expenses-2026-12.csv --match-receipts`,output:v.slice(0,t).join(`
`),state:s?`done`:`running`,text:s?e.imported:e.importing,since:i,durationMs:s?3900:void 0,exitCode:s?0:void 0,style:{justifySelf:`stretch`}},i)]})}function b(){let e=r(f);return(0,u.jsxs)(s,{children:[(0,u.jsx)(i,{id:`done`,code:{ja:`import { Terminal } from "./ui/terminal";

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
      text="12月分の経費を会計システムに取り込みました"
      durationMs={5500}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}`,zh:`import { Terminal } from "./ui/terminal";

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
      text="已把 12 月的报销导入财务系统"
      durationMs={5500}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}`,en:`import { Terminal } from "./ui/terminal";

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
      text="Imported December expenses into the accounting system"
      durationMs={5500}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}`,key:`terminal.code.done`},needs:{parts:[],packages:[]},title:e.done,note:e.doneNote,of:m}),(0,u.jsx)(i,{id:`running`,code:{ja:`import { useState } from "react";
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
      text="12月分の経費を会計システムに取り込んでいます"
      since={since}
      style={{ width: 560 }}
    />
  );
}`,zh:`import { useState } from "react";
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
      text="正在把 12 月的报销导入财务系统"
      since={since}
      style={{ width: 560 }}
    />
  );
}`,en:`import { useState } from "react";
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
      text="Importing December expenses into the accounting system"
      since={since}
      style={{ width: 560 }}
    />
  );
}`,key:`terminal.code.running`},needs:{parts:[],packages:[]},title:e.running,of:h}),(0,u.jsx)(i,{id:`failed`,code:{ja:`import { Terminal } from "./ui/terminal";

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
      text="取り込んだ金額と領収書の合計が一致しませんでした"
      durationMs={1800}
      exitCode={1}
      style={{ width: 560 }}
    />
  );
}`,zh:`import { Terminal } from "./ui/terminal";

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
      text="报销金额与发票核对不一致"
      durationMs={1800}
      exitCode={1}
      style={{ width: 560 }}
    />
  );
}`,en:`import { Terminal } from "./ui/terminal";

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
      text="Receipt totals don’t match the imported amounts"
      durationMs={1800}
      exitCode={1}
      style={{ width: 560 }}
    />
  );
}`,key:`terminal.code.failed`},needs:{parts:[],packages:[]},title:e.failed,of:g}),(0,u.jsx)(i,{id:`quiet`,code:{ja:`import { Terminal } from "./ui/terminal";

export function Quiet() {
  return (
    <Terminal
      defaultOpen
      command="rm -r tmp/receipts-2026-12"
      state="done"
      text="不要な一時ファイルを削除しました"
      durationMs={300}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}`,zh:`import { Terminal } from "./ui/terminal";

export function Quiet() {
  return (
    <Terminal
      defaultOpen
      command="rm -r tmp/receipts-2026-12"
      state="done"
      text="清理了用完的临时文件"
      durationMs={300}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}`,en:`import { Terminal } from "./ui/terminal";

export function Quiet() {
  return (
    <Terminal
      defaultOpen
      command="rm -r tmp/receipts-2026-12"
      state="done"
      text="Cleared temporary files"
      durationMs={300}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}`,key:`terminal.code.quiet`},needs:{parts:[],packages:[]},title:e.quiet,of:_}),(0,u.jsx)(i,{id:`coming-in`,code:{ja:`import { useEffect, useState } from "react";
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
        もう一度再生
      </Button>
      <Terminal
        key={since}
        command="ledger import expenses-2026-12.csv --match-receipts"
        output={rows.slice(0, shown).join("\\n")}
        state={done ? "done" : "running"}
        text={
          done
            ? "12月分の経費を会計システムに取り込みました"
            : "12月分の経費を会計システムに取り込んでいます"
        }
        since={since}
        durationMs={done ? 3900 : undefined}
        exitCode={done ? 0 : undefined}
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}`,zh:`import { useEffect, useState } from "react";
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
            ? "已把 12 月的报销导入财务系统"
            : "正在把 12 月的报销导入财务系统"
        }
        since={since}
        durationMs={done ? 3900 : undefined}
        exitCode={done ? 0 : undefined}
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}`,en:`import { useEffect, useState } from "react";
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
        Play again
      </Button>
      <Terminal
        key={since}
        command="ledger import expenses-2026-12.csv --match-receipts"
        output={rows.slice(0, shown).join("\\n")}
        state={done ? "done" : "running"}
        text={
          done
            ? "Imported December expenses into the accounting system"
            : "Importing December expenses into the accounting system"
        }
        since={since}
        durationMs={done ? 3900 : undefined}
        exitCode={done ? 0 : undefined}
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}`,key:`terminal.code.coming-in`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:y})]})}export{b as default,d as meta,f as texts};