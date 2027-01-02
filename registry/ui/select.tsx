"use client";

import { Select as BaseSelect } from "@base-ui/react/select";
import { ChevronDown, type LucideIcon } from "lucide-react";
import {
  type ComponentProps,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
  useRef,
} from "react";
import { Badge } from "./badge";
import { fieldTriggerClass, type FieldSize } from "./field-box";
import { Icon, type IconColor } from "./icon";
import {
  type OptionAlign,
  optionClass,
  OptionColumns,
  type OptionColumnsProps,
  type OptionFaceProps,
  optionPopupClass,
  OptionRow,
  OptionScroll,
  type OptionSide,
  plainText,
} from "./option-list";
import { classes } from "./part";
import {
  type PortalContainer,
  TriggerHost,
  usePopupSide,
  usePortalContainer,
  useTriggerRef,
} from "./portal-host";
import { useFormChoice, useFormValue } from "./use-form-value";

type Styled<Props> = Omit<Props, "className"> & {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
};

export interface SelectOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  readonly icon?: LucideIcon;
  // The colour of a maker or a product, which its icon has while the option is chosen.
  readonly iconColor?: IconColor;
  readonly tag?: string;
  readonly description?: string;
  readonly disabled?: boolean;
  // One figure for each of `columns`.
  readonly cells?: readonly string[];
}

export interface SelectFromOptionsProps<Value extends string> {
  /** Options for a flat list. Render groups, multi-column values, or custom rows as children instead. */
  readonly options: readonly SelectOption<Value>[];
  /** The accessible name of the select when no visible label is rendered. */
  readonly label: string;
  /** The controlled input value. Update it in `onValueChange`. */
  readonly value?: Value | undefined;
  /** The initial input value, when uncontrolled. */
  readonly defaultValue?: Value;
  /** Called with the selected value, including when reselecting the current value. */
  readonly onValueChange?: (value: Value) => void;
  /** The field name submitted with form data. */
  readonly name?: string;
  /** Requires a value before the form can be submitted. */
  readonly required?: boolean;
  /** Text shown in the field when nothing is selected. */
  readonly placeholder?: string;
  /** Formats the popup menu as a table, specifying the unit description followed by column headers. */
  readonly columns?: OptionColumnsProps;
  /**
   * Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and
   * tables.
   */
  readonly size?: FieldSize;
  /** Preferred side of the trigger to open on, flipping automatically when space is insufficient. */
  readonly side?: OptionSide;
  /** Alignment along the trigger edge, or centered. */
  readonly align?: OptionAlign;
  /** Gap between the trigger and popup, in pixels. */
  readonly sideOffset?: number;
  /** Disables interaction and renders it in a muted state. */
  readonly disabled?: boolean;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** Inline styles applied to the root element. */
  readonly style?: CSSProperties;
  /** CSS classes added to the popup menu. */
  readonly menuClassName?: string;
  readonly children?: undefined;
}

type RootProps<
  Value,
  Multiple extends boolean | undefined,
> = BaseSelect.Root.Props<Value, Multiple> & {
  readonly options?: undefined;
  readonly label?: undefined;
};

export type SelectProps<Value, Multiple extends boolean | undefined = false> =
  SelectFromOptionsProps<Value & string> | RootProps<Value, Multiple>;

export function Select<Value extends string>(
  props: SelectFromOptionsProps<Value>,
): ReactElement;
export function Select<Value, Multiple extends boolean | undefined = false>(
  props: RootProps<Value, Multiple>,
): ReactElement;
export function Select(props: SelectProps<string, boolean | undefined>) {
  return props.options === undefined ? (
    <SelectRoot {...props} />
  ) : (
    <SelectFromOptions {...props} />
  );
}

function SelectFromOptions<Value extends string>({
  label,
  value,
  defaultValue,
  options,
  onValueChange,
  name,
  required,
  placeholder,
  columns,
  size,
  side,
  align,
  sideOffset,
  disabled = false,
  className,
  style,
  menuClassName,
}: SelectFromOptionsProps<Value>) {
  const reported = useRef(false);
  const { chosen, group } = useFormChoice<Value, HTMLInputElement>({
    value,
    defaultValue,
    onValueChange,
  });
  const current = options.find((option) => option.value === chosen);
  return (
    <SelectRoot<Value>
      inputRef={group.ref}
      value={current?.value ?? null}
      name={name}
      required={required}
      disabled={disabled}
      onValueChange={(next) => {
        if (next === null) return;
        reported.current = true;
        group.onValueChange(next);
      }}
      onOpenChange={(open, { reason }) => {
        if (
          !open &&
          reason === "item-press" &&
          !reported.current &&
          current !== undefined
        )
          onValueChange?.(current.value);
        reported.current = false;
      }}
    >
      <SelectTrigger
        aria-label={label}
        size={size}
        className={className}
        style={style}
        disabled={disabled || options.length === 0}
      >
        <SelectValue>{current?.label ?? placeholder}</SelectValue>
      </SelectTrigger>
      <SelectContent
        aria-label={label}
        columns={columns}
        side={side}
        align={align}
        sideOffset={sideOffset}
        className={menuClassName}
      >
        {options.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            disabled={option.disabled}
            icon={option.icon}
            iconColor={option.iconColor}
            description={option.description}
            cells={option.cells}
            tag={
              option.tag === undefined ? undefined : (
                <Badge tone="neutral">{option.tag}</Badge>
              )
            }
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </SelectRoot>
  );
}

function SelectRoot<Value, Multiple extends boolean | undefined = false>({
  modal = false,
  value,
  defaultValue,
  onValueChange,
  inputRef,
  ...rest
}: RootProps<Value, Multiple>) {
  type Own = BaseSelect.Root.Props<Value, Multiple>;
  const [chosen, change, hold] = useFormValue(
    {
      value,
      defaultValue: (defaultValue ??
        (rest.multiple === true ? [] : null)) as Own["value"],
      onValueChange: onValueChange as
        | ((
            value: Own["value"],
            details: BaseSelect.Root.ChangeEventDetails,
          ) => void)
        | undefined,
    },
    inputRef,
  );
  return (
    <TriggerHost>
      <BaseSelect.Root
        modal={modal}
        inputRef={hold}
        value={chosen}
        onValueChange={change}
        {...rest}
      />
    </TriggerHost>
  );
}

export interface SelectTriggerProps extends Styled<
  ComponentProps<typeof BaseSelect.Trigger>
> {
  /**
   * Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and
   * tables.
   */
  readonly size?: FieldSize;
  /** Content placed before the input text, such as an icon. */
  readonly leading?: ReactNode;
}

export function SelectTrigger({
  size = "regular",
  leading,
  className,
  children,
  ref,
  ...rest
}: SelectTriggerProps) {
  return (
    <BaseSelect.Trigger
      ref={useTriggerRef(ref)}
      className={fieldTriggerClass(size, className)}
      {...rest}
    >
      {leading}
      {children}
      <BaseSelect.Icon className="ui-field-trigger__icon">
        <Icon icon={ChevronDown} />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  );
}

export type SelectValueProps = Styled<ComponentProps<typeof BaseSelect.Value>>;

export function SelectValue({ className, ...rest }: SelectValueProps) {
  return (
    <BaseSelect.Value
      className={classes("ui-field-trigger__value", className)}
      {...rest}
    />
  );
}

export interface SelectContentProps extends Styled<
  ComponentProps<typeof BaseSelect.Popup>
> {
  /** Preferred side of the trigger to open on, flipping automatically when space is insufficient. */
  readonly side?: OptionSide;
  /** Alignment along the trigger edge, or centered. */
  readonly align?: OptionAlign;
  /** Gap between the trigger and popup, in pixels. */
  readonly sideOffset?: number;
  /** Formats the popup menu as a table where each item renders one of its `cells` per column. */
  readonly columns?: OptionColumnsProps;
  /** The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`. */
  readonly container?: PortalContainer;
}

export function SelectContent({
  side = "bottom",
  align = "start",
  sideOffset = 6,
  columns,
  container,
  className,
  children,
  "aria-label": label,
  ...rest
}: SelectContentProps) {
  const [drawnOn, hold] = usePopupSide();
  return (
    <BaseSelect.Portal container={usePortalContainer(container)}>
      <BaseSelect.Positioner
        ref={hold}
        className={classes("ui-option-positioner", drawnOn)}
        positionMethod="fixed"
        alignItemWithTrigger={false}
        side={side}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={12}
      >
        <BaseSelect.Popup className={optionPopupClass(className)} {...rest}>
          <OptionScroll
            header={
              columns === undefined ? undefined : <OptionColumns {...columns} />
            }
          >
            <BaseSelect.List className="ui-option-list" aria-label={label}>
              {children}
            </BaseSelect.List>
          </OptionScroll>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
}

export interface SelectItemProps
  extends Styled<ComponentProps<typeof BaseSelect.Item>>, OptionFaceProps {}

export function SelectItem({
  icon,
  iconColor,
  tag,
  description,
  cells,
  className,
  children,
  ...rest
}: SelectItemProps) {
  return (
    <BaseSelect.Item className={optionClass(className)} {...rest}>
      <OptionRow
        icon={icon}
        iconColor={iconColor}
        tag={tag}
        description={description}
        cells={cells}
        text={plainText(children)}
        label={<BaseSelect.ItemText>{children}</BaseSelect.ItemText>}
      />
    </BaseSelect.Item>
  );
}

export type SelectGroupProps = Styled<ComponentProps<typeof BaseSelect.Group>>;

export function SelectGroup({ className, ...rest }: SelectGroupProps) {
  return (
    <BaseSelect.Group
      className={classes("ui-option-group", className)}
      {...rest}
    />
  );
}

export type SelectGroupLabelProps = Styled<
  ComponentProps<typeof BaseSelect.GroupLabel>
>;

export function SelectGroupLabel({
  className,
  ...rest
}: SelectGroupLabelProps) {
  return (
    <BaseSelect.GroupLabel
      className={classes("ui-option-group__label", className)}
      {...rest}
    />
  );
}

export function SelectSeparator({
  className,
  ...rest
}: Styled<ComponentProps<typeof BaseSelect.Separator>>) {
  return (
    <BaseSelect.Separator
      className={classes("ui-option-separator", className)}
      {...rest}
    />
  );
}
