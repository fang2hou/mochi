"use client";

import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { Icon } from "./icon";
import {
  Menu,
  MenuContent,
  MenuGroupLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "./menu";
import { classes } from "./part";
import { pressClass } from "./press";
import { TextMorph } from "./text-morph";
import { useUiText } from "./ui-text";
import "./model-picker.css";

export interface PickerOption<Value extends string = string> {
  readonly value: Value;
  // One word.
  readonly label: string;
  // What it is good for, in a few words.
  readonly note?: string;
}

export interface ModelPickerProps<
  Model extends string,
  Effort extends string,
> extends Omit<ComponentProps<"div">, "children" | "role"> {
  /** The models to choose from, each with its `value` and its name. */
  readonly models: readonly PickerOption<Model>[];
  /** The model that is chosen. */
  readonly model: Model;
  /** Called with the model when another one is chosen. */
  readonly onModelChange: (model: Model) => void;
  /** How long it may think, as options. Without them only the models are offered. */
  readonly efforts?: readonly PickerOption<Effort>[];
  /** The effort that is chosen. */
  readonly effort?: Effort;
  /** Called with the effort when another one is chosen. */
  readonly onEffortChange?: (effort: Effort) => void;
  /** Turns it off: it cannot be used and is drawn quieter. */
  readonly disabled?: boolean;
  /** Your own words for the menu with the models, for a screen reader. */
  readonly modelLabel?: string;
  /** Your own words for the menu with the efforts, for a screen reader. */
  readonly effortLabel?: string;
}

interface HalfProps<Value extends string> {
  readonly label: string;
  readonly options: readonly PickerOption<Value>[];
  readonly value: Value | undefined;
  readonly onChange: ((value: Value) => void) | undefined;
  readonly disabled: boolean;
}

function Half<Value extends string>({
  label,
  options,
  value,
  onChange,
  disabled,
}: HalfProps<Value>) {
  const names = options.map((option) => option.label);
  const current = options.find((option) => option.value === value)?.label;
  return (
    <Menu>
      <MenuTrigger
        className={`ui-model-picker__half ${pressClass}`}
        disabled={disabled}
        aria-label={`${label} ${current ?? ""}`}
      >
        <TextMorph text={current ?? label} variants={names} />
        <Icon icon={ChevronDown} size={14} />
      </MenuTrigger>
      <MenuContent align="start" side="top" label={label}>
        <MenuRadioGroup
          value={value}
          onValueChange={(next: Value) => onChange?.(next)}
        >
          <MenuGroupLabel>{label}</MenuGroupLabel>
          {options.map((option) => (
            <MenuRadioItem
              key={option.value}
              value={option.value}
              closeOnClick
              className="ui-model-picker__option"
            >
              <span className="ui-model-picker__text ui-ink-box">
                <span>{option.label}</span>
                {option.note !== undefined && (
                  <span className="ui-model-picker__note">{option.note}</span>
                )}
              </span>
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  );
}

// Two menus side by side for the row of a `Composer`: who answers, and how long it thinks.
export function ModelPicker<
  Model extends string,
  Effort extends string = string,
>({
  models,
  model,
  onModelChange,
  efforts = [],
  effort,
  onEffortChange,
  disabled = false,
  modelLabel,
  effortLabel,
  className,
  ...rest
}: ModelPickerProps<Model, Effort>) {
  const text = useUiText(
    {
      ja: { model: "モデル", effort: "考える深さ" },
      zh: { model: "模型", effort: "思考程度" },
      "zh-Hant": { model: "模型", effort: "推理強度" },
      ko: { model: "모델", effort: "추론 강도" },
      fr: { model: "Modèle", effort: "Effort de raisonnement" },
      en: { model: "Model", effort: "Reasoning effort" },
    },
    { model: modelLabel, effort: effortLabel },
  );
  return (
    <div
      {...rest}
      role="group"
      aria-label={text.model}
      className={classes("ui-model-picker", className)}
    >
      <Half
        label={text.model}
        options={models}
        value={model}
        onChange={onModelChange}
        disabled={disabled}
      />
      {efforts.length > 0 && (
        <Half
          label={text.effort}
          options={efforts}
          value={effort}
          onChange={onEffortChange}
          disabled={disabled}
        />
      )}
    </div>
  );
}
