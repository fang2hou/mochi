"use client";

import type { LucideIcon } from "lucide-react";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { CodeLines, CommandLine, inOneLine } from "./code-block";
import { ContentTransition } from "./content-transition";
import { CopyButton } from "./copy-button";
import type { IconColor } from "./icon";
import { classes } from "./part";
import { useRemembered } from "./remembered";
import { SegmentedControl } from "./segmented-control";
import { TextMorph } from "./text-morph";
import "./code-versions.css";

// The same thing in one language, or for one package manager.
export interface CodeVersion {
  readonly value: string;
  // Its name in the row at the top.
  readonly label: string;
  readonly icon?: LucideIcon;
  // The colour of its maker, which the icon has while the version is chosen.
  readonly iconColor?: IconColor;
  readonly code: string;
  // The same code painted by a highlighter of yours, as in `CodeBlock`.
  readonly children?: ReactNode;
}

interface CodeChoice {
  /** The same code in its versions, each with its name and its text. */
  readonly versions: readonly CodeVersion[];
  /** What one chooses between, such as languages, for a screen reader. */
  readonly label: string;
  /** Your own words for the button that copies. */
  readonly copyLabel?: string;
  /** The version that is shown, where the app keeps it. Otherwise the first one is shown until another is chosen. */
  readonly value?: string;
  /** Called with the new value whenever it changes. */
  readonly onValueChange?: (value: string) => void;
  /** Remembers the choice in this browser under this name, for all blocks of code that have the same. */
  readonly storageKey?: string;
}

// A choice made in another block may be of a version this one does not have.
function useChoice({
  versions,
  value,
  onValueChange,
  storageKey,
}: Omit<CodeChoice, "label">) {
  const [kept, keep] = useRemembered(storageKey);
  const wanted = value ?? kept;
  const shown = versions.find((each) => each.value === wanted) ?? versions[0];
  const choose = (next: string) => {
    if (value === undefined) keep(next);
    onValueChange?.(next);
  };
  return { shown, choose };
}

interface HeadProps extends Pick<
  CodeChoice,
  "versions" | "label" | "copyLabel"
> {
  readonly shown: CodeVersion | undefined;
  readonly choose: (value: string) => void;
}

function Head({ versions, label, copyLabel, shown, choose }: HeadProps) {
  return (
    <div className="ui-code-block__head ui-code-versions__head">
      <SegmentedControl
        label={label}
        widths="own"
        className="ui-code-versions__names"
        options={versions.map((version) => ({
          value: version.value,
          label: version.label,
          icon: version.icon,
          iconColor: version.iconColor,
        }))}
        value={shown?.value}
        onValueChange={choose}
      />
      <CopyButton text={shown?.code.trim() ?? ""} label={copyLabel} />
    </div>
  );
}

const rowsOf = ({ code }: CodeVersion) => code.split("\n").length;

export interface CodeVersionsProps
  extends Omit<ComponentProps<"figure">, "children">, CodeChoice {
  /** The greatest height in lines. Longer code scrolls inside. */
  readonly maxRows?: number;
}

// A `CodeBlock` in several languages, as high as the longest of them, so nothing below it moves.
export function CodeVersions({
  versions,
  label,
  copyLabel,
  value,
  onValueChange,
  storageKey,
  maxRows = 20,
  className,
  style,
  ...rest
}: CodeVersionsProps) {
  const choice = useChoice({ versions, value, onValueChange, storageKey });
  const { shown } = choice;
  return (
    <figure
      aria-label={label}
      {...rest}
      className={classes("ui-code-block ui-lined", className)}
      style={
        {
          "--code-max-rows": maxRows,
          "--code-rows": Math.max(...versions.map(rowsOf)),
          ...style,
        } as CSSProperties
      }
    >
      <Head {...choice} {...{ versions, label, copyLabel }} />
      <ContentTransition
        value={shown?.value ?? ""}
        animateHeight={false}
        className="ui-code-versions__lines"
      >
        <CodeLines>{shown?.children ?? shown?.code}</CodeLines>
      </ContentTransition>
    </figure>
  );
}

export interface CommandVersionsProps
  extends Omit<ComponentProps<"div">, "children">, CodeChoice {}

// A `CodeCommand` for several package managers.
export function CommandVersions({
  versions,
  label,
  copyLabel,
  value,
  onValueChange,
  storageKey,
  className,
  ...rest
}: CommandVersionsProps) {
  const choice = useChoice({ versions, value, onValueChange, storageKey });
  return (
    <div
      role="group"
      aria-label={label}
      {...rest}
      className={classes(
        "ui-code-command ui-lined ui-holder ui-command-versions",
        className,
      )}
    >
      <Head {...choice} {...{ versions, label, copyLabel }} />
      <CommandLine>
        <TextMorph text={inOneLine(choice.shown?.code ?? "")} />
      </CommandLine>
    </div>
  );
}
