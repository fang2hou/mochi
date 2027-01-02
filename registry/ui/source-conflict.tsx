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
  /** The point of disagreement between sources, phrased as a question. */
  readonly title: string;
  /** The two conflicting sources, each with its `value`, excerpt, and attribution. */
  readonly sources: readonly ConflictingSource[];
  /** The `value` of the chosen source. */
  readonly value?: string;
  /** Called with the chosen source value, or `undefined` when the selection is undone. */
  readonly onValueChange?: (value: string | undefined) => void;
  /** Locks the resolution as a permanent read-only record. */
  readonly locked?: boolean;
  /** Overrides the default text for the chosen source badge. */
  readonly chosenText?: string;
  /** Overrides the default label of the button that undoes the decision. */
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
