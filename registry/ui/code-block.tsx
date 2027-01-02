"use client";

import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { CopyButton } from "./copy-button";
import { classes } from "./part";
import { ScrollArea } from "./scroll-area";
import { useUiText } from "./ui-text";
import "./code-block.css";

interface CodeLabels {
  /** What the code is, for a screen reader, where no file name says it. */
  readonly label?: string;
  /** Your own words for the button that copies. */
  readonly copyLabel?: string;
}

export interface CodeBlockProps
  extends Omit<ComponentProps<"figure">, "children">, CodeLabels {
  /** The code that is shown and copied. */
  readonly code: string;
  /** The name of the file, over the code. */
  readonly fileName?: string;
  /**
   * The same code coloured by a highlighter of yours. `data-kind` on its spans (`keyword`, `string`, `comment`,
   * `constant`, `name`) gives them our colours.
   */
  readonly children?: ReactNode;
  /** The greatest height in lines. Longer code scrolls inside. */
  readonly maxRows?: number;
}

export function CodeBlock({
  code,
  fileName,
  children,
  maxRows = 20,
  label,
  copyLabel,
  className,
  style,
  ...rest
}: CodeBlockProps) {
  const text = useUiText(
    {
      ja: { label: "コード" },
      zh: { label: "代码" },
      "zh-Hant": { label: "程式碼" },
      ko: { label: "코드" },
      fr: { label: "Code" },
      en: { label: "Code" },
    },
    { label },
  );
  const name = fileName ?? text.label;
  return (
    <figure
      aria-label={name}
      {...rest}
      className={classes("ui-code-block ui-lined", className)}
      style={{ "--code-max-rows": maxRows, ...style } as CSSProperties}
    >
      <figcaption className="ui-code-block__head">
        <span
          className={classes(
            "ui-code-block__name",
            fileName === undefined && "ui-chrome",
          )}
        >
          {name}
        </span>
        <CopyButton text={code} label={copyLabel} />
      </figcaption>
      <CodeLines>{children ?? code}</CodeLines>
    </figure>
  );
}

export interface CodeCommandProps
  extends Omit<ComponentProps<"div">, "children">, CodeLabels {
  /** The command that is shown and copied. Line breaks in it are shown as spaces. */
  readonly command: string;
}

// A command in one line, however long: it scrolls sideways and is never broken.
export function CodeCommand({
  command,
  label,
  copyLabel,
  className,
  ...rest
}: CodeCommandProps) {
  const text = useUiText(
    {
      ja: { label: "コマンド" },
      zh: { label: "命令" },
      "zh-Hant": { label: "指令" },
      ko: { label: "명령어" },
      fr: { label: "Commande" },
      en: { label: "Command" },
    },
    { label },
  );
  return (
    <div
      role="group"
      aria-label={text.label}
      {...rest}
      className={classes("ui-code-command ui-lined ui-holder", className)}
    >
      <CommandLine>{inOneLine(command)}</CommandLine>
      <CopyButton text={command.trim()} label={copyLabel} />
    </div>
  );
}

export const inOneLine = (command: string) =>
  command.trim().replaceAll(/\s*\\?\n\s*/g, " ");

interface Lines {
  /** The code or command that is shown, as text or as coloured spans. */
  readonly children: ReactNode;
}

export const CodeLines = ({ children }: Lines) => (
  <ScrollArea horizontal className="ui-code-block__scroll">
    <pre className="ui-code-block__code" translate="no">
      <code>{children}</code>
    </pre>
  </ScrollArea>
);

export const CommandLine = ({ children }: Lines) => (
  <ScrollArea horizontal className="ui-code-command__scroll">
    <code className="ui-code-command__text" translate="no">
      {children}
    </code>
  </ScrollArea>
);
