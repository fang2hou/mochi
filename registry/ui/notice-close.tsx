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
  /** Your own words for the button that closes the notice. */
  readonly label: string | undefined;
  /** Called when the button is pressed, to take the notice away. */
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
