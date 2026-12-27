import { useEffect, useState } from "react";
import { Attachment, AttachmentList } from "../../registry/ui/attachment";
import { Button } from "../../registry/ui/button";
import {
  Example,
  Examples,
  Variants,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "添付ファイル", zh: "附件", en: "Attachment" },
  group: "agents",
  order: 5,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    longName: "長いファイル名",
    retry: "再試行",
    sizes: "サイズ",
    sizesNote:
      "長いファイル名は中間が省略され、末尾の版数や日付と拡張子は残ります。",
    picture: "画像",
    uploading: "アップロード中",
    preparing: "準備中",
    failed: "失敗",
    scene: "複数の添付ファイル",
    sceneNote: "アップロード中でも削除できます。",
    restore: "元に戻す",
    tooLarge: "20MBを超えています",
    contract: "業務委託契約書.pdf",
    expenses: "2026年度下期_営業部_経費精算一覧_確定版_第3版.xlsx",
    slides: "取締役会説明資料.pptx",
    recording: "12月22日_定例会議の録音.m4a",
    photo: "会議室のホワイトボード.jpg",
    archive: "過去3年分の請求書.zip",
  },
  zh: {
    basic: "基本用法",
    longName: "超长文件名",
    retry: "失败重试",
    sizes: "尺寸",
    sizesNote: "名称过长时省略中间，末尾的版本、日期和扩展名始终保留。",
    picture: "图片",
    uploading: "正在上传",
    preparing: "准备中",
    failed: "失败",
    scene: "多个附件",
    sceneNote: "用 AttachmentList 排列多个附件，上传中途也能随时移除。",
    restore: "重试",
    tooLarge: "超过 20 MB",
    contract: "技术服务合同.pdf",
    expenses: "2026年下半年_华东销售部_差旅费报销明细汇总_定稿_第3版.xlsx",
    slides: "董事会汇报材料.pptx",
    recording: "12 月 22 日例会录音.m4a",
    photo: "会议室白板照片.jpg",
    archive: "近三年的发票.zip",
  },
  en: {
    basic: "Basic",
    longName: "Long filename",
    retry: "Failed with retry",
    sizes: "Sizes",
    sizesNote:
      "Long filenames truncate in the middle so versions, dates, and extensions stay readable.",
    picture: "Image",
    uploading: "Uploading",
    preparing: "Preparing",
    failed: "Failed",
    scene: "Multiple files",
    sceneNote: "Users can remove a file even while it’s still uploading.",
    restore: "Start over",
    tooLarge: "Larger than 20 MB",
    contract: "Service agreement.pdf",
    expenses: "North_Region_Travel_Expenses_2026_H2_Final_v3.xlsx",
    slides: "Board presentation.pptx",
    recording: "Weekly meeting Dec 22.m4a",
    photo: "Meeting room whiteboard.jpg",
    archive: "Invoices of the last three years.zip",
  },
});

// A whiteboard with three notes, in place of a photograph.
const picture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#8fa3b0" d="M0 0h64v64H0z"/><path fill="#f7f5ef" d="M6 10h52v36H6z"/><path fill="#f2c94c" d="M12 16h11v11H12z"/><path fill="#e88a7d" d="M27 20h11v11H27z"/><path fill="#7fb69a" d="M42 15h11v11H42z"/><path stroke="#5b6b75" stroke-width="2" d="M12 36h30M12 41h20"/><path fill="#6b5a4a" d="M0 52h64v12H0z"/></svg>',
)}`;

function Basic() {
  const t = useTexts(texts);
  return (
    <Attachment
      name={t.contract}
      bytes={842_000}
      onOpen={() => console.log("open")}
    />
  );
}

function LongName() {
  const t = useTexts(texts);
  return <Attachment name={t.expenses} bytes={2_440_000} />;
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size" wide>
      <Attachment size="regular" name={t.contract} bytes={842_000} />
      <Attachment size="compact" name={t.contract} bytes={842_000} />
    </Variants>
  );
}

function Picture() {
  const t = useTexts(texts);
  return (
    <Variants by="size" wide>
      <Attachment
        size="regular"
        name={t.photo}
        bytes={4_100_000}
        thumbnail={picture}
        onOpen={() => console.log("open")}
      />
      <Attachment
        size="compact"
        name={t.photo}
        bytes={4_100_000}
        thumbnail={picture}
        onRemove={() => console.log("remove")}
      />
    </Variants>
  );
}

function Uploading() {
  const t = useTexts(texts);
  return (
    <Variants by="size" wide>
      <Attachment
        size="regular"
        name={t.slides}
        progress={64}
        onRemove={() => console.log("remove")}
      />
      <Attachment
        size="compact"
        name={t.slides}
        progress={64}
        onRemove={() => console.log("remove")}
      />
    </Variants>
  );
}

function Preparing() {
  const t = useTexts(texts);
  return (
    <Attachment
      name={t.recording}
      progress={null}
      onRemove={() => console.log("remove")}
    />
  );
}

function TooLarge() {
  const t = useTexts(texts);
  return (
    <Attachment
      name={t.archive}
      failed={t.tooLarge}
      onRemove={() => console.log("remove")}
    />
  );
}

function Retry() {
  const t = useTexts(texts);
  const [failed, setFailed] = useState(true);
  return (
    <Attachment
      name={t.contract}
      failed={failed}
      progress={failed ? undefined : null}
      onRetry={() => setFailed(false)}
      onRemove={() => setFailed(true)}
    />
  );
}

function SeveralFiles() {
  const t = useTexts(texts);
  const chosen = [
    { name: t.expenses, progress: 12 },
    { name: t.slides, progress: 9 },
    { name: t.recording, progress: 6 },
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
        {t.restore}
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
}

export default function AttachmentDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.longName} note={t.sizesNote} of={LongName} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.picture} of={Picture} />
      <Example title={t.uploading} of={Uploading} />
      <Example title={t.preparing} of={Preparing} />
      <Example title={t.failed} of={TooLarge} />
      <Example title={t.retry} of={Retry} />
      <Example title={t.scene} note={t.sceneNote} of={SeveralFiles} />
    </Examples>
  );
}
