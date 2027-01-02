"use client";

import { X } from "lucide-react";
import { IconButton } from "./button";
import { Icon } from "./icon";
import { type UiTexts, useUiText } from "./ui-text";

const texts: UiTexts<"close"> = {
  ja: { close: "閉じる" },
  zh: { close: "关闭" },
  "zh-Hant": { close: "關閉" },
  ko: { close: "닫기" },
  fr: { close: "Fermer" },
  en: { close: "Close" },
};

export interface NoticeCloseProps {
  /** Overrides the default label of the close notice button. */
  readonly label: string | undefined;
  /** Called when the close button is clicked so the app can dismiss the notice. */
  readonly onClose: () => void;
}

// Apart from the notice, which a server can write as long as nobody closes it.
export function NoticeClose({ label, onClose }: NoticeCloseProps) {
  const text = useUiText(texts, { close: label });
  return (
    <IconButton
      label={text.close}
      tone="plain"
      size="compact"
      tooltip={false}
      className="ui-notice__close"
      onClick={onClose}
    >
      <Icon icon={X} />
    </IconButton>
  );
}
