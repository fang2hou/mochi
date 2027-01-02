"use client";

import type { LucideIcon } from "lucide-react";
import {
  Children,
  type ComponentProps,
  createContext,
  use,
  useMemo,
} from "react";
import { Button, type ButtonProps } from "./button";
import { Icon } from "./icon";
import { classes } from "./part";
import { useUiText } from "./ui-text";
import "./suggestion.css";

interface SuggestionState {
  readonly send: ((prompt: string) => void) | undefined;
  readonly disabled: boolean;
}

const SuggestionContext = createContext<SuggestionState>({
  send: undefined,
  disabled: false,
});

export interface SuggestionListProps extends ComponentProps<"ul"> {
  /** Called with the prompt string when a suggestion is clicked; matches `onSend` on `Composer`. */
  readonly onSend?: (prompt: string) => void;
  /** Disables all suggestions, such as while the agent is responding. */
  readonly disabled?: boolean;
  /** Layout mode: `grid` arranges equal columns for starting a chat, while `wrap` flows items inline below a reply. */
  readonly layout?: "wrap" | "grid";
  /** Overrides the default accessible name. */
  readonly label?: string;
}

export function SuggestionList({
  onSend,
  disabled = false,
  layout = "wrap",
  label,
  className,
  children,
  ...rest
}: SuggestionListProps) {
  const text = useUiText(
    {
      ja: { label: "質問の候補" },
      zh: { label: "试试这些" },
      "zh-Hant": { label: "試試這些" },
      ko: { label: "이런 요청을 해 보세요" },
      fr: { label: "Suggestions" },
      en: { label: "Suggestions" },
    },
    { label },
  );
  const state = useMemo(() => ({ send: onSend, disabled }), [onSend, disabled]);
  return (
    <SuggestionContext value={state}>
      <ul
        aria-label={text.label}
        {...rest}
        className={classes(
          "ui-suggestion-list",
          layout === "grid" && "ui-suggestion-list--grid",
          className,
        )}
      >
        {Children.map(children, (child) => (
          <li>{child}</li>
        ))}
      </ul>
    </SuggestionContext>
  );
}

export interface SuggestionProps extends Omit<
  ButtonProps,
  "tone" | "size" | "leading" | "trailing" | "children"
> {
  /** Leading icon shown before the label. */
  readonly icon?: LucideIcon;
  /** The full prompt sent on click when it differs from the button label. */
  readonly prompt?: string;
  /** The button label, which is also sent as the prompt unless `prompt` is set. */
  readonly children: string;
}

export function Suggestion({
  icon,
  prompt,
  children,
  disabled,
  className,
  onClick,
  ...rest
}: SuggestionProps) {
  const list = use(SuggestionContext);
  return (
    <Button
      tone="ghost"
      className={classes("ui-suggestion", className)}
      disabled={disabled ?? list.disabled}
      leading={icon === undefined ? undefined : <Icon icon={icon} />}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) list.send?.(prompt ?? children);
      }}
      {...rest}
    >
      {children}
    </Button>
  );
}
