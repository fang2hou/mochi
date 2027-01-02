"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import type { LucideIcon } from "lucide-react";
import { type CSSProperties, useRef } from "react";
import { Icon, type IconColor } from "./icon";
import type { SegmentShortening } from "./segment-forms";
import { segmentRowClass, type SegmentWidths } from "./segment-layout";
import { segmentIconSize, SegmentName } from "./segment-name";
import { segmentClass, segmentedClass, type SegmentedSize } from "./segmented";
import { SelectionIndicator } from "./selection-indicator";
import { Skeleton } from "./skeleton";
import { useFormChoice } from "./use-form-value";
import { useSidewaysWheel } from "./use-sideways-wheel";

interface OptionBase<Value extends string> {
  readonly value: Value;
  readonly label: string;
  readonly count?: number | "loading";
  readonly disabled?: boolean;
}

interface OptionWithText {
  readonly icon?: undefined;
  readonly iconColor?: undefined;
  // What `shorten` may leave of the label: a shorter text, or an icon, which also stays beside the full label.
  readonly short?: string;
}

interface OptionWithIcon {
  // Before the label, or in its place with `iconOnly`.
  readonly icon: LucideIcon | undefined;
  // The colour of a maker or a product, which its icon has while the option is chosen.
  readonly iconColor?: IconColor | undefined;
  readonly short?: string;
}

interface OptionWithShortIcon {
  readonly icon?: undefined;
  readonly iconColor?: IconColor | undefined;
  readonly short: LucideIcon;
}

export type SegmentedOption<Value extends string> = OptionBase<Value> &
  (OptionWithText | OptionWithIcon | OptionWithShortIcon);

interface ControlBase<Value extends string> {
  /** What is chosen here, for a screen reader. */
  readonly label: string;
  /** The options in their order, each with its `value`, its `label` and, if you like, an icon or a short form. */
  readonly options: readonly SegmentedOption<Value>[];
  /** The value, where the app keeps it. Change it in `onValueChange`. */
  readonly value?: Value | undefined;
  /** The value it begins with; from then on it keeps it itself. */
  readonly defaultValue?: Value;
  /** Called with the new value whenever it changes. */
  readonly onValueChange?: (value: Value) => void;
  /** The name under which the form sends the value. */
  readonly name?: string;
  /** Has to be filled in before the form can be sent. */
  readonly required?: boolean;
  /** `regular` in most places, `large` for a choice that leads a page, `compact` for bars and panels. */
  readonly size?: SegmentedSize;
  /** Takes the whole width instead of what the labels need. */
  readonly fill?: boolean;
  /**
   * `equal` makes all items as wide as the widest, `own` each as wide as its name, for names of clearly unequal length.
   */
  readonly widths?: SegmentWidths;
  /** Turns it off: it cannot be used and is drawn quieter. */
  readonly disabled?: boolean;
  /** Lets an ordinary wheel, which only goes up and down, move it sideways too. */
  readonly wheelSideways?: boolean;
  /** Adds classes to its outermost element. */
  readonly className?: string;
  /** Inline styles for its outermost element. */
  readonly style?: CSSProperties;
}

interface ControlWithNames {
  readonly iconOnly?: false;
  /**
   * Which names are shortened until they are pointed at: `auto` once there is no room, `others` all but the chosen one,
   * or `all`.
   */
  readonly shorten?: SegmentShortening;
}

interface ControlWithIcons {
  /** Shows only the icons. The labels are still read out and stand in the tooltips. */
  readonly iconOnly: true;
  readonly shorten?: undefined;
}

export type SegmentedControlProps<Value extends string> = ControlBase<Value> &
  (ControlWithNames | ControlWithIcons);

export function SegmentedControl<Value extends string>({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  name,
  required,
  size,
  fill,
  widths,
  shorten,
  iconOnly = false,
  disabled = false,
  wheelSideways = true,
  className,
  style,
}: SegmentedControlProps<Value>) {
  const row = useRef<HTMLDivElement>(null);
  useSidewaysWheel(row, wheelSideways);
  const { group } = useFormChoice({ value, defaultValue, onValueChange });
  const shortening = shorten === "never" ? undefined : shorten;
  return (
    <RadioGroup<Value | null>
      className={segmentedClass({ size, fill, className })}
      style={style}
      aria-label={label}
      {...group}
      name={name}
      required={required}
      disabled={disabled}
    >
      <div
        ref={row}
        className={segmentRowClass}
        data-widths={widths}
        data-shorten={shortening}
      >
        <SelectionIndicator key={shortening} />
        {options.map((option) => (
          <Radio.Root
            key={option.value}
            value={option.value}
            disabled={option.disabled}
            nativeButton
            render={<button type="button" />}
            aria-label={iconOnly ? option.label : undefined}
            className={segmentClass()}
          >
            {option.icon !== undefined && (
              <Icon
                icon={option.icon}
                size={segmentIconSize(size)}
                color={option.iconColor}
              />
            )}
            {iconOnly ? (
              option.short !== undefined &&
              typeof option.short !== "string" && (
                <Icon
                  icon={option.short}
                  size={segmentIconSize(size)}
                  color={option.iconColor}
                />
              )
            ) : (
              <SegmentName
                name={option.label}
                short={option.short}
                iconColor={option.iconColor}
                shorten={shorten}
                size={size}
              />
            )}
            {option.count === "loading" ? (
              <Skeleton width={8} height={8} line="var(--leading-label)" />
            ) : (
              option.count !== undefined && (
                <span className="ui-segmented__count ui-tabular">
                  {option.count}
                </span>
              )
            )}
          </Radio.Root>
        ))}
      </div>
    </RadioGroup>
  );
}
