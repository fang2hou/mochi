"use client";

import { ChevronRight } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
  type RefObject,
  use,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { columnsWithin, tracksOf } from "./column-layout";
import { ListHighlight } from "./list-highlight";
import { Icon } from "./icon";
import { classes, type PartProps, usePart } from "./part";
import { pressClass } from "./press";
import { LimitedText, type TextLines } from "./text-lines";
import { useUiText } from "./ui-text";
import "./rest-unseen";
import "./list.css";

export interface ListLayout {
  /**
   * Shared column track definition as `grid-template-columns`. The first flexible track holds the title, and trailing
   * columns wrap underneath first.
   */
  readonly columns?: string;
  /** Number of trailing icon button slots reserved on every row to keep alignment consistent. */
  readonly actions?: number;
  /** Appends a trailing chevron to every row. Use it for rows that navigate or open details. */
  readonly arrow?: boolean;
}

interface Rows {
  readonly arrow: boolean | undefined;
  readonly highlight: boolean;
}

interface Shown {
  readonly columns: string | undefined;
  readonly count: number | undefined;
}

// The columns there is room for. The cells of a row and those of the head are equally wide, so both show the same ones.
function useColumns(
  box: RefObject<HTMLElement | null>,
  columns: string | undefined,
): Shown {
  const tracks = useMemo(() => tracksOf(columns), [columns]);
  const [count, setCount] = useState<number>();
  useLayoutEffect(() => {
    const own = box.current;
    if (own === null || tracks.length === 0) return undefined;
    const measure = () => {
      const cells = own.querySelector(".ui-list__cells");
      if (cells === null || cells.clientWidth === 0) return;
      const gap = Number.parseFloat(getComputedStyle(cells).columnGap) || 0;
      setCount(columnsWithin(tracks, gap, cells.clientWidth));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(own);
    return () => observer.disconnect();
  }, [box, tracks]);
  if (tracks.length === 0) return { columns, count: undefined };
  const shown = tracks.slice(0, count);
  return {
    columns: shown.map(({ size }) => size).join(" "),
    count: shown.length < tracks.length ? shown.length : undefined,
  };
}

const ListContext = createContext<Rows>({
  arrow: false,
  highlight: false,
});

const layoutStyle = ({ columns, actions = 0 }: ListLayout) =>
  ({
    "--list-columns": columns,
    "--list-actions": actions,
  }) as CSSProperties;

const layoutAttributes = ({ columns, arrow }: ListLayout, count?: number) => ({
  "data-columns": columns === undefined ? undefined : (count ?? ""),
  "data-arrow": arrow ? "" : undefined,
});

export interface ListProps extends ComponentProps<"ul">, ListLayout {
  /** Separates rows with hairline dividers instead of spacing. Use it for long lists of records. */
  readonly divided?: boolean;
  /** `compact` for single-line rows in side panels; `regular` for rows with a title and description. */
  readonly size?: "regular" | "compact";
  /** Animates a sliding selection background across rows for app navigation; leave 4 px of horizontal clearance. */
  readonly highlight?: boolean;
}

export function List({
  columns,
  actions,
  arrow,
  divided = false,
  size = "regular",
  highlight = false,
  style,
  ref,
  children,
  ...rest
}: ListProps) {
  const box = useRef<HTMLUListElement>(null);
  const shown = useColumns(box, columns);
  const layout = { columns: shown.columns, actions, arrow };
  const context = useMemo(() => ({ arrow, highlight }), [arrow, highlight]);
  const attributes = {
    role: "list",
    ...layoutAttributes(layout, shown.count),
    "data-divided": divided || undefined,
    "data-size": size,
    style: { ...layoutStyle(layout), ...style },
  };
  const list = usePart("ul", "ui-list", {
    ...attributes,
    ...rest,
    ref: ref === undefined ? box : [ref, box],
    children: (
      <>
        {highlight && <ListHighlight />}
        {children}
      </>
    ),
  } as PartProps<"li">);
  return <ListContext value={context}>{list}</ListContext>;
}

export interface ListHeaderProps extends ComponentProps<"div">, ListLayout {}

// The names of the columns. Give it to the `header` of the ScrollArea around the list, with the same layout.
export function ListHeader({
  columns,
  actions,
  arrow,
  style,
  ref,
  children,
  ...rest
}: ListHeaderProps) {
  const box = useRef<HTMLDivElement>(null);
  const shown = useColumns(box, columns);
  const layout = { columns: shown.columns, actions, arrow };
  const attributes = {
    ...layoutAttributes(layout, shown.count),
    style: { ...layoutStyle(layout), ...style },
  };
  return usePart("div", "ui-list-header ui-chrome", {
    ...attributes,
    ...rest,
    ref: ref === undefined ? box : [ref, box],
    children: <div className="ui-list__cells">{children}</div>,
  } as PartProps<"div">);
}

export interface ListItemProps extends ComponentProps<"li"> {
  /** Triggers the collapse exit animation on a removed row; unmount it after `listLeaveMs`. */
  readonly leaving?: boolean;
}

export const listLeaveMs = 240;

export function ListItem({
  leaving = false,
  className,
  ...rest
}: ListItemProps) {
  return (
    <li
      className={classes("ui-list__item", className)}
      data-leaving={leaving || undefined}
      inert={leaving}
      {...rest}
    />
  );
}

export interface ListRowProps extends PartProps<"button"> {
  /** Marks the row as currently open or selected. */
  readonly selected?: boolean;
  /** Indicates that the row's content is loading or in progress. */
  readonly busy?: boolean;
  /** Shows an unread dot at the end of the first line, before the time. It fades out when set to `false`. */
  readonly unread?: boolean;
}

const unreadText = {
  ja: { unread: "未読" },
  zh: { unread: "未读" },
  "zh-Hant": { unread: "未讀" },
  ko: { unread: "읽지 않음" },
  fr: { unread: "Non lu" },
  en: { unread: "Unread" },
};

// Whether the row has been read; undefined where it does not say.
const ReadContext = createContext<boolean | undefined>(undefined);

function UnreadWord() {
  const { unread } = useUiText(unreadText);
  return <span className="ui-spoken">{unread}</span>;
}

function UnreadDot({ isRead }: { readonly isRead: boolean }) {
  const dot = useRef<HTMLSpanElement>(null);
  // Whenever a dot has come, its glow keeps the time of the page, so all of them glow in one beat.
  useLayoutEffect(() => {
    if (isRead) return;
    for (const glow of dot.current?.getAnimations?.({ subtree: true }) ?? [])
      if (
        glow instanceof CSSAnimation &&
        glow.animationName === "ui-list-unread-glow"
      )
        glow.startTime = 0;
  }, [isRead]);
  return (
    <span
      ref={dot}
      className="ui-list__unread"
      data-read={isRead ? "" : undefined}
      aria-hidden
    />
  );
}

// The row itself: a button, or with `render` a link, or a plain `<div />` whose controls lie in it.
export function ListRow({
  selected = false,
  busy = false,
  unread,
  children,
  render = <button type="button" />,
  ...rest
}: ListRowProps) {
  const { arrow = false, highlight } = use(ListContext);
  const attributes = {
    "data-selected": selected ? "" : undefined,
    "aria-current": selected || undefined,
    "aria-busy": busy || undefined,
    "data-unread": unread,
  };
  const name = classes(
    "ui-list__row ui-neighbour",
    highlight && "ui-highlight-row",
    pressClass,
  );
  return usePart("button", name, {
    ...attributes,
    ...rest,
    render,
    children: (
      <>
        {unread === true && <UnreadWord />}
        <ReadContext value={unread === undefined ? undefined : !unread}>
          <span className="ui-list__cells ui-picture-row">{children}</span>
        </ReadContext>
        {arrow && (
          <span className="ui-list__arrow">
            <Icon icon={ChevronRight} />
          </span>
        )}
      </>
    ),
  } as PartProps<"button">);
}

// Compact icon buttons beside the row, not in it. They show while the row is pointed at or holds the focus.
export function ListRowActions({
  always = false,
  ...rest
}: PartProps<"div"> & {
  /** Keeps row action buttons always visible instead of revealing them only on hover or focus. */
  readonly always?: boolean;
}) {
  const attributes = { "data-always": always ? "" : undefined };
  return usePart("div", "ui-list__actions", { ...attributes, ...rest });
}

export interface ListTextProps extends Omit<ComponentProps<"span">, "title"> {
  /** The primary label of the row. */
  readonly title: ReactNode;
  /** Secondary muted text shown below the title. */
  readonly description?: ReactNode;
  /** Pending count badge, collapsing into a dot inside a narrow rail. */
  readonly count?: ReactNode;
  /** Short metadata at the end of the first line, such as a timestamp. */
  readonly meta?: ReactNode;
  /** Trailing status badge that wraps below the text when horizontal space runs out. */
  readonly status?: ReactNode;
  /**
   * Maximum lines for the title and description before truncating with an ellipsis and tooltip, or `free` for no limit.
   */
  readonly lines?: TextLines;
}

// A title with a line below it. In a regular row without columns the title is never cut unless `lines` says so, and the
// line below it only after three lines.
export function ListText({
  title,
  description,
  count,
  meta,
  status,
  lines,
  className,
  ...rest
}: ListTextProps) {
  const { highlight } = use(ListContext);
  const isRead = use(ReadContext);
  const isName = highlight && description === undefined;
  const hasStatus = status !== undefined && status !== null && status !== false;
  const limited = (text: ReactElement<Record<string, unknown>>) =>
    lines === undefined ? (
      text
    ) : (
      <LimitedText lines={lines}>{text}</LimitedText>
    );
  const words = (
    <>
      <span className="ui-list__line">
        {limited(
          <span
            className={classes("ui-list__title", isName && "ui-bold-room")}
            data-text={isName && typeof title === "string" ? title : undefined}
          >
            {title}
          </span>,
        )}
        {isRead !== undefined && <UnreadDot isRead={isRead} />}
        {count !== undefined && (
          <span className="ui-list__count ui-tabular">{count}</span>
        )}
        {meta !== undefined && (
          <span className="ui-list__meta ui-tabular">{meta}</span>
        )}
      </span>
      {description !== undefined &&
        limited(<span className="ui-list__description">{description}</span>)}
    </>
  );
  return (
    <span
      className={classes(
        "ui-list__text",
        !hasStatus && "ui-ink-box",
        className,
      )}
      data-counted={count === undefined ? undefined : ""}
      data-meta={meta === undefined ? undefined : ""}
      data-status={hasStatus ? "" : undefined}
      {...rest}
    >
      {hasStatus ? (
        <>
          <span className="ui-list__words ui-ink-box">{words}</span>
          <span className="ui-list__status">{status}</span>
        </>
      ) : (
        words
      )}
    </span>
  );
}

export function ListCell({ className, ...rest }: ComponentProps<"span">) {
  return <span className={classes("ui-list__cell", className)} {...rest} />;
}

export function ListLabel({
  className,
  children,
  ...rest
}: ComponentProps<"div">) {
  return (
    <div className={classes("ui-list-label ui-chrome", className)} {...rest}>
      <span className="ui-list-label__text">{children}</span>
    </div>
  );
}
