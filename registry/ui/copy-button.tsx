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
  /** What is copied. A function is asked at the press, for a text that is long or changes. */
  readonly text: string | (() => string);
  /** `quiet` gives the button a ground of its own, `plain` shows it only under the pointer. */
  readonly tone?: "plain" | "quiet";
  /** Shows the word beside the icon. */
  readonly labelled?: boolean;
  /** Your own words for the button that copies. */
  readonly label?: string;
  /** Your own words for the state while it copies. */
  readonly copyingLabel?: string;
  /** Your own words for the state once it is copied. */
  readonly copiedLabel?: string;
  /** Your own words for the state when it could not be copied. */
  readonly failedLabel?: string;
  /** Adds classes to its outermost element. */
  readonly className?: string;
  /** Inline styles for its outermost element. */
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
