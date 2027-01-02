var e={texts:{basic:`基本用法`,longName:`長檔名`,retry:`失敗與重試`,sizes:`尺寸`,sizesNote:`過長的檔名會從中間省略，保留尾端的版本號、日期與副檔名。`,picture:`圖片縮圖`,uploading:`上傳中`,preparing:`準備中`,failed:`上傳失敗`,scene:`多個檔案`,sceneNote:`檔案上傳途中仍可隨時移除。`,restore:`重新開始`,tooLarge:`超過 20 MB 上限`,contract:`服務合約書.pdf`,expenses:`北區差旅報帳明細_2026_H2_定稿_v3.xlsx`,slides:`董事會簡報.pptx`,recording:`12月22日週會錄音.m4a`,photo:`會議室白板紀錄.jpg`,archive:`近三年發票彙整.zip`},code:{basic:`import { Attachment } from "./ui/attachment";

export function Basic() {
  return (
    <Attachment
      name="服務合約書.pdf"
      bytes={842_000}
      onOpen={() => console.log("open")}
    />
  );
}`,"long-name":`import { Attachment } from "./ui/attachment";

export function LongName() {
  return (
    <Attachment
      name="北區差旅報帳明細_2026_H2_定稿_v3.xlsx"
      bytes={2_440_000}
    />
  );
}`,sizes:`import { Attachment } from "./ui/attachment";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Attachment size="regular" name="服務合約書.pdf" bytes={842_000} />
      <Attachment size="compact" name="服務合約書.pdf" bytes={842_000} />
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
        name="會議室白板紀錄.jpg"
        bytes={4_100_000}
        thumbnail={picture}
        onOpen={() => console.log("open")}
      />
      <Attachment
        size="compact"
        name="會議室白板紀錄.jpg"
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
        name="董事會簡報.pptx"
        progress={64}
        onRemove={() => console.log("remove")}
      />
      <Attachment
        size="compact"
        name="董事會簡報.pptx"
        progress={64}
        onRemove={() => console.log("remove")}
      />
    </div>
  );
}`,preparing:`import { Attachment } from "./ui/attachment";

export function Preparing() {
  return (
    <Attachment
      name="12月22日週會錄音.m4a"
      progress={null}
      onRemove={() => console.log("remove")}
    />
  );
}`,"too-large":`import { Attachment } from "./ui/attachment";

export function TooLarge() {
  return (
    <Attachment
      name="近三年發票彙整.zip"
      failed="超過 20 MB 上限"
      onRemove={() => console.log("remove")}
    />
  );
}`,retry:`import { useState } from "react";
import { Attachment } from "./ui/attachment";

export function Retry() {
  const [failed, setFailed] = useState(true);
  return (
    <Attachment
      name="服務合約書.pdf"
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
    { name: "北區差旅報帳明細_2026_H2_定稿_v3.xlsx", progress: 12 },
    { name: "董事會簡報.pptx", progress: 9 },
    { name: "12月22日週會錄音.m4a", progress: 6 },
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
        重新開始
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