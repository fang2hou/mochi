"use client";

import { Field as BaseField } from "@base-ui/react/field";
import { Upload } from "lucide-react";
import { Children, type ComponentProps, type ReactNode, useState } from "react";
import { Attachment, AttachmentList } from "./attachment";
import { type FileLimits, namesOfKinds, sortFiles } from "./file-limits";
import { formatFileSize } from "./file-name";
import { Icon } from "./icon";
import { localeOf } from "./locale";
import { classes } from "./part";
import { pressClass } from "./press";
import { useFileDrop } from "./use-file-drop";
import { useUiLocale, useUiText } from "./ui-text";
import "./file-drop.css";

export interface FileDropProps
  extends
    FileLimits,
    Omit<
      ComponentProps<typeof BaseField.Control>,
      | "accept"
      | "children"
      | "className"
      | "defaultValue"
      | "multiple"
      | "onValueChange"
      | "render"
      | "style"
      | "type"
      | "value"
    > {
  // The files that keep to the limits, as soon as they are chosen or dropped. The others are listed with the reason.
  readonly onFiles: (files: readonly File[]) => void;
  // As in HTML: ".pdf, image/*".
  readonly accept?: string;
  // The largest size of one file.
  readonly maxBytes?: number;
  readonly multiple?: boolean;
  // One `Attachment` for each file that was taken.
  readonly children?: ReactNode;
  readonly label?: string;
  readonly className?: string;
  readonly style?: React.CSSProperties;
}

const texts = {
  ja: {
    choose: "ファイルを選択",
    chooseOne: "ファイルを選択",
    orDrop: "またはここにドロップ",
    letGo: "ドロップして追加",
    upTo: "最大{size}",
    image: "画像",
    audio: "音声",
    video: "動画",
    tooLarge: "{size}を超過",
    wrongKind: "非対応の形式",
    onlyOne: "1ファイルのみ",
  },
  zh: {
    choose: "选择文件",
    chooseOne: "选择文件",
    orDrop: "或拖放到此处",
    letGo: "松开即可添加",
    upTo: "最大{size}",
    image: "图片",
    audio: "音频",
    video: "视频",
    tooLarge: "超过{size}",
    wrongKind: "不支持此格式",
    onlyOne: "仅限1个文件",
  },
  "zh-Hant": {
    choose: "選擇檔案",
    chooseOne: "選擇檔案",
    orDrop: "或拖曳至此處",
    letGo: "放開即可新增",
    upTo: "最大{size}",
    image: "圖片",
    audio: "音訊",
    video: "影片",
    tooLarge: "超過{size}",
    wrongKind: "不支援此格式",
    onlyOne: "僅限1個檔案",
  },
  ko: {
    choose: "파일 선택",
    chooseOne: "파일 선택",
    orDrop: "또는 여기에 끌어다 놓기",
    letGo: "놓아서 추가",
    upTo: "최대 {size}",
    image: "이미지",
    audio: "오디오",
    video: "동영상",
    tooLarge: "{size} 초과",
    wrongKind: "지원하지 않는 형식",
    onlyOne: "파일 1개만 허용",
  },
  fr: {
    choose: "Choisir des fichiers",
    chooseOne: "Choisir un fichier",
    orDrop: "ou déposer ici",
    letGo: "Déposer pour ajouter",
    upTo: "Jusqu’à {size}",
    image: "Images",
    audio: "Audio",
    video: "Vidéo",
    tooLarge: "Dépasse {size}",
    wrongKind: "Format non accepté",
    onlyOne: "Un seul fichier autorisé",
  },
  en: {
    choose: "Choose files",
    chooseOne: "Choose a file",
    orDrop: "or drop here",
    letGo: "Drop to add",
    upTo: "Up to {size}",
    image: "Images",
    audio: "Audio",
    video: "Video",
    tooLarge: "Over {size}",
    wrongKind: "File type not accepted",
    onlyOne: "Only one file allowed",
  },
};

interface Refused {
  readonly key: number;
  readonly name: string;
  readonly reason: string;
}

let refusals = 0;

export function FileDrop({
  onFiles,
  accept,
  maxBytes,
  multiple = false,
  disabled = false,
  children,
  label,
  className,
  style,
  ...rest
}: FileDropProps) {
  const locale = useUiLocale();
  const text = useUiText(texts);
  const [refused, setRefused] = useState<readonly Refused[]>([]);
  const size = maxBytes === undefined ? "" : formatFileSize(maxBytes, locale);
  const kinds = namesOfKinds(accept, text);
  const take = (files: readonly File[]) => {
    const sorted = sortFiles(files, { accept, maxBytes, multiple });
    setRefused(
      sorted.refused.map(({ file, why }) => ({
        key: refusals++,
        name: file.name,
        reason: text[why].replace("{size}", size),
      })),
    );
    if (sorted.taken.length > 0) onFiles(sorted.taken);
  };
  const drop = useFileDrop(disabled ? undefined : take);
  return (
    <div className={classes("ui-file-drop", className)} style={style}>
      <label
        {...drop}
        data-disabled={disabled || undefined}
        className={`ui-file-drop__ground ui-lined ui-chrome ui-hover-fade ${pressClass}`}
      >
        <BaseField.Control
          {...rest}
          type="file"
          className="ui-file-drop__input"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(event) => {
            const { files } = event.currentTarget;
            const chosen = [...(files ?? [])];
            // Or the same file could not be chosen again.
            event.currentTarget.value = "";
            if (chosen.length > 0) take(chosen);
          }}
        />
        <Icon icon={Upload} size={20} />
        <span className="ui-file-drop__words">
          <span className="ui-file-drop__ask">
            <strong>
              {label ?? (multiple ? text.choose : text.chooseOne)}
            </strong>
            <span className="ui-file-drop__or" aria-hidden>
              {text.orDrop}
            </span>
          </span>
          <strong className="ui-file-drop__let-go" aria-hidden>
            {text.letGo}
          </strong>
        </span>{" "}
        {(kinds.length > 0 || size !== "") && (
          <span className="ui-file-drop__limits">
            {kinds.length > 0 && (
              <span>
                {new Intl.ListFormat(localeOf(locale), {
                  type: "unit",
                  style: "short",
                }).format(kinds)}
              </span>
            )}
            {kinds.length > 0 && size !== "" && " "}
            {size !== "" && <span>{text.upTo.replace("{size}", size)}</span>}
          </span>
        )}
      </label>
      <AttachmentList className="ui-attachment-list--rows ui-file-drop__files">
        {Children.toArray(children)}
        {refused.map(({ key, name, reason }) => (
          <Attachment
            key={`refused-${key}`}
            name={name}
            failed={reason}
            onRemove={() =>
              setRefused((now) => now.filter((each) => each.key !== key))
            }
          />
        ))}
      </AttachmentList>
      <span className="ui-spoken" role="status">
        {refused.map(({ name, reason }) => `${name}, ${reason}`).join(". ")}
      </span>
    </div>
  );
}
