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

type Styled<Props> = Omit<Props, "className"> & { readonly className?: string };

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
  // A plain list. Groups, several values and rows of your own are written as children instead. The `items` of Base UI
  // only name the values of such children.
  readonly options: readonly SelectOption<Value>[];
  readonly label: string;
  readonly value?: Value | undefined;
  readonly defaultValue?: Value;
  // Also told when the option already chosen is chosen again.
  readonly onValueChange?: (value: Value) => void;
  // The name in a form.
  readonly name?: string;
  readonly required?: boolean;
  readonly placeholder?: string;
  // With these the menu is a table: what the figures are per, then the name of each figure.
  readonly columns?: OptionColumnsProps;
  readonly size?: FieldSize;
  readonly side?: OptionSide;
  readonly align?: OptionAlign;
  readonly sideOffset?: number;
  readonly disabled?: boolean;
  readonly className?: string;
  readonly style?: CSSProperties;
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
  readonly size?: FieldSize;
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
  readonly side?: OptionSide;
  readonly align?: OptionAlign;
  readonly sideOffset?: number;
  // The menu becomes a table: each item brings one of its `cells` for every name.
  readonly columns?: OptionColumnsProps;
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
