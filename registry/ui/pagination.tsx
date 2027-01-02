"use client";

import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Ellipsis,
} from "lucide-react";
import {
  type ComponentProps,
  type CSSProperties,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { IconButton } from "./button";
import { Icon } from "./icon";
import { clampPage, pageSlots } from "./page-slots";
import { classes, type PartProps, usePart } from "./part";
import { pressClass } from "./press";
import { segmentClass, segmentedClass } from "./segmented";
import { SelectionIndicator } from "./selection-indicator";
import { TextMorph } from "./text-morph";
import { watchSize } from "./together";
import { ToggleIcon } from "./toggle-icon";
import { type UiTexts, useUiText } from "./ui-text";
import { useJoinedRef } from "./use-joined-ref";
import "./pagination.css";

const texts: UiTexts<
  "label" | "previous" | "next" | "page" | "back" | "forward" | "position"
> = {
  ja: {
    label: "ページ切り替え",
    previous: "前のページ",
    next: "次のページ",
    page: "{page}ページ",
    back: "{count}ページ戻る",
    forward: "{count}ページ進む",
    position: "{count}ページ中{page}ページ目",
  },
  zh: {
    label: "分页",
    previous: "上一页",
    next: "下一页",
    page: "第 {page} 页",
    back: "往前翻 {count} 页",
    forward: "往后翻 {count} 页",
    position: "第 {page} 页，共 {count} 页",
  },
  "zh-Hant": {
    label: "分頁",
    previous: "上一頁",
    next: "下一頁",
    page: "第 {page} 頁",
    back: "往前 {count} 頁",
    forward: "往後 {count} 頁",
    position: "第 {page} 頁，共 {count} 頁",
  },
  ko: {
    label: "페이지 이동",
    previous: "이전 페이지",
    next: "다음 페이지",
    page: "{page}페이지",
    back: "{count}페이지 이전",
    forward: "{count}페이지 다음",
    position: "전체 {count}페이지 중 {page}페이지",
  },
  fr: {
    label: "Pagination",
    previous: "Page précédente",
    next: "Page suivante",
    page: "Page {page}",
    back: "Reculer de {count} pages",
    forward: "Avancer de {count} pages",
    position: "Page {page} sur {count}",
  },
  en: {
    label: "Pagination",
    previous: "Previous page",
    next: "Next page",
    page: "Page {page}",
    back: "{count} pages back",
    forward: "{count} pages forward",
    position: "Page {page} of {count}",
  },
};

const filled = (text: string, values: Readonly<Record<string, number>>) =>
  text.replace(/\{(\w+)\}/g, (_, name: string) => `${values[name] ?? ""}`);

export type PaginationForm = "auto" | "full" | "short";

export interface PaginationProps extends Omit<
  ComponentProps<"nav">,
  "children"
> {
  /** The current 1-based page number. */
  readonly page: number;
  /** The total number of pages. */
  readonly pageCount: number;
  /** Called with the 1-based page number when a page is selected. */
  readonly onPageChange?: (page: number) => void;
  /** `full` shows page numbers, `short` shows current-of-total text, and `auto` switches based on available width. */
  readonly form?: PaginationForm;
  /** `compact` for table or panel footers; `regular` for full-page pagination. */
  readonly size?: "regular" | "compact";
  /** Number of sibling page buttons shown on each side of the current page. */
  readonly siblings?: number;
  /** Renders each page button as a link element, such as `(page) => <a href={"?page=" + page} />`. */
  readonly link?: (page: number) => ReactElement;
  /** Overrides the default accessible name. */
  readonly label?: string;
  /** Overrides the default label of the previous page button. */
  readonly previousLabel?: string;
  /** Overrides the default label of the next page button. */
  readonly nextLabel?: string;
}

const gapPages = 5;

function useNarrow(form: PaginationForm) {
  const root = useRef<HTMLElement>(null);
  const [isNarrow, setIsNarrow] = useState(false);
  useLayoutEffect(() => {
    const own = root.current;
    const wish = own?.querySelector<HTMLElement>(".ui-pagination__wish");
    if (form !== "auto" || !own || !wish) return undefined;
    const measure = () => {
      if (own.clientWidth > 0)
        setIsNarrow(wish.scrollWidth > wish.clientWidth + 1);
      return undefined;
    };
    measure();
    const size = watchSize(measure);
    size.observe(own);
    size.observe(wish);
    return () => size.disconnect();
  }, [form]);
  return [root, form === "short" || (form === "auto" && isNarrow)] as const;
}

export function Pagination({
  page: wanted,
  pageCount,
  onPageChange,
  form = "auto",
  size = "regular",
  siblings = 1,
  link,
  label,
  previousLabel,
  nextLabel,
  className,
  style,
  ref,
  ...rest
}: PaginationProps) {
  const text = useUiText(texts, {
    label,
    previous: previousLabel,
    next: nextLabel,
  });
  const [root, isShort] = useNarrow(form);
  const page = clampPage(wanted, pageCount);
  const slots = pageSlots(page, pageCount, siblings);
  const goTo = (next: number) => (event: MouseEvent) => {
    const target = clampPage(next, pageCount);
    if (target === page) return;
    // With a key held the browser opens the link elsewhere, and this page stays.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    onPageChange?.(target);
  };
  const step = (by: -1 | 1) => (
    <Step
      name={by < 0 ? text.previous : text.next}
      size={size === "compact" ? "small" : "regular"}
      isEnd={page + by < 1 || page + by > pageCount}
      link={link?.(page + by)}
      onClick={goTo(page + by)}
    >
      <Icon icon={by < 0 ? ChevronLeft : ChevronRight} />
    </Step>
  );
  return (
    <nav
      ref={useJoinedRef(root, ref)}
      aria-label={text.label}
      className={classes(
        "ui-pagination ui-chrome",
        `ui-pagination--${size}`,
        className,
      )}
      data-form={isShort ? "short" : "full"}
      style={
        {
          "--page-digits": `${pageCount}`.length,
          "--page-slots": slots.length,
          ...style,
        } as CSSProperties
      }
      {...rest}
    >
      {form === "auto" && <span className="ui-pagination__wish" aria-hidden />}
      <div className="ui-pagination__body">
        {step(-1)}
        {isShort ? (
          <span className="ui-pagination__position">
            <span className="ui-spoken" role="status">
              {filled(text.position, { page, count: pageCount })}
            </span>
            <TextMorph aria-hidden text={`${page}`} inPlace />

            <span aria-hidden>/ {pageCount}</span>
          </span>
        ) : (
          <div className={segmentedClass({ size })}>
            <div className="ui-pagination__row">
              <SelectionIndicator />
              {slots.map((slot, index) => (
                <Slot
                  key={index}
                  slot={slot}
                  isCurrent={slot === page}
                  name={
                    typeof slot === "number"
                      ? filled(text.page, { page: slot })
                      : filled(text[slot], { count: gapPages })
                  }
                  render={typeof slot === "number" ? link?.(slot) : undefined}
                  onClick={goTo(
                    typeof slot === "number"
                      ? slot
                      : page + (slot === "back" ? -gapPages : gapPages),
                  )}
                />
              ))}
            </div>
          </div>
        )}
        {step(1)}
      </div>
    </nav>
  );
}

interface StepProps {
  readonly name: string;
  readonly size: "regular" | "small";
  readonly isEnd: boolean;
  readonly link: ReactElement | undefined;
  readonly onClick: (event: MouseEvent) => void;
  readonly children: ReactNode;
}

// At the end of the row it keeps the focus, so the next press of another key does not begin at the top of the page.
function Step({ name, size, isEnd, link, onClick, children }: StepProps) {
  const anchor = usePart(
    "a",
    `ui-icon-button ui-icon-button--${size} ui-icon-button--plain ${pressClass}`,
    {
      render: link,
      "aria-label": name,
      "data-tooltip": name,
      onClick,
      children,
    } as PartProps<"a">,
  );
  if (link !== undefined && !isEnd) return anchor;
  return (
    <IconButton
      label={name}
      tone="plain"
      size={size}
      disabled={isEnd}
      focusableWhenDisabled
      onClick={onClick}
    >
      {children}
    </IconButton>
  );
}

interface SlotProps {
  readonly slot: ReturnType<typeof pageSlots>[number];
  readonly isCurrent: boolean;
  readonly name: string;
  readonly render: ReactElement | undefined;
  readonly onClick: (event: MouseEvent) => void;
}

// A slot keeps its place while its number changes, so in the middle of a long row the ground rests and the numbers pass
// over it.
function Slot({ slot, isCurrent, name, render, onClick }: SlotProps) {
  const isGap = typeof slot !== "number";
  return usePart("button", segmentClass("ui-pagination__slot"), {
    render: render ?? <button type="button" />,
    "aria-label": name,
    "aria-current": isCurrent ? "page" : undefined,
    "data-selected": isCurrent ? "" : undefined,
    "data-gap": isGap || undefined,
    title: isGap ? name : undefined,
    onClick,
    children: isGap ? (
      <ToggleIcon
        off={<Icon icon={Ellipsis} />}
        on={<Icon icon={slot === "back" ? ChevronsLeft : ChevronsRight} />}
      />
    ) : (
      <TextMorph text={`${slot}`} inPlace className="ui-pagination__number" />
    ),
  } as PartProps<"button">);
}
