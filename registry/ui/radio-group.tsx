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
  /** Adds classes to its outermost element. */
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
  /** Its name where no visible text stands beside it in a `FormControlLabel`. */
  readonly label?: string;
  /** Adds classes to its outermost element. */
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
  /** The name of the choice in a word or two: a size, a colour, a time. */
  readonly children: ReactNode;
  /** What it looks like, as a CSS background: a colour, a gradient or a picture. */
  readonly swatch?: string;
  /** A quiet line below the name, such as the price. */
  readonly note?: ReactNode;
  /**
   * How it differs from the chosen one, such as “+30 min”, worked out anew with every choice. Use a `TextMorph` for
   * each.
   */
  readonly differences?: readonly ReactNode[];
  /** Why an agent suggests it, in a few words. */
  readonly reason?: ReactNode;
  /** Marks the one you recommend, at most one in a group. A text replaces the built-in word, such as “Best price”. */
  readonly recommended?: boolean | string;
  /** Says that it cannot be had any more. A text stands in place of the note, such as “Back in May”. */
  readonly gone?: boolean | string;
  /** Your own words for a choice that cannot be had any more. */
  readonly goneText?: string;
  /**
   * For the last tile, the way out of the list, such as “Another address”. Alone in its row it is as wide as the group.
   */
  readonly other?: boolean;
  /** Adds classes to its outermost element. */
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
