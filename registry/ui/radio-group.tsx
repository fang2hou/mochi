"use client";

import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { Check } from "lucide-react";
import { type ComponentProps, type ReactNode, useId } from "react";
import { AgentIcon } from "./agent-icons";
import { Badge } from "./badge";
import { Icon } from "./icon";
import { classes } from "./part";
import { pressClass } from "./press";
import { useUiText } from "./ui-text";
import { useFormValue } from "./use-form-value";
import { wholeNumbers } from "./whole-numbers";
import "./radio-group.css";

export interface RadioGroupProps<Value> extends Omit<
  BaseRadioGroup.Props<Value>,
  "className"
> {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
}

export function RadioGroup<Value>({
  value,
  defaultValue,
  onValueChange,
  className,
  ref,
  ...rest
}: RadioGroupProps<Value>) {
  const [chosen, change, hold] = useFormValue(
    { value, defaultValue: defaultValue ?? (null as Value), onValueChange },
    ref,
  );
  return (
    <BaseRadioGroup<Value>
      ref={hold}
      className={classes("ui-radio-group", className)}
      value={chosen}
      onValueChange={change}
      {...rest}
    />
  );
}

export interface RadioProps extends Omit<
  ComponentProps<typeof BaseRadio.Root>,
  "className"
> {
  /** The accessible name when no visible label is provided via `FormControlLabel`. */
  readonly label?: string;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
}

export function Radio({ label, className, ...rest }: RadioProps) {
  return (
    <BaseRadio.Root
      aria-label={label}
      className={classes("ui-radio", pressClass, className)}
      {...rest}
    />
  );
}

export interface RadioTileProps extends Omit<
  ComponentProps<typeof BaseRadio.Root>,
  "className"
> {
  /** The short option name, in a word or two, such as a size, color, or time. */
  readonly children: ReactNode;
  /** A visual preview as a CSS background value: a color, gradient, or image. */
  readonly swatch?: string;
  /** Secondary text shown below the name, such as a price. */
  readonly note?: ReactNode;
  /**
   * Differences compared to the selected option, such as “+30 min”, recalculated on each selection. Wrap each item in a
   * `TextMorph`.
   */
  readonly differences?: readonly ReactNode[];
  /** A brief explanation of why an agent recommends this option. */
  readonly reason?: ReactNode;
  /**
   * Marks the recommended option, for at most one item per group. Pass a string to replace the default badge text, such
   * as “Best price”.
   */
  readonly recommended?: boolean | string;
  /** Marks the option as unavailable. Pass a string to replace the note, such as “Back in May”. */
  readonly gone?: boolean | string;
  /** Overrides the default text for an unavailable option. */
  readonly goneText?: string;
  /**
   * Marks the final tile as a fallback choice, such as “Another address”. Spans the full group width when alone on its
   * row.
   */
  readonly other?: boolean;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
}

// Past these letters a tile asks for more width: a sum such as "₩100,000" is not broken, an address gets a line.
const shortName = 7;
const shortNote = 16;

// One of several choices, all in view, side by side in a `RadioGroup`: a size, a time, an address or a proposal.
export function RadioTile({
  children,
  swatch,
  note,
  differences,
  reason,
  recommended = false,
  gone = false,
  goneText,
  other = false,
  disabled,
  className,
  "aria-describedby": describedBy,
  ...rest
}: RadioTileProps) {
  const text = useUiText(
    {
      ja: { gone: "売り切れ", chosen: "選択中", recommended: "おすすめ" },
      zh: { gone: "已售罄", chosen: "已选", recommended: "推荐" },
      "zh-Hant": { gone: "已售完", chosen: "已選取", recommended: "推薦" },
      ko: { gone: "품절", chosen: "선택됨", recommended: "추천" },
      fr: {
        gone: "Épuisé",
        chosen: "Sélectionné",
        recommended: "Recommandé",
      },
      en: { gone: "Sold out", chosen: "Selected", recommended: "Recommended" },
    },
    {
      gone: goneText,
      recommended: typeof recommended === "string" ? recommended : undefined,
    },
  );
  const id = useId();
  const isGone = gone !== false;
  const second = typeof gone === "string" ? gone : note;
  const isTold =
    differences !== undefined || reason !== undefined || recommended !== false;
  const isLone = second === undefined && !isTold;
  const isWide = typeof children === "string" && children.length > shortName;
  const isLong = (words: ReactNode) =>
    typeof words === "string" && words.length > shortNote;
  const whole = wholeNumbers(children);
  const isAddress = whole !== children && isLong(children);
  const needsLine = isTold || isAddress || isLong(second);
  const name = needsLine ? whole : children;
  const told = [
    second !== undefined && `${id}-note`,
    differences !== undefined && !isGone && `${id}-differences`,
    reason !== undefined && `${id}-reason`,
    recommended !== false && `${id}-recommended`,
  ];
  return (
    <BaseRadio.Root
      disabled={disabled === true || isGone}
      aria-labelledby={
        isLone || rest["aria-label"] !== undefined ? undefined : id
      }
      aria-describedby={isLone ? describedBy : classes(...told, describedBy)}
      className={classes("ui-radio-tile ui-lined", pressClass, className)}
      data-gone={isGone ? "" : undefined}
      data-lone={isLone ? "" : undefined}
      data-wide={isWide ? "" : undefined}
      data-line={needsLine ? "" : undefined}
      data-other={other ? "" : undefined}
      {...rest}
    >
      {swatch !== undefined && (
        <span
          className="ui-radio-tile__swatch"
          style={{ background: swatch }}
          aria-hidden
        />
      )}
      <span className="ui-radio-tile__lines ui-ink-box">
        <span id={id} className="ui-radio-tile__name ui-tabular">
          {name}
          {gone === true && (
            <span className="ui-beside-words">
              <span className="ui-spoken"> {text.gone}</span>
            </span>
          )}
        </span>
        {recommended !== false && (
          <span id={`${id}-recommended`} className="ui-radio-tile__badge">
            <Badge className="ui-radio-tile__recommended">
              {text.recommended}
            </Badge>
          </span>
        )}
        {second !== undefined && (
          <span id={`${id}-note`} className="ui-radio-tile__note ui-tabular">
            {" "}
            {wholeNumbers(second)}
          </span>
        )}
        {differences !== undefined && !isGone && (
          <span
            id={`${id}-differences`}
            className="ui-radio-tile__differences ui-tabular"
          >
            <span className="ui-radio-tile__apart">
              {differences.map((difference, index) => (
                <span key={index}>{difference}</span>
              ))}
            </span>
            <span className="ui-radio-tile__chosen">{text.chosen}</span>
          </span>
        )}
        {reason !== undefined && (
          <span id={`${id}-reason`} className="ui-radio-tile__reason">
            <Icon icon={AgentIcon} size={14} className="ui-line-sign" />
            <span className="ui-ink-box">
              <span>{reason}</span>
            </span>
          </span>
        )}
      </span>
      {!isLone && !isGone && (
        <Icon icon={Check} className="ui-radio-tile__check" />
      )}
    </BaseRadio.Root>
  );
}
