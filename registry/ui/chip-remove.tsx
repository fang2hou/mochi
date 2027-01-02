"use client";

import { X } from "lucide-react";
import type { ComponentProps } from "react";
import { Icon } from "./icon";
import { classes } from "./part";
import { pressClass } from "./press";
import { useUiText } from "./ui-text";
import "./chip-remove.css";

export interface ChipRemoveProps extends ComponentProps<"button"> {
  /** Overrides the default accessible label of the button. Read by screen readers. */
  readonly label?: string | undefined;
  /** Called when the remove button is pressed to dismiss the chip. */
  readonly onRemove?: () => void;
}

// The focus goes on to the next chip, or to the one before, once this one is gone.
function passFocusOn(button: HTMLElement) {
  const row = button.closest("ul, ol, [role='group'], div");
  const all = [
    ...(row?.querySelectorAll<HTMLElement>(".ui-chip-remove") ?? []),
  ];
  const at = all.indexOf(button);
  const next = all[at + 1] ?? all[at - 1];
  requestAnimationFrame(() => {
    if (!button.isConnected) next?.focus({ preventScroll: true });
  });
}

// The button at the end of a chip that takes it off. The chip around it is a `ui-holder`.
export function ChipRemove({
  label,
  onRemove,
  onClick,
  className,
  ...rest
}: ChipRemoveProps) {
  const text = useUiText(
    {
      ja: { remove: "削除" },
      zh: { remove: "移除" },
      "zh-Hant": { remove: "移除" },
      ko: { remove: "제거" },
      fr: { remove: "Retirer" },
      en: { remove: "Remove" },
    },
    { remove: label },
  );
  return (
    <button
      type="button"
      aria-label={text.remove}
      onClick={(event) => {
        onClick?.(event);
        if (onRemove === undefined || event.defaultPrevented) return;
        passFocusOn(event.currentTarget);
        onRemove();
      }}
      {...rest}
      className={classes(
        `ui-chip-remove ui-hover-fade ${pressClass}`,
        className,
      )}
    >
      <Icon icon={X} size={12} />
    </button>
  );
}
