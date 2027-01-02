"use client";

import {
  Check,
  ChevronDown,
  File,
  FilePen,
  FilePlus,
  FileX,
  type LucideIcon,
} from "lucide-react";
import type { ComponentProps, CSSProperties } from "react";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./collapsible";
import { cutFileName } from "./file-name";
import {
  type ChangedFile,
  fileTreeOf,
  linesOf,
  type TreeNode,
} from "./file-tree";
import { Icon } from "./icon";
import { type ByLanguage, textIn } from "./locale";
import { classes } from "./part";
import { pressClass } from "./press";
import { useUiLocale, useUiText } from "./ui-text";
import "./file-changes.css";

export type { ChangedFile } from "./file-tree";

const icons: Readonly<Record<NonNullable<ChangedFile["change"]>, LucideIcon>> =
  { added: FilePlus, edited: FilePen, deleted: FileX, unchanged: File };

const headings: ByLanguage<(files: number) => string> = {
  ja: (files) => `${files}件のファイルを変更`,
  zh: (files) => `已修改 ${files} 个文件`,
  "zh-Hant": (files) => `已變更 ${files} 個檔案`,
  ko: (files) => `파일 ${files}개 변경`,
  fr: (files) =>
    files <= 1 ? `${files} fichier modifié` : `${files} fichiers modifiés`,
  en: (files) => (files === 1 ? "Changed 1 file" : `Changed ${files} files`),
};

interface LinesProps {
  readonly added?: number;
  readonly removed?: number;
}

function Lines({ added = 0, removed = 0 }: LinesProps) {
  const text = useUiText({
    ja: { added: "追加行数", removed: "削除行数" },
    zh: { added: "新增行数", removed: "删除行数" },
    "zh-Hant": { added: "新增行數", removed: "刪除行數" },
    ko: { added: "추가된 줄", removed: "삭제된 줄" },
    fr: { added: "Lignes ajoutées", removed: "Lignes supprimées" },
    en: { added: "Lines added", removed: "Lines removed" },
  });
  return (
    <span className="ui-file-changes__lines ui-tabular ui-chrome">
      {added > 0 && (
        <span data-lines="added">
          <span className="ui-spoken">{text.added} </span>
          <span aria-hidden>+</span>
          {added}
        </span>
      )}{" "}
      {removed > 0 && (
        <span data-lines="removed">
          <span className="ui-spoken">{text.removed} </span>
          <span aria-hidden>−</span>
          {removed}
        </span>
      )}
    </span>
  );
}

interface BranchProps {
  readonly nodes: readonly TreeNode[];
  readonly depth: number;
  readonly current: string | undefined;
  readonly onOpenFile: ((file: ChangedFile) => void) | undefined;
}

function Branch({ nodes, depth, current, onOpenFile }: BranchProps) {
  const text = useUiText({
    ja: {
      added: "追加",
      edited: "編集",
      deleted: "削除",
      unchanged: "",
      reviewed: "確認済み",
    },
    zh: {
      added: "新增",
      edited: "修改",
      deleted: "删除",
      unchanged: "",
      reviewed: "已查看",
    },
    "zh-Hant": {
      added: "新增",
      edited: "修改",
      deleted: "刪除",
      unchanged: "",
      reviewed: "已檢視",
    },
    ko: {
      added: "추가",
      edited: "수정",
      deleted: "삭제",
      unchanged: "",
      reviewed: "확인함",
    },
    fr: {
      added: "Ajouté",
      edited: "Modifié",
      deleted: "Supprimé",
      unchanged: "",
      reviewed: "Relu",
    },
    en: {
      added: "Added",
      edited: "Edited",
      deleted: "Deleted",
      unchanged: "",
      reviewed: "Reviewed",
    },
  });
  return (
    <ul
      className="ui-file-changes__branch"
      style={{ "--tree-depth": depth } as CSSProperties}
    >
      {nodes.map((node) => {
        if (node.kind === "folder")
          return (
            <li key={node.path}>
              <Collapsible defaultOpen>
                <CollapsibleTrigger
                  render={
                    <button
                      type="button"
                      className={`ui-file-changes__row ${pressClass}`}
                    />
                  }
                >
                  <span className="ui-file-changes__chevron">
                    <Icon icon={ChevronDown} size={14} />
                  </span>
                  <span className="ui-file-changes__folder">{node.name}</span>
                </CollapsibleTrigger>
                <CollapsiblePanel className="ui-file-changes__panel">
                  <Branch
                    nodes={node.children}
                    depth={depth + 1}
                    current={current}
                    onOpenFile={onOpenFile}
                  />
                </CollapsiblePanel>
              </Collapsible>
            </li>
          );
        const { file, name } = node;
        const change = file.change ?? "edited";
        const [start, end] = cutFileName(name);
        const row = (
          <>
            <span className="ui-file-changes__icon">
              <Icon icon={file.reviewed ? Check : icons[change]} size={14} />
            </span>
            <span className="ui-file-changes__name">
              <span className="ui-spoken">
                {text[change]} {name} {file.reviewed && text.reviewed}
              </span>
              <span className="ui-file-changes__start" aria-hidden>
                {start}
              </span>
              <span aria-hidden>{end}</span>
            </span>
            <Lines added={file.added} removed={file.removed} />
          </>
        );
        return (
          <li key={file.path}>
            {onOpenFile === undefined ? (
              <div className="ui-file-changes__row" data-change={change}>
                {row}
              </div>
            ) : (
              <button
                type="button"
                className={`ui-file-changes__row ${pressClass}`}
                data-change={change}
                data-reviewed={file.reviewed || undefined}
                aria-current={file.path === current || undefined}
                onClick={() => onOpenFile(file)}
              >
                {row}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export interface FileChangesProps extends Omit<
  ComponentProps<"section">,
  "children" | "title"
> {
  /** The modified files, including each file's path and added or removed line counts. */
  readonly files: readonly ChangedFile[];
  /** Overrides the default heading that shows the file count. */
  readonly title?: string;
  /** `card` has its own frame and a heading with the totals, `plain` lists the files alone, for a side panel. */
  readonly form?: "card" | "plain";
  /** The path of the file that is open, which is highlighted. */
  readonly current?: string | undefined;
  /** Called with the clicked file to view its diff. Omit it to render rows as static items instead of buttons. */
  readonly onOpenFile?: (file: ChangedFile) => void;
}

// What the agent changed, folder by folder, with the lines it added and removed.
export function FileChanges({
  files,
  title,
  form = "card",
  current,
  onOpenFile,
  className,
  ...rest
}: FileChangesProps) {
  const locale = useUiLocale();
  const heading = title ?? textIn(headings, locale)(files.length);
  return (
    <section
      aria-label={heading}
      {...rest}
      className={classes(
        "ui-file-changes",
        form === "card" && "ui-lined",
        className,
      )}
      data-form={form}
    >
      {form === "card" && (
        <div className="ui-file-changes__head">
          <span className="ui-file-changes__title ui-shortened">{heading}</span>
          <Lines {...linesOf(files)} />
        </div>
      )}
      <Branch
        nodes={fileTreeOf(files)}
        depth={0}
        current={current}
        onOpenFile={onOpenFile}
      />
    </section>
  );
}
