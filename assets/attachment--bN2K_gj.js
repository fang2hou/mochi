var e={texts:{basic:`기본`,longName:`긴 파일 이름`,retry:`업로드 실패 후 재시도`,sizes:`크기`,sizesNote:`파일 이름이 길면 가운데를 줄여 버전, 날짜, 확장자가 가려지지 않게 유지합니다.`,picture:`이미지`,uploading:`업로드 중`,preparing:`준비 중`,failed:`실패`,scene:`여러 파일 첨부`,sceneNote:`업로드 중인 파일도 바로 제거할 수 있습니다.`,restore:`처음부터 다시`,tooLarge:`20MB 초과`,contract:`용역 계약서.pdf`,expenses:`수도권_출장비_정산내역_2026_하반기_최종_v3.xlsx`,slides:`이사회 보고 자료.pptx`,recording:`12월 22일 주간 회의.m4a`,photo:`회의실 화이트보드.jpg`,archive:`최근 3개년 세금계산서.zip`},code:{basic:`import { Attachment } from "./ui/attachment";

export function Basic() {
  return (
    <Attachment
      name="용역 계약서.pdf"
      bytes={842_000}
      onOpen={() => console.log("open")}
    />
  );
}`,"long-name":`import { Attachment } from "./ui/attachment";

export function LongName() {
  return (
    <Attachment
      name="수도권_출장비_정산내역_2026_하반기_최종_v3.xlsx"
      bytes={2_440_000}
    />
  );
}`,sizes:`import { Attachment } from "./ui/attachment";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Attachment size="regular" name="용역 계약서.pdf" bytes={842_000} />
      <Attachment size="compact" name="용역 계약서.pdf" bytes={842_000} />
    </div>
  );
}`,picture:`import { Attachment } from "./ui/attachment";

const picture = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#8fa3b0" d="M0 0h64v64H0z"/><path fill="#f7f5ef" d="M6 10h52v36H6z"/><path fill="#f2c94c" d="M12 16h11v11H12z"/><path fill="#e88a7d" d="M27 20h11v11H27z"/><path fill="#7fb69a" d="M42 15h11v11H42z"/><path stroke="#5b6b75" stroke-width="2" d="M12 36h30M12 41h20"/><path fill="#6b5a4a" d="M0 52h64v12H0z"/></svg>',
)}\`;

export function Picture() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Attachment
        size="regular"
        name="회의실 화이트보드.jpg"
        bytes={4_100_000}
        thumbnail={picture}
        onOpen={() => console.log("open")}
      />
      <Attachment
        size="compact"
        name="회의실 화이트보드.jpg"
        bytes={4_100_000}
        thumbnail={picture}
        onRemove={() => console.log("remove")}
      />
    </div>
  );
}`,uploading:`import { Attachment } from "./ui/attachment";

export function Uploading() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Attachment
        size="regular"
        name="이사회 보고 자료.pptx"
        progress={64}
        onRemove={() => console.log("remove")}
      />
      <Attachment
        size="compact"
        name="이사회 보고 자료.pptx"
        progress={64}
        onRemove={() => console.log("remove")}
      />
    </div>
  );
}`,preparing:`import { Attachment } from "./ui/attachment";

export function Preparing() {
  return (
    <Attachment
      name="12월 22일 주간 회의.m4a"
      progress={null}
      onRemove={() => console.log("remove")}
    />
  );
}`,"too-large":`import { Attachment } from "./ui/attachment";

export function TooLarge() {
  return (
    <Attachment
      name="최근 3개년 세금계산서.zip"
      failed="20MB 초과"
      onRemove={() => console.log("remove")}
    />
  );
}`,retry:`import { useState } from "react";
import { Attachment } from "./ui/attachment";

export function Retry() {
  const [failed, setFailed] = useState(true);
  return (
    <Attachment
      name="용역 계약서.pdf"
      failed={failed}
      progress={failed ? undefined : null}
      onRetry={() => setFailed(false)}
      onRemove={() => setFailed(true)}
    />
  );
}`,"several-files":`import { useEffect, useState } from "react";
import { Attachment, AttachmentList } from "./ui/attachment";
import { Button } from "./ui/button";

export function SeveralFiles() {
  const chosen = [
    { name: "수도권_출장비_정산내역_2026_하반기_최종_v3.xlsx", progress: 12 },
    { name: "이사회 보고 자료.pptx", progress: 9 },
    { name: "12월 22일 주간 회의.m4a", progress: 6 },
  ];
  const [files, setFiles] = useState(chosen);
  useEffect(() => {
    const timer = window.setInterval(
      () =>
        setFiles((all) =>
          all.map((file) => ({
            ...file,
            progress: Math.min(100, file.progress + 7),
          })),
        ),
      400,
    );
    return () => window.clearInterval(timer);
  }, []);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-6)",
        width: 520,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => setFiles(chosen)}
        style={{ justifySelf: "center" }}
      >
        처음부터 다시
      </Button>
      <AttachmentList>
        {files.map(({ name, progress }) => (
          <Attachment
            key={name}
            name={name}
            bytes={3_240_000}
            progress={progress < 100 ? progress : undefined}
            onRemove={() =>
              setFiles((all) => all.filter((file) => file.name !== name))
            }
          />
        ))}
      </AttachmentList>
    </div>
  );
}`}};export{e as default};