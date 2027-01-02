"use client";

import type { CSSProperties } from "react";
import { Copy } from "lucide-react";
import { FeedbackButton, useFeedback } from "./feedback";
import { Icon } from "./icon";
import { classes } from "./part";
import { Tooltip } from "./tooltip";
import { useUiText } from "./ui-text";
import "./copy-button.css";

export interface CopyButtonProps {
  /** String to copy, or a function invoked on press for large or dynamic text. */
  readonly text: string | (() => string);
  /** Background style: `quiet` always shows a subtle background, while `plain` shows one only on hover. */
  readonly tone?: "plain" | "quiet";
  /** Displays a visible text label next to the copy icon. */
  readonly labelled?: boolean;
  /** Overrides the default label of the copy button. */
  readonly label?: string;
  /** Overrides the default text for the copying state. */
  readonly copyingLabel?: string;
  /** Overrides the default text for the copied confirmation state. */
  readonly copiedLabel?: string;
  /** Overrides the default text for the copy failure state. */
  readonly failedLabel?: string;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** Inline styles applied to the root element. */
  readonly style?: CSSProperties;
}

export function CopyButton({
  text,
  tone = "plain",
  labelled = false,
  label,
  copyingLabel,
  copiedLabel,
  failedLabel,
  className,
  style,
}: CopyButtonProps) {
  const words = useUiText(
    {
      ja: {
        label: "コピー",
        copying: "コピー中",
        copied: "コピーしました",
        failed: "コピーできませんでした",
      },
      zh: {
        label: "复制",
        copying: "正在复制",
        copied: "已复制",
        failed: "复制失败",
      },
      "zh-Hant": {
        label: "複製",
        copying: "正在複製",
        copied: "已複製",
        failed: "無法複製",
      },
      ko: {
        label: "복사",
        copying: "복사 중",
        copied: "복사됨",
        failed: "복사 실패",
      },
      fr: {
        label: "Copier",
        copying: "Copie en cours",
        copied: "Copié",
        failed: "Impossible de copier",
      },
      en: {
        label: "Copy",
        copying: "Copying",
        copied: "Copied",
        failed: "Couldn’t copy",
      },
    },
    {
      label,
      copying: copyingLabel,
      copied: copiedLabel,
      failed: failedLabel,
    },
  );
  const { state, run } = useFeedback();
  const button = (
    <FeedbackButton
      tone={tone}
      size="compact"
      className={classes(!labelled && "ui-copy-button", className)}
      style={style}
      aria-label={labelled ? undefined : words.label}
      feedback={state}
      workingLabel={words.copying}
      doneLabel={words.copied}
      failedLabel={words.failed}
      leading={<Icon icon={Copy} size={labelled ? 14 : 16} />}
      onClick={() =>
        void run(async () =>
          navigator.clipboard.writeText(
            typeof text === "string" ? text : text(),
          ),
        )
      }
    >
      {labelled ? words.label : undefined}
    </FeedbackButton>
  );
  return labelled ? button : <Tooltip label={words.label}>{button}</Tooltip>;
}
