import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Id as n,Ji as r,Jn as i,b as a,qi as o,y as s}from"./index-CdqvBSHy.js";import{t as c}from"./file-changes-CXSYlvX6.js";var l=e(n(),1),u=t(),d={title:{ja:`ファイル変更`,zh:`文件变更`,en:`File changes`},group:`agents`},f=r({ja:{basic:`基本`,basicNote:`フォルダ名をクリックして折りたためます。ファイルを開く処理を渡さない場合は一覧表示のみになります。`,open:`クリックしてファイルを開く`,openNote:`ファイルをクリックしたときの動作はアプリ側で指定します。`,opened:`開いたファイル`,nothing:`まだ何も開いていません。`,title:`見出しの変更`,heading:`今回変更したファイル`,contract:`契約/2027年度/業務委託契約書.docx`,secrecy:`契約/2027年度/秘密保持契約書_みなと工業_改訂版_第4版.docx`,minutes:`議事録/12月定例.md`,draft:`議事録/12月定例_下書き.md`,month:`今月の予定.xlsx`},zh:{basic:`基本用法`,basicNote:`点击文件夹可收起；没有设置打开操作时，文件名不可点击。`,open:`打开文件`,openNote:`点击文件名后的展示方式由应用自行处理。`,opened:`打开的文件`,nothing:`还没有打开文件。`,title:`自定义标题`,heading:`本次文件变更`,contract:`合同/2027年度/技术服务合同.docx`,secrecy:`合同/2027年度/保密协议_海港工业股份有限公司_修订稿_第4版.docx`,minutes:`会议纪要/12月例会.md`,draft:`会议纪要/12月例会_草稿.md`,month:`本月安排.xlsx`},en:{basic:`Basic`,basicNote:`Click a folder to collapse it. Without a click handler, file rows are display-only.`,open:`Clickable files`,openNote:`Pass a click handler to open a diff or preview when a user selects a file.`,opened:`Opened`,nothing:`No file opened yet.`,title:`Custom title`,heading:`Changed files`,contract:`Contracts/2027/Service agreement.docx`,secrecy:`Contracts/2027/Confidentiality agreement Harbor Works revised v4.docx`,minutes:`Minutes/December meeting.md`,draft:`Minutes/December meeting draft.md`,month:`This month.xlsx`}},`file-changes.texts`);function p(){return(0,u.jsx)(c,{style:{width:560},files:[{path:`site/pages/contact/form.tsx`,added:38,removed:12},{path:`site/pages/contact/thanks.tsx`,change:`added`,added:27},{path:`site/styles/form.css`,added:9,removed:4}]})}function m(){let e=o(f),[t,n]=(0,l.useState)();return(0,u.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,gap:`var(--space-5)`,width:560},children:[(0,u.jsx)(c,{files:[{path:e.contract,added:24,removed:9},{path:e.secrecy,change:`added`,added:86},{path:e.minutes,added:12,removed:3},{path:e.draft,change:`deleted`,removed:41},{path:e.month,added:5}],onOpenFile:e=>n(e.path)}),(0,u.jsx)(`p`,{style:{margin:0,color:`var(--color-text-2)`,fontSize:`var(--text-note)`},"aria-live":`polite`,children:t===void 0?e.nothing:(0,u.jsx)(i,{items:[e.opened,t]})})]})}function h(){let e=o(f);return(0,u.jsx)(c,{style:{width:560},title:e.heading,files:[{path:e.minutes,added:12,removed:3}]})}function g(){let e=o(f);return(0,u.jsxs)(a,{children:[(0,u.jsx)(s,{id:`basic`,code:{ja:`import { FileChanges } from "./ui/file-changes";

export function Basic() {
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
}`,zh:`import { FileChanges } from "./ui/file-changes";

export function Basic() {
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
}`,en:`import { FileChanges } from "./ui/file-changes";

export function Basic() {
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
}`,key:`file-changes.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:p}),(0,u.jsx)(s,{id:`openable`,code:{ja:`import { useState } from "react";
import { InlineMeta } from "./ui/metadata";
import { FileChanges } from "./ui/file-changes";

export function Openable() {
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
          { path: "契約/2027年度/業務委託契約書.docx", added: 24, removed: 9 },
          {
            path: "契約/2027年度/秘密保持契約書_みなと工業_改訂版_第4版.docx",
            change: "added",
            added: 86,
          },
          { path: "議事録/12月定例.md", added: 12, removed: 3 },
          { path: "議事録/12月定例_下書き.md", change: "deleted", removed: 41 },
          { path: "今月の予定.xlsx", added: 5 },
        ]}
        onOpenFile={(file) => setOpened(file.path)}
      />
      <p
        style={{
          margin: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
        }}
        aria-live="polite"
      >
        {opened === undefined ? (
          "まだ何も開いていません。"
        ) : (
          <InlineMeta items={["開いたファイル", opened]} />
        )}
      </p>
    </div>
  );
}`,zh:`import { useState } from "react";
import { InlineMeta } from "./ui/metadata";
import { FileChanges } from "./ui/file-changes";

export function Openable() {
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
          { path: "合同/2027年度/技术服务合同.docx", added: 24, removed: 9 },
          {
            path: "合同/2027年度/保密协议_海港工业股份有限公司_修订稿_第4版.docx",
            change: "added",
            added: 86,
          },
          { path: "会议纪要/12月例会.md", added: 12, removed: 3 },
          { path: "会议纪要/12月例会_草稿.md", change: "deleted", removed: 41 },
          { path: "本月安排.xlsx", added: 5 },
        ]}
        onOpenFile={(file) => setOpened(file.path)}
      />
      <p
        style={{
          margin: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
        }}
        aria-live="polite"
      >
        {opened === undefined ? (
          "还没有打开文件。"
        ) : (
          <InlineMeta items={["打开的文件", opened]} />
        )}
      </p>
    </div>
  );
}`,en:`import { useState } from "react";
import { InlineMeta } from "./ui/metadata";
import { FileChanges } from "./ui/file-changes";

export function Openable() {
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
          {
            path: "Contracts/2027/Service agreement.docx",
            added: 24,
            removed: 9,
          },
          {
            path: "Contracts/2027/Confidentiality agreement Harbor Works revised v4.docx",
            change: "added",
            added: 86,
          },
          { path: "Minutes/December meeting.md", added: 12, removed: 3 },
          {
            path: "Minutes/December meeting draft.md",
            change: "deleted",
            removed: 41,
          },
          { path: "This month.xlsx", added: 5 },
        ]}
        onOpenFile={(file) => setOpened(file.path)}
      />
      <p
        style={{
          margin: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
        }}
        aria-live="polite"
      >
        {opened === undefined ? (
          "No file opened yet."
        ) : (
          <InlineMeta items={["Opened", opened]} />
        )}
      </p>
    </div>
  );
}`,key:`file-changes.code.openable`},needs:{parts:[`metadata`],packages:[]},title:e.open,note:e.openNote,of:m}),(0,u.jsx)(s,{id:`with-title`,code:{ja:`import { FileChanges } from "./ui/file-changes";

export function WithTitle() {
  return (
    <FileChanges
      style={{ width: 560 }}
      title="今回変更したファイル"
      files={[{ path: "議事録/12月定例.md", added: 12, removed: 3 }]}
    />
  );
}`,zh:`import { FileChanges } from "./ui/file-changes";

export function WithTitle() {
  return (
    <FileChanges
      style={{ width: 560 }}
      title="本次文件变更"
      files={[{ path: "会议纪要/12月例会.md", added: 12, removed: 3 }]}
    />
  );
}`,en:`import { FileChanges } from "./ui/file-changes";

export function WithTitle() {
  return (
    <FileChanges
      style={{ width: 560 }}
      title="Changed files"
      files={[{ path: "Minutes/December meeting.md", added: 12, removed: 3 }]}
    />
  );
}`,key:`file-changes.code.with-title`},needs:{parts:[],packages:[]},title:e.title,of:h})]})}export{g as default,d as meta,f as texts};