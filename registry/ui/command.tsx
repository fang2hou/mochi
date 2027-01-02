"use client";

import { Autocomplete } from "@base-ui/react/autocomplete";
import { ArrowLeft, ChevronRight, type LucideIcon, Search } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
  use,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { IconButton } from "./button";
import { ContentTransition } from "./content-transition";
import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  type DialogProps,
  DialogTitle,
} from "./dialog";
import { Icon } from "./icon";
import { isComposing } from "./is-composing";
import { Shortcut } from "./kbd";
import {
  optionClass,
  OptionIcon,
  OptionScroll,
  plainText,
} from "./option-list";
import { classes } from "./part";
import { pressClass } from "./press";
import { useRemembered } from "./remembered";
import { Skeleton } from "./skeleton";
import { SkeletonGroup } from "./skeleton-shape";
import { matchesText } from "./text-match";
import { type UiTexts, useUiText } from "./ui-text";
import { useJoinedRef } from "./use-joined-ref";
import "./command.css";

type Styled<Props> = Omit<Props, "className"> & {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
};

const texts: UiTexts<
  "label" | "placeholder" | "empty" | "back" | "results" | "loading"
> = {
  ja: {
    label: "コマンドパレット",
    placeholder: "コマンドを検索",
    empty: "一致する項目がありません",
    back: "戻る",
    results: "検索結果",
    loading: "検索中",
  },
  zh: {
    label: "命令面板",
    placeholder: "搜索命令",
    empty: "找不到符合条件的结果",
    back: "返回",
    results: "搜索结果",
    loading: "正在搜索",
  },
  "zh-Hant": {
    label: "指令面板",
    placeholder: "搜尋指令",
    empty: "找不到符合的項目",
    back: "返回",
    results: "搜尋結果",
    loading: "搜尋中",
  },
  ko: {
    label: "명령 팔레트",
    placeholder: "명령 검색",
    empty: "일치하는 항목 없음",
    back: "뒤로",
    results: "검색 결과",
    loading: "검색 중",
  },
  fr: {
    label: "Palette de commandes",
    placeholder: "Rechercher une commande",
    empty: "Aucun résultat",
    back: "Retour",
    results: "Résultats",
    loading: "Recherche en cours",
  },
  en: {
    label: "Command palette",
    placeholder: "Search commands",
    empty: "No matches",
    back: "Back",
    results: "Results",
    loading: "Searching",
  },
};

interface OpenPage {
  readonly name: string;
  readonly title: string | undefined;
}

interface CommandState {
  readonly label: string;
  readonly query: string;
  // What the rows are measured by. While an input method has nothing that fits yet, it is the last thing that did.
  readonly search: string;
  readonly shouldFilter: boolean;
  readonly page: OpenPage | undefined;
  readonly list: RefObject<HTMLDivElement | null>;
  readonly field: RefObject<HTMLInputElement | null>;
  readonly compose: (text: string | undefined) => void;
  readonly change: (query: string) => void;
  readonly open: (page: OpenPage) => void;
  readonly back: () => void;
}

const CommandContext = createContext<CommandState | undefined>(undefined);
// The page a row was drawn for; on its way out it is no longer the one that is open.
const DrawnPageContext = createContext<string | undefined>(undefined);
const RowPageContext = createContext<string | undefined>(undefined);
// Only in a `CommandDialog`.
const CloseContext = createContext<(() => void) | undefined>(undefined);

const useCommand = () => {
  const command = use(CommandContext);
  if (command === undefined)
    throw new Error("The parts of a command palette stand in a Command.");
  return command;
};

const rowSelector = ".ui-command__item:not([data-left])";

export interface CommandProps extends Omit<
  ComponentProps<"div">,
  "defaultValue"
> {
  /** The controlled search query. */
  readonly value?: string;
  /** The initial search query, when uncontrolled. */
  readonly defaultValue?: string;
  /** Called with the next value whenever the selection changes. */
  readonly onValueChange?: (value: string) => void;
  /** Filters items client-side against the query. Set to `false` when filtering on the server. */
  readonly shouldFilter?: boolean;
  /** Overrides the default accessible name. */
  readonly label?: string;
}

export function Command({
  value,
  defaultValue = "",
  onValueChange,
  shouldFilter = true,
  label,
  className,
  children,
  ...rest
}: CommandProps) {
  const text = useUiText(texts, { label });
  const [own, setOwn] = useState(defaultValue);
  const [draft, setDraft] = useState<string>();
  const [fitting, setFitting] = useState<string>();
  const [pages, setPages] = useState<readonly OpenPage[]>([]);
  const list = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const lastFit = useRef("");
  const query = value ?? own;
  const wanted = draft ?? query;
  const search = draft === undefined ? query : (fitting ?? draft);

  const change = useCallback(
    (next: string) => {
      setOwn(next);
      onValueChange?.(next);
    },
    [onValueChange],
  );

  useLayoutEffect(() => {
    const hasRows = list.current?.querySelector(rowSelector) !== null;
    if (hasRows) lastFit.current = search;
    else if (draft !== undefined && search !== lastFit.current)
      setFitting(lastFit.current);
  }, [search, draft]);

  const state = useMemo<CommandState>(
    () => ({
      label: text.label,
      query,
      search,
      shouldFilter,
      page: pages.at(-1),
      list,
      field,
      compose: (next) => {
        setDraft(next);
        setFitting(undefined);
      },
      change,
      open: (page) => {
        setPages((now) => [...now, page]);
        change("");
      },
      back: () => {
        setPages((now) => now.slice(0, -1));
        change("");
      },
    }),
    [text.label, query, search, shouldFilter, pages, change],
  );

  return (
    <CommandContext value={state}>
      <Autocomplete.Root
        inline
        open
        mode="none"
        autoHighlight="always"
        keepHighlight
        value={query}
        onValueChange={(next, { reason }) => {
          if (reason === "input-change" || reason === "input-clear")
            change(next);
        }}
      >
        <div
          className={classes("ui-command ui-lined ui-chrome", className)}
          data-searching={wanted.trim() !== "" || undefined}
          {...rest}
        >
          {children}
        </div>
      </Autocomplete.Root>
    </CommandContext>
  );
}

export interface CommandInputProps extends Styled<
  ComponentProps<typeof Autocomplete.Input>
> {
  /** Overrides the default label of the button that returns to the previous page. */
  readonly backLabel?: string;
}

// Escape empties it, then goes back a page, and only then is left to the dialog around it.
export function CommandInput({
  backLabel,
  placeholder,
  className,
  onKeyDown,
  onInput,
  onCompositionEnd,
  ref,
  ...rest
}: CommandInputProps) {
  const text = useUiText(texts, { back: backLabel });
  const { label, query, page, field, compose, change, back } = useCommand();
  const isInDialog = use(CloseContext) !== undefined;
  const hint = page?.title ?? placeholder ?? text.placeholder;
  const press = (
    event: KeyboardEvent<HTMLInputElement> & {
      readonly preventBaseUIHandler?: () => void;
    },
  ) => {
    if (isComposing(event)) return;
    const isEmpty = query === "";
    const isBack =
      page !== undefined &&
      isEmpty &&
      (event.key === "Backspace" || event.key === "Escape");
    const isClear = event.key === "Escape" && !isEmpty;
    // A space on the empty line would run the first command.
    const isSpace = event.key === " " && isEmpty;
    if (event.key === "Escape") event.preventBaseUIHandler?.();
    if (!isBack && !isClear && !isSpace) return;
    event.preventDefault();
    event.stopPropagation();
    event.preventBaseUIHandler?.();
    if (isBack) back();
    if (isClear) change("");
  };
  return (
    <div className="ui-command__head" data-page={page && ""}>
      <span className="ui-command__lead">
        <Icon icon={Search} size={20} />
        <IconButton
          label={text.back}
          tone="plain"
          size="compact"
          tooltip={false}
          inert={page === undefined}
          onClick={() => {
            back();
            field.current?.focus();
          }}
        >
          <Icon icon={ArrowLeft} />
        </IconButton>
      </span>
      <Autocomplete.Input
        aria-label={page?.title ?? label}
        placeholder={hint}
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="go"
        {...rest}
        ref={useJoinedRef(field, ref)}
        className={classes("ui-command__input", className)}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (!event.defaultPrevented) press(event);
        }}
        onInput={(event) => {
          onInput?.(event);
          if (event.nativeEvent.isComposing) compose(event.currentTarget.value);
        }}
        onCompositionEnd={(event) => {
          onCompositionEnd?.(event);
          compose(undefined);
        }}
      />
      {isInDialog && <DialogCloseButton className="ui-command__close" />}
    </div>
  );
}

export interface CommandListProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  /** Groups, items, nested pages, and a `CommandEmpty` fallback for zero matches. */
  readonly children: ReactNode;
  /** Marks results as loading, displaying skeleton rows if fetching takes more than a moment. */
  readonly loading?: boolean;
  /** Overrides the default accessible name. */
  readonly label?: string;
}

const skeletonWidths = ["46%", "62%", "38%", "54%", "42%", "58%"] as const;

// As high as ever, whatever is found, so nothing below the line one types in moves.
export function CommandList({
  children,
  loading = false,
  label,
  className,
  ...rest
}: CommandListProps) {
  const text = useUiText(texts, { results: label });
  const { list, search, page } = useCommand();
  useLayoutEffect(() => {
    const view = list.current?.closest(".ui-scroll-area__viewport");
    if (view) view.scrollTop = 0;
  }, [list, search, page]);
  return (
    <div className={classes("ui-command__body", className)} {...rest}>
      <OptionScroll>
        <Autocomplete.List
          ref={list}
          className="ui-command__list"
          aria-label={text.results}
        >
          <ContentTransition
            value={page?.name ?? ""}
            loading={loading}
            animateHeight={false}
            skeleton={
              <SkeletonGroup label={text.loading}>
                {skeletonWidths.map((width) => (
                  <div key={width} className="ui-command__waiting">
                    <Skeleton width={16} height={16} radius="tag" />
                    <Skeleton height={12} width={width} />
                  </div>
                ))}
              </SkeletonGroup>
            }
          >
            <DrawnPageContext value={page?.name}>
              <div className="ui-command__rows">{children}</div>
            </DrawnPageContext>
          </ContentTransition>
        </Autocomplete.List>
      </OptionScroll>
    </div>
  );
}

// Whether a row or a heading of this place belongs to the page that is drawn.
const useIsHere = () => use(RowPageContext) === use(DrawnPageContext);

export type CommandEmptyProps = ComponentProps<"div">;

// Stands in the list and is seen when nothing in it fits.
export function CommandEmpty({
  className,
  children,
  ...rest
}: CommandEmptyProps) {
  const text = useUiText(texts);
  return (
    <div
      role="status"
      className={classes("ui-command__empty", className)}
      {...rest}
    >
      {children ?? text.empty}
    </div>
  );
}

export interface CommandPageProps {
  /** Unique page identifier referenced by an item's `page` prop. */
  readonly name: string;
  /** Items and groups rendered when this nested page is active. */
  readonly children: ReactNode;
}

// The rows behind an item whose `page` has this name.
export function CommandPage({ name, children }: CommandPageProps) {
  return use(DrawnPageContext) === name ? (
    <RowPageContext value={name}>{children}</RowPageContext>
  ) : null;
}

export interface CommandGroupProps extends Styled<
  Omit<ComponentProps<typeof Autocomplete.Group>, "items">
> {
  /** Section heading displayed above the group's items. */
  readonly heading?: ReactNode;
  /** Hides the group once a search query is entered. Use it for recent items. */
  readonly hideOnSearch?: boolean;
}

export function CommandGroup({
  heading,
  hideOnSearch = false,
  className,
  children,
  ...rest
}: CommandGroupProps) {
  const isHere = useIsHere();
  const { search } = useCommand();
  if (!isHere || (hideOnSearch && search.trim() !== "")) return null;
  return (
    <Autocomplete.Group
      className={classes("ui-option-group ui-command__group", className)}
      {...rest}
    >
      {heading !== undefined && (
        <Autocomplete.GroupLabel className="ui-option-group__label">
          {heading}
        </Autocomplete.GroupLabel>
      )}
      {children}
    </Autocomplete.Group>
  );
}

export function CommandSeparator({
  className,
  ...rest
}: ComponentProps<"div">) {
  const { search } = useCommand();
  if (!useIsHere() || search.trim() !== "") return null;
  return (
    <div
      aria-hidden
      className={classes("ui-option-separator", className)}
      {...rest}
    />
  );
}

export interface CommandItemProps extends Omit<
  Styled<ComponentProps<typeof Autocomplete.Item>>,
  "value" | "onSelect" | "onClick"
> {
  /** Searchable text value used when the item's children are non-text elements. */
  readonly value?: string;
  /** Additional search terms that match this item. */
  readonly keywords?: readonly string[];
  /** Called when the item is clicked or activated with Enter. */
  readonly onSelect?: () => void;
  /** Target `CommandPage` identifier opened when this item is selected. */
  readonly page?: string;
  /** Closes the enclosing dialog upon selection. Defaults to `true` unless the item navigates to a `page`. */
  readonly closeOnSelect?: boolean;
  /** Icon displayed before the item label. */
  readonly icon?: LucideIcon;
  /** Muted secondary text shown below the label. */
  readonly description?: ReactNode;
  /** Keyboard shortcut keys displayed at the end of the row, formatted like `Shortcut`. */
  readonly shortcut?: readonly string[];
}

export function CommandItem({
  value,
  keywords = [],
  onSelect,
  page,
  closeOnSelect = page === undefined,
  icon,
  description,
  shortcut,
  className,
  children,
  ...rest
}: CommandItemProps) {
  const command = useCommand();
  const close = use(CloseContext);
  const isHere = useIsHere();
  const isLeft = use(DrawnPageContext) !== command.page?.name;
  const name = value ?? plainText(children);
  const isFound =
    !command.shouldFilter ||
    matchesText(command.search, [name ?? "", ...keywords]);
  if (!isHere || (!isFound && !isLeft)) return null;
  const face = (
    <>
      {icon !== undefined && (
        <OptionIcon
          icon={icon}
          isBesideLines={description !== undefined}
          className="ui-command__icon"
        />
      )}
      <span className="ui-option__text ui-ink-box">
        <span className="ui-command__name">{children}</span>
        {description !== undefined && (
          <span className="ui-option__description">{description}</span>
        )}
      </span>
      {shortcut !== undefined && <Shortcut keys={shortcut} />}
      {page !== undefined && (
        <Icon icon={ChevronRight} className="ui-command__more" />
      )}
    </>
  );
  const look = optionClass(classes(pressClass, "ui-command__item", className));
  // On its way out it is only a picture, and the arrow keys go over the rows that come.
  if (isLeft)
    return (
      <div className={look} data-left>
        {face}
      </div>
    );
  return (
    <Autocomplete.Item
      className={look}
      value={name}
      {...rest}
      onClick={() => {
        onSelect?.();
        if (page !== undefined) command.open({ name: page, title: name });
        if (closeOnSelect) close?.();
      }}
    >
      {face}
    </Autocomplete.Item>
  );
}

// Keys at the end of a row, for a row that lays itself out.
export const CommandShortcut = Shortcut;

export interface CommandDialogProps extends Omit<
  DialogProps,
  "children" | "onOpenChange"
> {
  /** Called with the next open state when the dialog opens or closes. */
  readonly onOpenChange?: (open: boolean) => void;
  /**
   * Key combined with ⌘ on Apple platforms or Ctrl elsewhere to toggle the dialog; pair with a visible trigger button
   * for touch devices.
   */
  readonly hotkey?: string;
  /** Overrides the default accessible name. */
  readonly label?: string;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** The `Command` palette rendered inside the dialog. */
  readonly children: ReactNode;
}

const isHotkey = (event: globalThis.KeyboardEvent, key: string) => {
  const isApple = /mac|iphone|ipad/i.test(navigator.userAgent);
  const [held, other] = isApple
    ? [event.metaKey, event.ctrlKey]
    : [event.ctrlKey, event.metaKey];
  return (
    held &&
    !other &&
    !event.altKey &&
    !event.shiftKey &&
    event.key.toLowerCase() === key.toLowerCase()
  );
};

// The keyboard of a screen lies over the page, which learns of it from the visual viewport alone.
function followKeyboard(popup: HTMLElement | null) {
  const view = popup?.ownerDocument.defaultView;
  const seen = view?.visualViewport;
  if (!popup || !seen) return undefined;
  const follow = () => {
    // Enlarged by two fingers the page shows a part of itself, and nothing lies over it.
    const isEnlarged = seen.scale > 1.01;
    const room = Math.max(
      popup.ownerDocument.documentElement.clientHeight,
      popup.offsetTop + popup.offsetHeight,
    );
    const above = isEnlarged ? 0 : seen.offsetTop;
    const below = isEnlarged ? 0 : Math.max(0, room - above - seen.height);
    popup.style.setProperty("--command-hidden-above", `${above}px`);
    popup.style.setProperty("--command-hidden-below", `${below}px`);
  };
  follow();
  seen.addEventListener("resize", follow);
  seen.addEventListener("scroll", follow);
  return () => {
    seen.removeEventListener("resize", follow);
    seen.removeEventListener("scroll", follow);
  };
}

export function CommandDialog({
  open,
  defaultOpen = false,
  onOpenChange,
  hotkey,
  label,
  className,
  children,
  ...rest
}: CommandDialogProps) {
  const text = useUiText(texts, { label });
  const [own, setOwn] = useState(defaultOpen);
  const popup = useRef<HTMLDivElement>(null);
  const isOpen = open ?? own;
  const change = useCallback(
    (next: boolean) => {
      setOwn(next);
      onOpenChange?.(next);
    },
    [onOpenChange],
  );
  const close = useCallback(() => change(false), [change]);
  useEffect(() => {
    if (hotkey === undefined) return undefined;
    const press = (event: globalThis.KeyboardEvent) => {
      if (!isHotkey(event, hotkey)) return;
      event.preventDefault();
      if (!event.repeat) change(!isOpen);
    };
    window.addEventListener("keydown", press);
    return () => window.removeEventListener("keydown", press);
  }, [hotkey, change, isOpen]);
  return (
    <Dialog
      disablePointerDismissal={false}
      {...rest}
      open={isOpen}
      onOpenChange={change}
    >
      <DialogContent
        ref={useJoinedRef(popup, followKeyboard)}
        size="large"
        className={classes("ui-command-dialog", className)}
        initialFocus={() => popup.current?.querySelector("input")}
      >
        <DialogTitle className="ui-spoken">{text.label}</DialogTitle>
        <CloseContext value={close}>{children}</CloseContext>
      </DialogContent>
    </Dialog>
  );
}

// The last commands under a key in the browser, the latest first.
export function useRecentCommands(
  key: string,
  limit = 3,
): readonly [recent: readonly string[], add: (command: string) => void] {
  const [kept, keep] = useRemembered(key);
  const recent = useMemo<readonly string[]>(() => {
    try {
      const list: unknown = JSON.parse(kept ?? "[]");
      return Array.isArray(list)
        ? list.filter((each) => typeof each === "string")
        : [];
    } catch {
      return [];
    }
  }, [kept]);
  const add = useCallback(
    (command: string) =>
      keep(
        JSON.stringify(
          [command, ...recent.filter((each) => each !== command)].slice(
            0,
            limit,
          ),
        ),
      ),
    [keep, recent, limit],
  );
  return [recent, add];
}
