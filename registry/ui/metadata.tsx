"use client";

import { type ComponentProps, Fragment, type ReactNode } from "react";
import { classes } from "./part";
import "./metadata.css";

// The space written between two facts keeps them two words for a screen reader and in copied text.

export interface InlineMetaProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  readonly items: readonly ReactNode[];
  // None leads: all in one weight, as in the quiet line below a title.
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
  readonly items: readonly (readonly [name: string, value: ReactNode])[];
}

// Facts under each other, the names in a column of their own.
export function DescriptionList({
  items,
  className,
  ...rest
}: DescriptionListProps) {
  return (
    <dl {...rest} className={classes("ui-description-list", className)}>
      {items.map(([name, value]) => (
        <div key={name} className="ui-description-list__item">
          <dt>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
