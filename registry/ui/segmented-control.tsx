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
  readonly label: string;
  readonly options: readonly SegmentedOption<Value>[];
  readonly value?: Value | undefined;
  readonly defaultValue?: Value;
  readonly onValueChange?: (value: Value) => void;
  // The name in a form.
  readonly name?: string;
  readonly required?: boolean;
  readonly size?: SegmentedSize;
  // Takes the whole width instead of what the labels need.
  readonly fill?: boolean;
  // Each item as wide as its own name instead of the widest: for names of clearly unequal length.
  readonly widths?: SegmentWidths;
  readonly disabled?: boolean;
  // An ordinary wheel, which only goes up and down, moves the row where it is wider than its room.
  readonly wheelSideways?: boolean;
  readonly className?: string;
  readonly style?: CSSProperties;
}

interface ControlWithNames {
  readonly iconOnly?: false;
  // Which options stand there in their short form until they are pointed at or have the focus: all of them once
  // there is no room for the names, all but the chosen one, or all.
  readonly shorten?: SegmentShortening;
}

interface ControlWithIcons {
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
