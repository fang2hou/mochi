"use client";

import { type CSSProperties, type ReactNode, useState } from "react";
import {
  type ContextLevel,
  contextLevelOf,
  formatAmount,
  formatShare,
  shareOfContext,
  usedText,
} from "./context-use";
import { DescriptionList } from "./metadata";
import { Meter, type MeterTone } from "./meter";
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
import { useUiLocale, useUiText } from "./ui-text";
import "./context-meter.css";

export interface ContextMeterProps {
  /** How much is taken, in tokens. */
  readonly used: number;
  /** How much there is room for, in tokens. */
  readonly limit: number;
  /** What takes the room, as pairs of name and amount: the conversation, files, instructions. */
  readonly parts?: readonly (readonly [name: string, amount: number])[];
  /** Below the parts, such as what to do when little is left. */
  readonly note?: ReactNode;
  /** Its name for a screen reader, in place of the built-in one. */
  readonly label?: string;
  /** The side the card with the parts opens on. */
  readonly side?: PreviewCardContentProps["side"];
  /** Which edge of the ring the card lines up with. */
  readonly align?: PreviewCardContentProps["align"];
  /** Adds classes to its outermost element. */
  readonly className?: string;
  /** Inline styles for its outermost element. */
  readonly style?: CSSProperties;
}

const tones: Readonly<Record<ContextLevel, MeterTone>> = {
  enough: "accent",
  low: "warning",
  full: "danger",
};

// How much of the room of the conversation is taken: a small ring with its share, the parts on hover, focus or press.
export function ContextMeter({
  used,
  limit,
  parts = [],
  note,
  label,
  side = "top",
  align = "end",
  className,
  style,
}: ContextMeterProps) {
  const locale = useUiLocale();
  const text = useUiText(
    {
      ja: { label: "コンテキスト使用量" },
      zh: { label: "上下文用量" },
      "zh-Hant": { label: "Context 用量" },
      ko: { label: "컨텍스트 사용량" },
      fr: { label: "Utilisation du contexte" },
      en: { label: "Context usage" },
    },
    { label },
  );
  const [open, setOpen] = useState(false);
  const share = shareOfContext(used, limit);
  const level = contextLevelOf(share);
  const percent = formatShare(share, locale);
  return (
    <PreviewCard open={open} onOpenChange={setOpen}>
      <PreviewCardTrigger
        delay={200}
        render={<button type="button" onClick={() => setOpen(true)} />}
        aria-label={`${text.label} ${percent}`}
        className={classes(
          "ui-context-meter ui-tabular",
          pressClass,
          className,
        )}
        style={style}
        data-level={level}
      >
        <svg
          className="ui-context-meter__ring"
          viewBox="0 0 16 16"
          width={16}
          height={16}
          aria-hidden
        >
          <circle cx="8" cy="8" r="6" pathLength={1} />
          <circle
            cx="8"
            cy="8"
            r="6"
            pathLength={1}
            style={{ strokeDashoffset: 1 - share }}
          />
        </svg>
        <span className="ui-context-meter__share">{percent}</span>
      </PreviewCardTrigger>
      <PreviewCardContent
        side={side}
        align={align}
        className="ui-context-meter__card"
      >
        <PreviewCardHeader>
          <PreviewCardTitle>{text.label}</PreviewCardTitle>
          <PreviewCardMeta
            className="ui-tabular"
            items={[usedText(used, limit, locale)]}
          />
        </PreviewCardHeader>
        <Meter value={share * 100} label={text.label} tone={tones[level]} />
        {parts.length > 0 && (
          <DescriptionList
            className="ui-context-meter__parts ui-tabular"
            items={parts.map(([name, amount]) => [
              name,
              formatAmount(amount, locale),
            ])}
          />
        )}
        {note !== undefined && (
          <PreviewCardText render={<div />}>{note}</PreviewCardText>
        )}
      </PreviewCardContent>
    </PreviewCard>
  );
}
