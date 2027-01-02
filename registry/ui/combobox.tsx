"use client";

import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { ChevronDown, Plus, Search, X } from "lucide-react";
import {
  type ClipboardEvent,
  type ComponentProps,
  createContext,
  type ReactNode,
  use,
  useMemo,
  useRef,
  useState,
} from "react";
import { Chip } from "./chip";
import { ChipRemove } from "./chip-remove";
import {
  FieldBox,
  fieldIconSize,
  type FieldSize,
  fieldTriggerClass,
} from "./field-box";
import { Icon } from "./icon";
import {
  type OptionAlign,
  optionClass,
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
import { pressClass } from "./press";
import { hasSeveral, takeEntries } from "./typed-entries";
import { useUiText } from "./ui-text";
import { useFormValue } from "./use-form-value";
import "./combobox.css";

type Styled<Props> = Omit<Props, "className"> & {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
};

const texts = {
  ja: {
    add: "追加",
    clear: "選択を解除",
    open: "候補を開く",
    empty: "該当なし",
  },
  zh: {
    add: "添加",
    clear: "清除选择",
    open: "展开选项",
    empty: "找不到符合条件的选项",
  },
  "zh-Hant": {
    add: "新增",
    clear: "清除選擇",
    open: "展開選項",
    empty: "找不到符合條件的選項",
  },
  ko: {
    add: "추가",
    clear: "선택 해제",
    open: "목록 열기",
    empty: "일치하는 항목 없음",
  },
  fr: {
    add: "Ajouter",
    clear: "Effacer la sélection",
    open: "Afficher les options",
    empty: "Aucun résultat",
  },
  en: {
    add: "Add",
    clear: "Clear selection",
    open: "Show options",
    empty: "No matches",
  },
};

export type ComboboxProps<
  Value,
  Multiple extends boolean | undefined = false,
  Item = Value,
> = BaseCombobox.Root.Props<Value, Multiple, Item> & {
  /**
   * Converts custom typed input not in the list into a value, or returns `undefined` to reject it; commas commit
   * entries in `multiple` mode.
   */
  readonly create?: (typed: string) => Value | undefined;
};

interface Creation {
  readonly value: unknown;
  // How long the text in the field is, which takes a line of its own where it has no room beside the chips.
  readonly letters: number;
  readonly onPaste: (event: ClipboardEvent<HTMLInputElement>) => void;
}

const CreationContext = createContext<Creation | undefined>(undefined);

export function Combobox<
  Value,
  Multiple extends boolean | undefined = false,
  Item = Value,
>({
  autoHighlight = true,
  create,
  value,
  defaultValue,
  onValueChange,
  inputRef,
  ...rest
}: ComboboxProps<Value, Multiple, Item>) {
  type Own = BaseCombobox.Root.Props<Value, Multiple, Item>;
  const [chosen, change, hold] = useFormValue(
    {
      value,
      defaultValue: (defaultValue ??
        (rest.multiple === true ? [] : null)) as Own["value"],
      onValueChange: onValueChange as
        | ((
            value: Own["value"],
            details: BaseCombobox.Root.ChangeEventDetails,
          ) => void)
        | undefined,
    },
    inputRef,
  );
  const held = {
    ...rest,
    autoHighlight,
    inputRef: hold,
    value: chosen,
    onValueChange: change as Own["onValueChange"],
  };
  return (
    <TriggerHost>
      {create === undefined ? (
        <BaseCombobox.Root {...held} />
      ) : (
        <CreatingRoot
          {...(held as BaseCombobox.Root.Props<unknown, boolean>)}
          create={create}
        />
      )}
    </TriggerHost>
  );
}

const textOf = (value: unknown) =>
  typeof value === "string" || typeof value === "number" ? String(value) : "";

const labelOf = (value: unknown): string => {
  if (typeof value !== "object" || value === null) return textOf(value);
  const { label, value: own } = value as { label?: unknown; value?: unknown };
  return textOf(label ?? own);
};

const nothing: readonly unknown[] = [];

const inOneCase = (text: string) => text.trim().toLocaleLowerCase();

function CreatingRoot({
  create,
  items,
  value,
  onValueChange,
  inputValue,
  defaultInputValue = "",
  onInputValueChange,
  onOpenChange,
  itemToStringLabel = labelOf,
  isItemEqualToValue = Object.is,
  multiple = false,
  children,
  ...rest
}: BaseCombobox.Root.Props<unknown, boolean> & {
  readonly create: (typed: string) => unknown;
}) {
  const [ownText, setOwnText] = useState(String(defaultInputValue));
  const typed = inputValue === undefined ? ownText : String(inputValue);
  const pasted = useRef<string>(undefined);
  const known = (items ?? nothing) as readonly unknown[];
  const chosen = Array.isArray(value) ? (value as readonly unknown[]) : [];

  const isSame = (one: unknown, other: unknown) =>
    isItemEqualToValue(one, other) ||
    inOneCase(itemToStringLabel(one)) === inOneCase(itemToStringLabel(other));
  const find = (entry: string, among: readonly unknown[]) =>
    among.find(
      (item) => inOneCase(itemToStringLabel(item)) === inOneCase(entry),
    );
  const entry = typed.trim();
  // One value for one text, however often the field is drawn.
  const [made, setMade] = useState<{ entry: string; value: unknown }>({
    entry: "",
    value: undefined,
  });
  if (made.entry !== entry)
    setMade({ entry, value: entry === "" ? undefined : create(entry) });
  const isKnown = [known, chosen].some((all) => find(entry, all) !== undefined);
  const created = isKnown || made.entry !== entry ? undefined : made.value;
  const offered = useMemo(
    () => (created === undefined ? known : [...known, created]),
    [known, created],
  );

  type Details = Parameters<NonNullable<typeof onValueChange>>[1];
  const changeText = (next: string, details: Details) => {
    onInputValueChange?.(next, details);
    setOwnText(next);
  };
  // Takes what is known or can be made, and says what is left.
  const take = (text: string, details: Details): string => {
    const { values, left } = takeEntries(
      text,
      chosen,
      (each) => find(each, known) ?? create(each),
      isSame,
    );
    if (values.length > chosen.length) onValueChange?.(values, details);
    return left;
  };

  const creation = {
    value: created,
    letters: typed.length,
    onPaste: ({
      clipboardData,
      currentTarget,
    }: ClipboardEvent<HTMLInputElement>) => {
      const { selectionStart, selectionEnd, value: before } = currentTarget;
      // A field of one line loses the ends of the lines, so they are read here.
      pasted.current =
        before.slice(0, selectionStart ?? before.length) +
        clipboardData.getData("text/plain") +
        before.slice(selectionEnd ?? before.length);
    },
  };
  return (
    <CreationContext value={creation}>
      <BaseCombobox.Root
        {...rest}
        multiple={multiple}
        items={offered}
        value={value}
        onValueChange={onValueChange}
        inputValue={typed}
        onInputValueChange={(next, details) => {
          const text = pasted.current ?? next;
          pasted.current = undefined;
          changeText(
            multiple && details.reason === "input-change" && hasSeveral(text)
              ? take(text, details)
              : next,
            details,
          );
        }}
        onOpenChange={(open, details) => {
          onOpenChange?.(open, details);
          // Whoever goes on to the next field has finished the entry.
          if (
            !open &&
            multiple &&
            created !== undefined &&
            (details.reason === "focus-out" ||
              details.reason === "outside-press")
          )
            take(typed, details);
        }}
        itemToStringLabel={itemToStringLabel}
        isItemEqualToValue={isItemEqualToValue}
      >
        {children}
      </BaseCombobox.Root>
    </CreationContext>
  );
}

export const ComboboxValue = BaseCombobox.Value;
export const ComboboxCollection = BaseCombobox.Collection;
export const useComboboxFilter = BaseCombobox.useFilter;

export interface ComboboxInputProps extends Omit<
  ComponentProps<typeof BaseCombobox.Input>,
  "size" | "className" | "style"
> {
  /**
   * Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and
   * tables.
   */
  readonly size?: FieldSize;
  /** Content placed before the input text, such as an icon. */
  readonly leading?: ReactNode;
  /** Shows a button to clear the current selection. */
  readonly clearable?: boolean;
  /** Overrides the default label of the clear button. */
  readonly clearLabel?: string;
  /** Overrides the default label of the button that opens the popup. */
  readonly openLabel?: string;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** Inline styles applied to the root element. */
  readonly style?: React.CSSProperties;
}

export function ComboboxInput({
  size = "regular",
  leading,
  clearable = true,
  clearLabel,
  openLabel,
  className,
  style,
  ref,
  ...rest
}: ComboboxInputProps) {
  const text = useUiText(texts, { clear: clearLabel, open: openLabel });
  return (
    <BaseCombobox.InputGroup
      className={classes("ui-combobox", className)}
      style={style}
      render={
        <FieldBox
          size={size}
          leading={leading}
          trailing={
            <>
              {clearable && (
                <BaseCombobox.Clear
                  keepMounted
                  className={`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ${pressClass}`}
                  aria-label={text.clear}
                >
                  <Icon icon={X} size={fieldIconSize[size]} />
                </BaseCombobox.Clear>
              )}
              <BaseCombobox.Trigger
                className={`ui-combobox__button ui-field-box__plate ui-hover-fade ${pressClass}`}
                aria-label={text.open}
              >
                <Icon icon={ChevronDown} size={fieldIconSize[size]} />
              </BaseCombobox.Trigger>
            </>
          }
        />
      }
    >
      <BaseCombobox.Input
        ref={useTriggerRef(ref)}
        className="ui-field-box__control"
        {...rest}
      />
    </BaseCombobox.InputGroup>
  );
}

export interface ComboboxChipsProps<Value> extends Omit<
  ComponentProps<typeof BaseCombobox.Input>,
  "size" | "className" | "style" | "children"
> {
  /** Render function receiving the selected values and returning a `ComboboxChip` for each. */
  readonly children: (values: readonly Value[]) => ReactNode;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** Inline styles applied to the root element. */
  readonly style?: React.CSSProperties;
}

export function ComboboxChips<Value>({
  children,
  placeholder,
  className,
  style,
  onPaste,
  ref,
  ...rest
}: ComboboxChipsProps<Value>) {
  const input = useTriggerRef(ref);
  const creation = use(CreationContext);
  return (
    <BaseCombobox.InputGroup
      className={classes("ui-combobox-chips", className)}
      style={style}
      render={<FieldBox size="large" />}
    >
      <BaseCombobox.Chips className="ui-combobox-chips__row">
        <BaseCombobox.Value>
          {(values: readonly Value[]) => (
            <>
              {children(values)}
              <BaseCombobox.Input
                ref={input}
                className="ui-field-box__control ui-combobox-chips__input"
                placeholder={values.length === 0 ? placeholder : undefined}
                style={
                  creation && {
                    flexBasis: `max(96px, ${creation.letters + 1}ch)`,
                  }
                }
                {...rest}
                onPaste={(event) => {
                  onPaste?.(event);
                  if (!event.defaultPrevented) creation?.onPaste(event);
                }}
              />
            </>
          )}
        </BaseCombobox.Value>
      </BaseCombobox.Chips>
    </BaseCombobox.InputGroup>
  );
}

export interface ComboboxChipProps extends Styled<
  ComponentProps<typeof BaseCombobox.Chip>
> {
  /** Overrides the default label of the remove chip button. */
  readonly removeLabel?: string;
}

export function ComboboxChip({
  removeLabel,
  className,
  children,
  ...rest
}: ComboboxChipProps) {
  const remove = (
    <BaseCombobox.ChipRemove render={<ChipRemove label={removeLabel} />} />
  );
  return (
    <BaseCombobox.Chip
      className={classes("ui-combobox-chip ui-holder ui-chrome", className)}
      render={<Chip trailing={remove}>{children}</Chip>}
      {...rest}
    />
  );
}

export interface ComboboxTriggerProps extends Styled<
  ComponentProps<typeof BaseCombobox.Trigger>
> {
  /**
   * Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and
   * tables.
   */
  readonly size?: FieldSize;
  /** Content placed before the input text, such as an icon. */
  readonly leading?: ReactNode;
}

// The combobox as a select, whose search field is in the panel (`ComboboxContent` with `search`).
export function ComboboxTrigger({
  size = "regular",
  leading,
  className,
  children,
  ref,
  ...rest
}: ComboboxTriggerProps) {
  return (
    <BaseCombobox.Trigger
      ref={useTriggerRef(ref)}
      className={fieldTriggerClass(size, className)}
      {...rest}
    >
      {leading}
      <span className="ui-field-trigger__value">{children}</span>
      <Icon icon={ChevronDown} className="ui-field-trigger__icon" />
    </BaseCombobox.Trigger>
  );
}

export interface ComboboxContentProps extends Styled<
  Omit<ComponentProps<typeof BaseCombobox.Popup>, "children">
> {
  /** Option elements, or a render function returning a `ComboboxItem` for each item. */
  readonly children: ComponentProps<typeof BaseCombobox.List>["children"];
  /** Preferred side of the trigger to open on, flipping automatically when space is insufficient. */
  readonly side?: OptionSide;
  /** Alignment along the trigger edge, or centered. */
  readonly align?: OptionAlign;
  /** Gap between the trigger and popup, in pixels. */
  readonly sideOffset?: number;
  /** Renders a filter input at the top of the popup using this string as its placeholder. */
  readonly search?: string;
  /** Content displayed when no options match; pass an empty string to suppress the popup for free-solo input. */
  readonly empty?: ReactNode;
  /** Sticky footer below the scrolling options, such as a button to create a new entry. */
  readonly footer?: ReactNode;
  /** The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`. */
  readonly container?: PortalContainer;
}

export function ComboboxContent({
  side = "bottom",
  align = "start",
  sideOffset = 6,
  search,
  empty,
  footer,
  container,
  className,
  children,
  ...rest
}: ComboboxContentProps) {
  const text = useUiText(texts);
  const [drawnOn, hold] = usePopupSide();
  return (
    <BaseCombobox.Portal container={usePortalContainer(container)}>
      <BaseCombobox.Positioner
        ref={hold}
        className={classes("ui-option-positioner", drawnOn)}
        positionMethod="fixed"
        side={side}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={12}
      >
        <BaseCombobox.Popup className={optionPopupClass(className)} {...rest}>
          {search !== undefined && (
            <FieldBox
              className="ui-combobox-search"
              leading={<Icon icon={Search} />}
            >
              <BaseCombobox.Input
                className="ui-field-box__control"
                placeholder={search}
                aria-label={search}
              />
            </FieldBox>
          )}
          <BaseCombobox.Empty className="ui-combobox-empty">
            {empty ?? text.empty}
          </BaseCombobox.Empty>
          <OptionScroll>
            <BaseCombobox.List className="ui-option-list">
              {children}
            </BaseCombobox.List>
          </OptionScroll>
          {footer !== undefined && (
            <div className="ui-combobox-footer">{footer}</div>
          )}
        </BaseCombobox.Popup>
      </BaseCombobox.Positioner>
    </BaseCombobox.Portal>
  );
}

export interface ComboboxItemProps
  extends
    Styled<ComponentProps<typeof BaseCombobox.Item>>,
    Omit<OptionFaceProps, "cells"> {}

export function ComboboxItem({
  icon,
  iconColor,
  tag,
  description,
  className,
  children,
  ...rest
}: ComboboxItemProps) {
  const text = useUiText(texts);
  const created = use(CreationContext)?.value;
  const isCreated = created !== undefined && created === rest.value;
  return (
    <BaseCombobox.Item className={optionClass(className)} {...rest}>
      {isCreated && <span className="ui-spoken">{text.add}</span>}
      <OptionRow
        icon={isCreated ? Plus : icon}
        iconColor={iconColor}
        tag={tag}
        description={description}
        text={plainText(children)}
        label={children}
      />
    </BaseCombobox.Item>
  );
}

export function ComboboxGroup({
  className,
  ...rest
}: Styled<ComponentProps<typeof BaseCombobox.Group>>) {
  return (
    <BaseCombobox.Group
      className={classes("ui-option-group", className)}
      {...rest}
    />
  );
}

export function ComboboxGroupLabel({
  className,
  ...rest
}: Styled<ComponentProps<typeof BaseCombobox.GroupLabel>>) {
  return (
    <BaseCombobox.GroupLabel
      className={classes("ui-option-group__label", className)}
      {...rest}
    />
  );
}
