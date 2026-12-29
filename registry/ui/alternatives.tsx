"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { type ComponentProps, type ReactNode, useId } from "react";
import { AgentIcon } from "./agent-icons";
import { Badge } from "./badge";
import { DrawnCheck } from "./feedback";
import { Icon } from "./icon";
import { classes } from "./part";
import { pressClass } from "./press";
import { TextMorph } from "./text-morph";
import { useUiText } from "./ui-text";
import { useFormChoice } from "./use-form-value";
import "./alternatives.css";

export interface Alternative {
  readonly value: string;
  readonly label: string;
  readonly note?: string;
  // How it differs from the chosen one, such as "+30 min" and "+$12". Work it out anew with every choice.
  readonly differences?: readonly string[];
  // What the agent says for it, in a few words.
  readonly reason?: ReactNode;
  readonly recommended?: boolean;
  // It cannot be had any more: "Sold out".
  readonly gone?: string;
}

export interface AlternativesProps extends Omit<
  ComponentProps<"div">,
  "children" | "onChange" | "defaultValue"
> {
  readonly label: string;
  // Two or three; more of them belong in a list.
  readonly items: readonly Alternative[];
  readonly value?: string | null;
  readonly defaultValue?: string;
  readonly onValueChange?: (value: string) => void;
  // The name in a form.
  readonly name?: string;
  readonly required?: boolean;
  readonly disabled?: boolean;
  readonly chosenText?: string;
  readonly recommendedText?: string;
}

// A few ways to do the same thing, each told by how it differs from the chosen one. A press takes it at once, so what
// depends on it can move while one looks.
export function Alternatives({
  label,
  items,
  value,
  defaultValue,
  onValueChange,
  name,
  required,
  disabled = false,
  chosenText,
  recommendedText,
  className,
  ref,
  ...rest
}: AlternativesProps) {
  const text = useUiText(
    {
      ja: { chosen: "選択中", recommended: "おすすめ" },
      zh: { chosen: "已选", recommended: "推荐" },
      "zh-Hant": { chosen: "已選取", recommended: "推薦" },
      ko: { chosen: "선택됨", recommended: "추천" },
      fr: { chosen: "Sélectionné", recommended: "Recommandé" },
      en: { chosen: "Selected", recommended: "Recommended" },
    },
    { chosen: chosenText, recommended: recommendedText },
  );
  const { chosen, group } = useFormChoice(
    { value, defaultValue, onValueChange },
    ref,
  );
  const id = useId();
  return (
    <RadioGroup
      aria-label={label}
      {...rest}
      {...group}
      name={name}
      required={required}
      className={classes("ui-alternatives", className)}
      disabled={disabled}
    >
      {items.map((item) => {
        const isChosen = item.value === chosen;
        const isLone =
          !item.recommended &&
          [item.note, item.differences, item.reason, item.gone].every(
            (each) => each === undefined,
          );
        return (
          <Radio.Root
            key={item.value}
            value={item.value}
            disabled={item.gone !== undefined}
            aria-labelledby={`${id}-${item.value}`}
            aria-describedby={`${id}-${item.value}-more`}
            className={`ui-alternatives__item ui-lined ui-chrome ${pressClass}`}
            data-gone={item.gone === undefined ? undefined : ""}
            data-lone={isLone || undefined}
          >
            <span
              id={`${id}-${item.value}`}
              className="ui-alternatives__label ui-tabular"
            >
              {item.label}
            </span>
            <span
              id={`${id}-${item.value}-more`}
              className="ui-alternatives__more"
            >
              {item.note !== undefined && (
                <span className="ui-alternatives__note">{item.note}</span>
              )}{" "}
              <span className="ui-alternatives__differences ui-tabular">
                {item.gone !== undefined ? (
                  <span>{item.gone}</span>
                ) : isChosen && item.differences !== undefined ? (
                  <span>{text.chosen}</span>
                ) : (
                  item.differences?.map((difference, index) => (
                    <TextMorph key={index} text={difference} />
                  ))
                )}
              </span>{" "}
              {item.reason !== undefined && (
                <span className="ui-alternatives__reason">
                  <Icon icon={AgentIcon} size={14} />
                  <span className="ui-ink-box">
                    <span>{item.reason}</span>
                  </span>
                </span>
              )}
              {item.recommended && (
                <Badge className="ui-alternatives__badge">
                  {text.recommended}
                </Badge>
              )}
            </span>
            {!isLone && (
              <span className="ui-alternatives__check">
                {isChosen && item.gone === undefined && (
                  <DrawnCheck size={16} />
                )}
              </span>
            )}
          </Radio.Root>
        );
      })}
    </RadioGroup>
  );
}
