import { useEffect, useState } from "react";
import { Attachment } from "../../registry/ui/attachment";
import { Field, FieldLabel } from "../../registry/ui/field";
import { FileDrop } from "../../registry/ui/file-drop";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ファイルドロップ", zh: "文件拖放", en: "File drop" },
  group: "fields",
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    limits: "形式とサイズの上限",
    limitsNote:
      "acceptやmaxBytesに合わないファイルは理由とともに表示され、onFilesには渡されません。",
    single: "単一ファイル",
    disabled: "無効状態",
    claim: "領収書のアップロード",
    receipts: "領収書",
    photo: "社員証の写真",
    hotel: "ホテル領収書.pdf",
    train: "乗車券.jpg",
  },
  zh: {
    basic: "基础",
    limits: "格式与大小限制",
    limitsNote: "不符合accept或maxBytes的文件会列出原因，且不会传给onFiles。",
    single: "单个文件",
    disabled: "禁用状态",
    claim: "上传报销票据",
    receipts: "报销票据",
    photo: "工牌照片",
    hotel: "酒店发票.pdf",
    train: "火车票.jpg",
  },
  en: {
    basic: "Basic",
    limits: "Type and size limits",
    limitsNote:
      "Files that don’t match accept or maxBytes are listed with the reason and never reach onFiles.",
    single: "Single file",
    disabled: "Disabled",
    claim: "Upload receipts",
    receipts: "Receipts",
    photo: "Badge photo",
    hotel: "Hotel invoice.pdf",
    train: "Train ticket.jpg",
  },
});

function Basic() {
  const [files, setFiles] = useState<readonly File[]>([]);
  return (
    <FileDrop
      multiple
      onFiles={(added) => setFiles([...files, ...added])}
      style={{ width: 400 }}
    >
      {files.map((file, index) => (
        <Attachment
          key={`${file.name} ${index}`}
          name={file.name}
          bytes={file.size}
          onRemove={() => setFiles(files.filter((each) => each !== file))}
        />
      ))}
    </FileDrop>
  );
}

function Limits() {
  const [files, setFiles] = useState<readonly File[]>([]);
  return (
    <FileDrop
      multiple
      accept="image/*, .pdf"
      maxBytes={10_000_000}
      onFiles={(added) => setFiles([...files, ...added])}
      style={{ width: 400 }}
    >
      {files.map((file, index) => (
        <Attachment
          key={`${file.name} ${index}`}
          name={file.name}
          bytes={file.size}
          onRemove={() => setFiles(files.filter((each) => each !== file))}
        />
      ))}
    </FileDrop>
  );
}

function Single() {
  const t = useTexts(texts);
  const [photo, setPhoto] = useState<File>();
  return (
    <Field style={{ width: 400 }}>
      <FieldLabel>{t.photo}</FieldLabel>
      <FileDrop
        accept=".jpg, .png"
        maxBytes={5_000_000}
        onFiles={([file]) => setPhoto(file)}
      >
        {photo !== undefined && (
          <Attachment
            key={photo.name}
            name={photo.name}
            bytes={photo.size}
            onRemove={() => setPhoto(undefined)}
          />
        )}
      </FileDrop>
    </Field>
  );
}

function Disabled() {
  return (
    <FileDrop
      multiple
      disabled
      onFiles={() => undefined}
      style={{ width: 400 }}
    />
  );
}

interface Receipt {
  readonly id: number;
  readonly name: string;
  readonly bytes: number;
  readonly sent: number;
}

function Receipts() {
  const t = useTexts(texts);
  const [receipts, setReceipts] = useState<readonly Receipt[]>([
    { id: 1, name: t.hotel, bytes: 248_000, sent: 100 },
    { id: 2, name: t.train, bytes: 1_900_000, sent: 40 },
  ]);
  const isSending = receipts.some(({ sent }) => sent > 40 && sent < 100);
  useEffect(() => {
    if (!isSending) return undefined;
    const timer = window.setInterval(
      () =>
        setReceipts((now) =>
          now.map((each) =>
            each.sent > 40
              ? { ...each, sent: Math.min(each.sent + 12, 100) }
              : each,
          ),
        ),
      300,
    );
    return () => window.clearInterval(timer);
  }, [isSending]);
  return (
    <Field style={{ width: 400 }}>
      <FieldLabel>{t.receipts}</FieldLabel>
      <FileDrop
        multiple
        accept="image/*, .pdf"
        maxBytes={10_000_000}
        onFiles={(files) =>
          setReceipts([
            ...receipts,
            ...files.map((file) => ({
              id: Math.random(),
              name: file.name,
              bytes: file.size,
              sent: 41,
            })),
          ])
        }
      >
        {receipts.map(({ id, name, bytes, sent }) => (
          <Attachment
            key={id}
            name={name}
            bytes={bytes}
            progress={sent < 100 ? sent : undefined}
            onRemove={() =>
              setReceipts((now) => now.filter((each) => each.id !== id))
            }
          />
        ))}
      </FileDrop>
    </Field>
  );
}

export default function FileDropDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.limits} note={t.limitsNote} of={Limits} />
      <Example title={t.single} of={Single} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.claim} of={Receipts} />
    </Examples>
  );
}
