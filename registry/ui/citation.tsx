"use client";

import { type ComponentProps, type CSSProperties, useState } from "react";
import { classes } from "./part";
import { pressClass } from "./press";
import {
  PreviewCard,
  PreviewCardContent,
  type PreviewCardContentProps,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./preview-card";
import { useUiText } from "./ui-text";
import "./citation.css";

export interface Source {
  readonly title: string;
  // Where it lies: a folder, a system, a site.
  readonly place: string;
  // The words the statement rests on.
  readonly excerpt?: string;
  readonly href?: string;
}

const useSourceText = (label: string | undefined) =>
  useUiText(
    {
      ja: { label: "出典" },
      zh: { label: "来源" },
      "zh-Hant": { label: "引用來源" },
      ko: { label: "출처" },
      fr: { label: "Sources" },
      en: { label: "Sources" },
    },
    { label },
  ).label;

export interface InlineCitationProps {
  /** Citation metadata including title, section location, excerpt, and URL. */
  readonly source: Source;
  /** One-based citation index matching the reference list below the response. */
  readonly number: number;
  /** Preferred side of the trigger where the source preview popup opens. */
  readonly side?: PreviewCardContentProps["side"];
  /** Overrides the default accessible text for a citation. Read by screen readers. */
  readonly label?: string;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** Inline styles applied to the root element. */
  readonly style?: CSSProperties;
}

// The small number after a statement. It leads to the source; without an address a press shows the card.
export function InlineCitation({
  source,
  number,
  side,
  label,
  className,
  style,
}: InlineCitationProps) {
  const [open, setOpen] = useState(false);
  const word = useUiText(
    {
      ja: { label: "出典" },
      zh: { label: "来源" },
      "zh-Hant": { label: "引用來源" },
      ko: { label: "출처" },
      fr: { label: "Source" },
      en: { label: "Source" },
    },
    { label },
  ).label;
  const { title, place, excerpt, href } = source;
  return (
    <span className="ui-inline-citation__hold ui-chrome" data-unspoken>
      {/* Keeps the number on the line of the word before it. */}
      {"\u2060"}
      <PreviewCard open={open} onOpenChange={setOpen}>
        <PreviewCardTrigger
          delay={200}
          href={href}
          render={
            href === undefined ? (
              <button type="button" onClick={() => setOpen(true)} />
            ) : undefined
          }
          aria-label={`${word} ${number} ${title}`}
          className={classes(
            "ui-inline-citation ui-tabular",
            pressClass,
            className,
          )}
          style={style}
        >
          {number}
        </PreviewCardTrigger>
        <PreviewCardContent side={side}>
          <PreviewCardHeader>
            <PreviewCardTitle>{title}</PreviewCardTitle>
            <PreviewCardMeta items={[place]} />
          </PreviewCardHeader>
          {excerpt !== undefined && (
            <PreviewCardText className="ui-source-excerpt">
              {excerpt}
            </PreviewCardText>
          )}
        </PreviewCardContent>
      </PreviewCard>
    </span>
  );
}

export interface SourceListProps extends Omit<
  ComponentProps<"section">,
  "children"
> {
  /** Cited sources ordered by their reference number. */
  readonly sources: readonly Source[];
  /** Heading text above the source list, replacing the built-in heading. */
  readonly label?: string;
}

// The sources under an answer, in the order of their numbers.
export function SourceList({
  sources,
  label,
  className,
  ...rest
}: SourceListProps) {
  const heading = useSourceText(label);
  return (
    <section
      aria-label={heading}
      {...rest}
      className={classes("ui-source-list", className)}
    >
      <span className="ui-label" aria-hidden>
        {heading}
      </span>
      <ol className="ui-source-list__items">
        {sources.map(({ title, place, href }, index) => {
          const content = (
            <>
              <span
                className="ui-source-list__number ui-tabular ui-chrome"
                aria-hidden
              >
                {index + 1}
              </span>
              <span className="ui-source-list__lines ui-ink-box">
                <span className="ui-source-list__title">{title}</span>{" "}
                <span className="ui-source-list__place">{place}</span>
              </span>
            </>
          );
          return (
            <li key={`${index} ${title}`}>
              {href === undefined ? (
                <span className="ui-source-list__row">{content}</span>
              ) : (
                <a
                  className={`ui-source-list__row ui-neighbour ${pressClass}`}
                  href={href}
                >
                  {content}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
