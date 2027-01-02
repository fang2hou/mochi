"use client";

import { Eye, EyeOff, X } from "lucide-react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Button, IconButton } from "./button";
import { fieldIconSize } from "./field-box";
import { Icon } from "./icon";
import { Input, type InputProps } from "./input";
import { noLogin } from "./no-login";
import { classes } from "./part";
import { useUiText } from "./ui-text";
import { useFormReset } from "./use-form-value";
import { useJoinedRef } from "./use-joined-ref";
import "./secret-field.css";

const texts = {
  ja: { show: "表示", hide: "非表示", replace: "差し替え", keep: "保持" },
  zh: { show: "显示", hide: "隐藏", replace: "更换", keep: "保留" },
  "zh-Hant": { show: "顯示", hide: "隱藏", replace: "更換", keep: "保留" },
  ko: { show: "표시", hide: "숨기기", replace: "변경", keep: "유지" },
  fr: {
    show: "Afficher",
    hide: "Masquer",
    replace: "Remplacer",
    keep: "Conserver",
  },
  en: { show: "Show", hide: "Hide", replace: "Replace", keep: "Keep" },
};

export interface SecretFieldProps extends Omit<
  InputProps,
  "type" | "trailing" | "value" | "defaultValue" | "onValueChange" | "readOnly"
> {
  /** The controlled input value. */
  readonly value?: string;
  /** The initial input value, when uncontrolled. */
  readonly defaultValue?: string;
  /** Called with the next value whenever the selection changes. */
  readonly onValueChange?: (value: string) => void;
  /** The trailing characters of a stored secret (never the full value) shown until the user replaces it. */
  readonly saved?: string;
  /** Overrides the default label of the button that reveals the typed value. */
  readonly showLabel?: string;
  /** Overrides the default label of the button that masks the value again. */
  readonly hideLabel?: string;
  /** Overrides the default label of the button that replaces the saved secret. */
  readonly replaceLabel?: string;
  /** Overrides the default label of the button that cancels replacement and keeps the saved secret. */
  readonly keepLabel?: string;
}

// What is being typed can be looked at; what is kept comes back as its last characters alone.
export function SecretField({
  value,
  defaultValue = "",
  onValueChange,
  saved,
  showLabel,
  hideLabel,
  replaceLabel,
  keepLabel,
  size = "regular",
  disabled = false,
  className,
  inputClassName,
  ref,
  ...rest
}: SecretFieldProps) {
  const text = useUiText(texts, {
    show: showLabel,
    hide: hideLabel,
    replace: replaceLabel,
    keep: keepLabel,
  });
  const field = useRef<HTMLInputElement>(null);
  const hold = useJoinedRef(field, ref);
  const [own, setOwn] = useState(defaultValue);
  const [isSeen, setSeen] = useState(false);
  const [replaced, setReplaced] = useState<string>();
  const current = value ?? own;
  const isKept = saved !== undefined && replaced !== saved;
  const change = (next: string) => {
    setOwn(next);
    if (next === "") setSeen(false);
    onValueChange?.(next);
  };
  const replace = (next: string | undefined) => {
    flushSync(() => {
      setReplaced(next);
      change("");
    });
    field.current?.focus();
  };
  useFormReset(field, () => setReplaced(undefined));
  const icon = fieldIconSize[size];
  return (
    <Input
      ref={hold}
      {...noLogin}
      size={size}
      disabled={disabled}
      className={className}
      inputClassName={classes("ui-secret-field__letters", inputClassName)}
      data-hidden={isSeen ? undefined : ""}
      autoComplete="off"
      autoCapitalize="none"
      autoCorrect="off"
      spellCheck={false}
      {...rest}
      {...(isKept && { placeholder: `••••••••${saved}` })}
      data-kept={isKept || undefined}
      readOnly={isKept}
      value={isKept ? "" : current}
      onValueChange={change}
      trailing={
        isKept ? (
          <Button
            tone="quiet"
            size="compact"
            className="ui-secret-field__replace"
            disabled={disabled}
            onClick={() => replace(saved)}
          >
            {text.replace}
          </Button>
        ) : current !== "" ? (
          <IconButton
            tone="plain"
            size="compact"
            tooltipAlign="end"
            label={isSeen ? text.hide : text.show}
            disabled={disabled}
            onClick={() => setSeen(!isSeen)}
          >
            <Icon icon={isSeen ? EyeOff : Eye} size={icon} />
          </IconButton>
        ) : saved !== undefined ? (
          <IconButton
            tone="plain"
            size="compact"
            tooltipAlign="end"
            label={text.keep}
            onClick={() => replace(undefined)}
          >
            <Icon icon={X} size={icon} />
          </IconButton>
        ) : undefined
      }
    />
  );
}
