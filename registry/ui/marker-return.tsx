"use client";

import { Button } from "./button";
import { type UiTexts, useUiText } from "./ui-text";

const texts: UiTexts<"return"> = {
  ja: { return: "ここに戻る" },
  zh: { return: "回到这里" },
  "zh-Hant": { return: "回到這裡" },
  ko: { return: "이 지점으로 되돌리기" },
  fr: { return: "Restaurer" },
  en: { return: "Restore" },
};

export interface MarkerReturnProps {
  /** The target point's name, used in the return button label. */
  readonly name: string;
  /** Overrides the default label of the return button. */
  readonly label: string | undefined;
  /** Called when the button is pressed to rewind the conversation. */
  readonly onReturn: () => void;
}

// Apart from the marker, which a server can write as long as nobody returns to it.
export function MarkerReturn({ name, label, onReturn }: MarkerReturnProps) {
  const text = useUiText(texts, { return: label });
  return (
    <Button
      tone="quiet"
      size="compact"
      aria-label={`${text.return} ${name}`}
      onClick={onReturn}
    >
      {text.return}
    </Button>
  );
}
