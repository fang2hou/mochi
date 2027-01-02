var e={texts:{basic:`基本用法`,basicNote:`點擊資料夾可收合內容；未傳入點擊處理函式時，檔案列僅供檢視。`,open:`可點擊開啟檔案`,openNote:`傳入點擊處理函式後，點選檔案即可開啟差異比對或預覽。`,opened:`已開啟`,nothing:`尚未開啟任何檔案。`,title:`自訂標題`,heading:`變更的檔案`,contract:`合約/2027/服務合約書.docx`,secrecy:`合約/2027/澄海科技保密協議_修訂版_v4.docx`,minutes:`會議記錄/12月例會.md`,draft:`會議記錄/12月例會草稿.md`,month:`本月報表.xlsx`},code:{basic:`import { FileChanges } from "./ui/file-changes";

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
}`,openable:`import { useState } from "react";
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
          { path: "合約/2027/服務合約書.docx", added: 24, removed: 9 },
          {
            path: "合約/2027/澄海科技保密協議_修訂版_v4.docx",
            change: "added",
            added: 86,
          },
          { path: "會議記錄/12月例會.md", added: 12, removed: 3 },
          { path: "會議記錄/12月例會草稿.md", change: "deleted", removed: 41 },
          { path: "本月報表.xlsx", added: 5 },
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
          "尚未開啟任何檔案。"
        ) : (
          <InlineMeta items={["已開啟", opened]} />
        )}
      </p>
    </div>
  );
}`,"with-title":`import { FileChanges } from "./ui/file-changes";

export function WithTitle() {
  return (
    <FileChanges
      style={{ width: 560 }}
      title="變更的檔案"
      files={[{ path: "會議記錄/12月例會.md", added: 12, removed: 3 }]}
    />
  );
}`}};export{e as default};