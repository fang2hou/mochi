"use client";

import { type ComponentProps, Fragment, type ReactNode } from "react";
import { classes } from "./part";
import { wholeNumbers } from "./whole-numbers";
import "./metadata.css";

// The space written between two facts keeps them two words for a screen reader and in copied text.

export interface InlineMetaProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  /** The facts side by side. The first leads in bold unless they are `uniform`. */
  readonly items: readonly ReactNode[];
  /** Gives all facts the same weight, for facts of equal rank. */
  readonly uniform?: boolean;
}

// Facts that stand side by side: the first leads in bold, the others follow lighter.
export function InlineMeta({
  items,
  uniform,
  className,
  ...rest
}: InlineMetaProps) {
  return (
    <span
      className={classes(
        "ui-inline-meta",
        uniform && "ui-inline-meta--uniform",
        className,
      )}
      {...rest}
    >
      {items.map((item, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <span className="ui-inline-meta__item">{item}</span>
        </Fragment>
      ))}
    </span>
  );
}

export interface InlineCountsProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  /** The figures, each as a pair of label and value. */
  readonly items: readonly (readonly [label: ReactNode, value: ReactNode])[];
}

// Figures of equal rank, each a light label with its value in bold.
export function InlineCounts({ items, className, ...rest }: InlineCountsProps) {
  return (
    <span
      className={classes("ui-inline-counts ui-tabular", className)}
      {...rest}
    >
      {items.map(([label, value], index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <span className="ui-inline-counts__item">
            {label} <strong>{value}</strong>
          </span>
        </Fragment>
      ))}
    </span>
  );
}

export interface DescriptionListProps extends Omit<
  ComponentProps<"dl">,
  "children"
> {
  /** The facts, each as a name, its value and, if you like, a note below. */
  readonly items: readonly (readonly [
    name: string,
    value: ReactNode,
    note?: ReactNode,
  ])[];
  /** `columns` puts the names in a column of their own, `stacked` puts each value below its name. */
  readonly layout?: "columns" | "stacked";
}

// Facts under each other, the names in a column of their own.
export function DescriptionList({
  items,
  layout = "columns",
  className,
  ...rest
}: DescriptionListProps) {
  return (
    <dl
      {...rest}
      className={classes(
        "ui-description-list",
        layout === "stacked" && "ui-description-list--stacked",
        className,
      )}
    >
      {items.map(([name, value, note]) => (
        <div key={name} className="ui-description-list__item">
          <dt>
            {note === undefined ? (
              name
            ) : (
              <>
                <span>{name}</span>{" "}
                <span className="ui-description-list__note">{note}</span>
              </>
            )}
          </dt>
          <dd>{wholeNumbers(value)}</dd>
        </div>
      ))}
    </dl>
  );
}
