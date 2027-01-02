"use client";

import {
  ChevronDown,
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
  { added: FilePlus, edited: FilePen, deleted: FileX };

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
  readonly onOpenFile: ((file: ChangedFile) => void) | undefined;
}

function Branch({ nodes, depth, onOpenFile }: BranchProps) {
  const text = useUiText({
    ja: { added: "追加", edited: "編集", deleted: "削除" },
    zh: { added: "新增", edited: "修改", deleted: "删除" },
    "zh-Hant": { added: "新增", edited: "修改", deleted: "刪除" },
    ko: { added: "추가", edited: "수정", deleted: "삭제" },
    fr: { added: "Ajouté", edited: "Modifié", deleted: "Supprimé" },
    en: { added: "Added", edited: "Edited", deleted: "Deleted" },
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
              <Icon icon={icons[change]} size={14} />
            </span>
            <span className="ui-file-changes__name">
              <span className="ui-spoken">
                {text[change]} {name}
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
  /** The changed files with their path and the number of lines added and removed. */
  readonly files: readonly ChangedFile[];
  /** Your own heading, in place of the built-in one with the number of files. */
  readonly title?: string;
  /** Called with the file that was pressed, to show what changed in it. Without it the files are no buttons. */
  readonly onOpenFile?: (file: ChangedFile) => void;
}

// What the agent changed, folder by folder, with the lines it added and removed.
export function FileChanges({
  files,
  title,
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
      className={classes("ui-file-changes ui-lined", className)}
    >
      <div className="ui-file-changes__head">
        <span className="ui-file-changes__title ui-shortened">{heading}</span>
        <Lines {...linesOf(files)} />
      </div>
      <Branch nodes={fileTreeOf(files)} depth={0} onOpenFile={onOpenFile} />
    </section>
  );
}
