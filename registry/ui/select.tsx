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
  /** Adds classes to its outermost element. */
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
  /** The options of a plain list. Write groups, several values and rows of your own as children instead. */
  readonly options: readonly SelectOption<Value>[];
  /** The name of the field, for a screen reader, where no label stands beside it. */
  readonly label: string;
  /** The value, where the app keeps it. Change it in `onValueChange`. */
  readonly value?: Value | undefined;
  /** The value it begins with; from then on it keeps it itself. */
  readonly defaultValue?: Value;
  /** Called with the value that was chosen, also when it is the one chosen already. */
  readonly onValueChange?: (value: Value) => void;
  /** The name under which the form sends the value. */
  readonly name?: string;
  /** Has to be filled in before the form can be sent. */
  readonly required?: boolean;
  /** What stands in the field while nothing is chosen. */
  readonly placeholder?: string;
  /** Makes the menu a table: what the figures are per, then the name of each figure. */
  readonly columns?: OptionColumnsProps;
  /** `regular` in a form, `large` for a field that leads a page, `small` and `compact` for bars and tables. */
  readonly size?: FieldSize;
  /** The side it opens on. Where it has no room there, it takes the other one. */
  readonly side?: OptionSide;
  /** The edge of the trigger it lines up with, or its middle. */
  readonly align?: OptionAlign;
  /** The distance to the trigger, in pixels. */
  readonly sideOffset?: number;
  /** Turns it off: it cannot be used and is drawn quieter. */
  readonly disabled?: boolean;
  /** Adds classes to its outermost element. */
  readonly className?: string;
  /** Inline styles for its outermost element. */
  readonly style?: CSSProperties;
  /** Adds classes to the menu. */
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
  /** `regular` in a form, `large` for a field that leads a page, `small` and `compact` for bars and tables. */
  readonly size?: FieldSize;
  /** Before the text, such as an icon. */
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
  /** The side it opens on. Where it has no room there, it takes the other one. */
  readonly side?: OptionSide;
  /** The edge of the trigger it lines up with, or its middle. */
  readonly align?: OptionAlign;
  /** The distance to the trigger, in pixels. */
  readonly sideOffset?: number;
  /** Makes the menu a table, in which each item brings one of its `cells` for every name. */
  readonly columns?: OptionColumnsProps;
  /** Where it is put in the page, such as a shadow root. Without it that is the end of the body. */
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
