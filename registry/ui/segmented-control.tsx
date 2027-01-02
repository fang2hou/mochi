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
  /** The accessible name describing the selection. */
  readonly label: string;
  /** The ordered options, each with a `value`, a `label`, and an optional icon or short label. */
  readonly options: readonly SegmentedOption<Value>[];
  /** The controlled input value. Update it in `onValueChange`. */
  readonly value?: Value | undefined;
  /** The initial input value, when uncontrolled. */
  readonly defaultValue?: Value;
  /** Called with the next value whenever the selection changes. */
  readonly onValueChange?: (value: Value) => void;
  /** The field name submitted with form data. */
  readonly name?: string;
  /** Requires a value before the form can be submitted. */
  readonly required?: boolean;
  /** Use `regular` in most layouts, `large` for top-level page navigation, or `compact` in toolbars and panels. */
  readonly size?: SegmentedSize;
  /** Expands the control to fill the available width rather than sizing to its labels. */
  readonly fill?: boolean;
  /**
   * Column sizing mode: `equal` matches every item to the widest one, while `own` sizes each item to its label. Use
   * `own` when label lengths vary widely.
   */
  readonly widths?: SegmentWidths;
  /** Disables interaction and renders it in a muted state. */
  readonly disabled?: boolean;
  /** Maps vertical mouse wheel movement to horizontal scrolling. */
  readonly wheelSideways?: boolean;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** Inline styles applied to the root element. */
  readonly style?: CSSProperties;
}

interface ControlWithNames {
  readonly iconOnly?: false;
  /**
   * Controls which labels collapse to their short form until hovered: `auto` when space runs out, `others` for
   * unselected items, or `all`.
   */
  readonly shorten?: SegmentShortening;
}

interface ControlWithIcons {
  /** Displays only the icons while keeping labels accessible to screen readers and visible in tooltips. */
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
