import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Id as n,Ji as r,Pd as i,Ul as a,Xt as o,Yt as s,Zt as c,b as l,io as u,ju as d,lo as f,qi as p,y as m}from"./index-CvS4EB5i.js";import{n as h}from"./code-block-P8dNOYsQ.js";import{t as g}from"./use-follow-end-0N0582Ii.js";/* empty css                 */var _={name:`square-terminal`,size:24,node:[[`path`,{d:`m7 11 2-2-2-2`,key:`1lz0vl`}],[`path`,{d:`M11 13h4`,key:`1p7l4v`}],[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`,key:`1m3agn`}]],aliases:[`terminal-square`]};_.node;var v=i(_),y=e(n(),1),b=t();function x({command:e,output:t=``,state:n=`done`,exitCode:r,maxRows:i=10}){let a=u({ja:{output:`出力`,none:`出力はありません`,exit:`終了コード`},zh:{output:`输出`,none:`无输出`,exit:`退出码`},"zh-Hant":{output:`輸出`,none:`無輸出`,exit:`結束代碼`},ko:{output:`출력`,none:`출력이 없습니다`,exit:`종료 코드`},fr:{output:`Sortie`,none:`Aucune sortie`,exit:`Code de sortie`},en:{output:`Output`,none:`No output`,exit:`Exit code`}}),o=g(),s=t.replace(/\s+$/,``);return(0,b.jsxs)(`div`,{className:`ui-terminal-output ui-lined`,style:{"--terminal-max-rows":i},children:[(0,b.jsx)(h,{command:e,className:`ui-terminal-output__command`}),(0,b.jsx)(f,{horizontal:!0,viewportRef:o,className:`ui-terminal-output__scroll`,children:(0,b.jsx)(`pre`,{className:`ui-terminal-output__output`,"aria-label":a.output,translate:`no`,"data-running":n===`running`||void 0,children:s===``&&n!==`running`?(0,b.jsx)(`span`,{className:`ui-terminal-output__none ui-chrome`,children:a.none}):(0,b.jsx)(`samp`,{children:s})})}),r!==void 0&&r!==0&&(0,b.jsxs)(`p`,{className:`ui-terminal-output__exit ui-tabular`,children:[a.exit,` `,r]})]})}function S({command:e,output:t,state:n,exitCode:r,maxRows:i,text:a,since:l,durationMs:f,open:p,defaultOpen:m,onOpenChange:h,className:g,..._}){let y=u({ja:{running:`コマンドを実行しています`,done:`コマンドを実行しました`,failed:`コマンドの実行に失敗しました`},zh:{running:`正在执行命令`,done:`已执行命令`,failed:`命令执行失败`},"zh-Hant":{running:`正在執行指令`,done:`已執行指令`,failed:`指令執行失敗`},ko:{running:`명령어를 실행하고 있습니다`,done:`명령어를 실행했습니다`,failed:`명령어 실행에 실패했습니다`},fr:{running:`Exécution de la commande`,done:`Commande exécutée`,failed:`Échec de la commande`},en:{running:`Running command`,done:`Ran command`,failed:`Command failed`}}),S=a??y[n],[C,w]=c(n,{open:p,defaultOpen:m,onOpenChange:h}),T=o(n,S);return(0,b.jsxs)(`div`,{..._,className:d(`ui-terminal`,g),children:[(0,b.jsx)(s,{state:n,icon:v,text:S,since:l,durationMs:f,open:C,onOpenChange:w,detail:(0,b.jsx)(x,{command:e,output:t,state:n,exitCode:r,maxRows:i})}),T]})}var C={title:{ja:`ターミナル`,zh:`终端`,en:`Terminal`},group:`agents`},w=r({ja:{scene:`ストリーミング出力`,sceneNote:`新しい出力に合わせて自動スクロールし、上に戻すと追従を止めます。`,failed:`失敗`,done:`完了`,doneNote:`完了すると1行にまとまり、クリックすると出力を展開できます。`,running:`実行中`,again:`もう一度再生`,quiet:`出力なし`,importing:`12月分の経費を会計システムに取り込んでいます`,imported:`12月分の経費を会計システムに取り込みました`,checked:`取り込んだ金額と領収書の合計が一致しませんでした`,cleaned:`不要な一時ファイルを削除しました`},zh:{scene:`实时输出`,sceneNote:`输出时自动滚到底部，往回翻看时暂停滚动。`,failed:`失败`,done:`已完成`,doneNote:`命令执行完成后自动收起为一行，点击可查看终端输出。`,running:`进行中`,again:`重新播放`,quiet:`无输出`,importing:`正在把 12 月的报销导入财务系统`,imported:`已把 12 月的报销导入财务系统`,checked:`报销金额与发票核对不一致`,cleaned:`清理了用完的临时文件`},en:{scene:`Streaming output`,sceneNote:`Output auto-scrolls with new lines until you scroll up.`,failed:`Failed`,done:`Done`,doneNote:`Finished commands collapse to one line. Click the row to view the full output.`,running:`Running`,again:`Play again`,quiet:`No output`,importing:`Importing December expenses into the accounting system`,imported:`Imported December expenses into the accounting system`,checked:`Receipt totals don’t match the imported amounts`,cleaned:`Cleared temporary files`}},`terminal.texts`),T=`Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts
Writing entries
  214 entries, total 3,482,160
Finished`;function E(){let e=p(w);return(0,b.jsx)(S,{command:`ledger import expenses-2026-12.csv --match-receipts`,output:T,state:`done`,text:e.imported,durationMs:5500,exitCode:0,style:{width:560}})}function D(){let e=p(w),[t]=(0,y.useState)(()=>Date.now()-3e3);return(0,b.jsx)(S,{command:`ledger import expenses-2026-12.csv --match-receipts`,output:`Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts`,state:`running`,text:e.importing,since:t,style:{width:560}})}function O(){let e=p(w);return(0,b.jsx)(S,{command:`ledger verify --period 2026-12`,output:`Comparing 214 entries with 212 receipts

  row  88   entry 12,400   receipt  1,240
  row 131   entry  8,900   receipt missing
  row 132   entry  8,900   receipt missing

3 entries differ`,state:`failed`,text:e.checked,durationMs:1800,exitCode:1,style:{width:560}})}function k(){let e=p(w);return(0,b.jsx)(S,{defaultOpen:!0,command:`rm -r tmp/receipts-2026-12`,state:`done`,text:e.cleaned,durationMs:300,exitCode:0,style:{width:560}})}var A=[`Reading expenses-2026-12.csv`,`  214 rows, 9 columns`,`Matching receipts`,`  rows   1 to  30   ok`,`  rows  31 to  60   ok`,`  rows  61 to  90   ok`,`  rows  91 to 120   ok`,`  rows 121 to 150   ok`,`  rows 151 to 180   ok`,`  rows 181 to 214   ok`,`Writing entries`,`  214 entries, total 3,482,160`,`Finished`];function j(){let e=p(w),[t,n]=(0,y.useState)(0),[r,i]=(0,y.useState)(Date.now),o=t===A.length;return(0,y.useEffect)(()=>{if(o)return;let e=window.setTimeout(()=>n(t+1),300);return()=>window.clearTimeout(e)},[t,o]),(0,b.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-5)`,justifyItems:`start`,width:560},children:[(0,b.jsx)(a,{tone:`quiet`,size:`compact`,onClick:()=>{n(0),i(Date.now())},children:e.again}),(0,b.jsx)(S,{command:`ledger import expenses-2026-12.csv --match-receipts`,output:A.slice(0,t).join(`
`),state:o?`done`:`running`,text:o?e.imported:e.importing,since:r,durationMs:o?3900:void 0,exitCode:o?0:void 0,style:{justifySelf:`stretch`}},r)]})}function M(){let e=p(w);return(0,b.jsxs)(l,{children:[(0,b.jsx)(m,{id:`done`,code:{ja:`import { Terminal } from "./ui/terminal";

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
}`,key:`terminal.code.done`},needs:{parts:[],packages:[]},title:e.done,note:e.doneNote,of:E}),(0,b.jsx)(m,{id:`running`,code:{ja:`import { useState } from "react";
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
}`,key:`terminal.code.running`},needs:{parts:[],packages:[]},title:e.running,of:D}),(0,b.jsx)(m,{id:`failed`,code:{ja:`import { Terminal } from "./ui/terminal";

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
}`,key:`terminal.code.failed`},needs:{parts:[],packages:[]},title:e.failed,of:O}),(0,b.jsx)(m,{id:`quiet`,code:{ja:`import { Terminal } from "./ui/terminal";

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
}`,key:`terminal.code.quiet`},needs:{parts:[],packages:[]},title:e.quiet,of:k}),(0,b.jsx)(m,{id:`coming-in`,code:{ja:`import { useEffect, useState } from "react";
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
}`,key:`terminal.code.coming-in`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:j})]})}export{M as default,C as meta,w as texts};