"use client";

import type { LucideIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Button } from "./button";
import { DrawnCheck } from "./feedback";
import { Icon } from "./icon";
import { classes } from "./part";
import { useUiText } from "./ui-text";
import "./source-conflict.css";

export interface ConflictingSource {
  readonly value: string;
  // What it says there, as short as it can be compared.
  readonly label: string;
  readonly icon?: LucideIcon;
  readonly source: string;
  readonly place?: string;
  // The words themselves.
  readonly quote?: string;
  // Plays the moment or opens the page.
  readonly action?: ReactNode;
  // What the button says: "Use $20,000".
  readonly choose: string;
}

export interface SourceConflictProps extends Omit<
  ComponentProps<"section">,
  "title" | "children" | "onSelect"
> {
  /** What the sources differ about, as a question. */
  readonly title: string;
  /** The two sources, each with its `value`, its words and where they come from. */
  readonly sources: readonly ConflictingSource[];
  /** The `value` of the source that was taken. */
  readonly value?: string;
  /** Called with the source that was taken, or with `undefined` when the decision is taken back. */
  readonly onValueChange?: (value: string | undefined) => void;
  /** Says that it is settled: it stays as a record and can no longer be changed. */
  readonly locked?: boolean;
  /** Your own words for the source that was taken. */
  readonly chosenText?: string;
  /** Your own words for the button that takes the decision back. */
  readonly changeLabel?: string;
}

// Two sources that say different things about the same matter, side by side in their own words. The agent takes neither
// by itself; a press decides, and can be taken back.
export function SourceConflict({
  title,
  sources,
  value,
  onValueChange,
  locked = false,
  chosenText,
  changeLabel,
  className,
  ...rest
}: SourceConflictProps) {
  const text = useUiText(
    {
      ja: { chosen: "採用済み", change: "選び直す" },
      zh: { chosen: "已采用", change: "重新选择" },
      "zh-Hant": { chosen: "已採用", change: "重新選擇" },
      ko: { chosen: "선택됨", change: "변경" },
      fr: { chosen: "Source retenue", change: "Changer de source" },
      en: { chosen: "Selected", change: "Choose again" },
    },
    { chosen: chosenText, change: changeLabel },
  );
  return (
    <section
      aria-label={title}
      {...rest}
      className={classes("ui-source-conflict", className)}
      data-decided={value !== undefined || undefined}
    >
      <p className="ui-source-conflict__title">{title}</p>
      <div className="ui-source-conflict__sides">
        {sources.map((side) => {
          const isChosen = side.value === value;
          return (
            <div
              key={side.value}
              className={classes(
                "ui-source-conflict__side ui-encloses ui-lined",
                isChosen && "ui-gold-ground",
              )}
              data-state={
                value === undefined ? "open" : isChosen ? "chosen" : "left"
              }
            >
              <div className="ui-source-conflict__source">
                {side.icon !== undefined && <Icon icon={side.icon} />}
                <span className="ui-source-conflict__lines">
                  <span>{side.source}</span>{" "}
                  {side.place !== undefined && (
                    <span className="ui-source-conflict__place ui-tabular">
                      {side.place}
                    </span>
                  )}
                </span>
                {side.action}
              </div>
              <strong className="ui-source-conflict__value ui-tabular">
                {side.label}
              </strong>
              {side.quote !== undefined && (
                <blockquote className="ui-source-conflict__quote">
                  {side.quote}
                </blockquote>
              )}
              <div className="ui-source-conflict__foot">
                {isChosen ? (
                  <>
                    <span className="ui-source-conflict__chosen">
                      <DrawnCheck size={16} />
                      {text.chosen}
                    </span>
                    {!locked && (
                      <Button
                        tone="quiet"
                        size="small"
                        onClick={() => onValueChange?.(undefined)}
                      >
                        {text.change}
                      </Button>
                    )}
                  </>
                ) : (
                  value === undefined && (
                    <Button
                      className="ui-source-conflict__choose"
                      tone="secondary"
                      size="small"
                      disabled={locked}
                      onClick={() => onValueChange?.(side.value)}
                    >
                      {side.choose}
                    </Button>
                  )
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
