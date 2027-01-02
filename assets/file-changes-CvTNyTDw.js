var e={texts:{basic:`기본`,basicNote:`폴더를 클릭하면 접힙니다. 클릭 핸들러를 넘기지 않으면 파일 행은 읽기 전용으로만 표시됩니다.`,open:`파일 클릭 동작`,openNote:`클릭 핸들러를 전달해 파일을 선택했을 때 변경 비교 화면이나 미리보기를 엽니다.`,opened:`열림`,nothing:`아직 연 파일이 없습니다.`,title:`제목 지정`,heading:`변경된 파일`,contract:`계약서/2027/용역 계약서.docx`,secrecy:`계약서/2027/비밀유지계약서 타래모루 수정본 v4.docx`,minutes:`회의록/12월 주간 회의.md`,draft:`회의록/12월 주간 회의 초안.md`,month:`이번 달 매출.xlsx`},code:{basic:`import { FileChanges } from "./ui/file-changes";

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
          { path: "계약서/2027/용역 계약서.docx", added: 24, removed: 9 },
          {
            path: "계약서/2027/비밀유지계약서 타래모루 수정본 v4.docx",
            change: "added",
            added: 86,
          },
          { path: "회의록/12월 주간 회의.md", added: 12, removed: 3 },
          {
            path: "회의록/12월 주간 회의 초안.md",
            change: "deleted",
            removed: 41,
          },
          { path: "이번 달 매출.xlsx", added: 5 },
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
          "아직 연 파일이 없습니다."
        ) : (
          <InlineMeta items={["열림", opened]} />
        )}
      </p>
    </div>
  );
}`,"with-title":`import { FileChanges } from "./ui/file-changes";

export function WithTitle() {
  return (
    <FileChanges
      style={{ width: 560 }}
      title="변경된 파일"
      files={[{ path: "회의록/12월 주간 회의.md", added: 12, removed: 3 }]}
    />
  );
}`}};export{e as default};