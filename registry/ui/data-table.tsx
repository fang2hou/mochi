"use client";

import { ArrowUp, ArrowUpDown, Columns3, X } from "lucide-react";
import {
  type ComponentProps,
  type ReactNode,
  type RefObject,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ActionBar, ActionBarText } from "./action-bar";
import { Button, IconButton } from "./button";
import { Checkbox } from "./checkbox";
import { ContentTransition } from "./content-transition";
import {
  chooseRows,
  type DataTableColumn,
  type DataTableSort,
  nextSort,
  searchRows,
  sortRows,
  valueOf,
} from "./data-rows";
import { still } from "./glide";
import { Icon } from "./icon";
import { type LineHand, lineHand } from "./line-hand";
import { Menu, MenuCheckboxItem, MenuContent, MenuTrigger } from "./menu";
import { clampPage } from "./page-slots";
import { Pagination } from "./pagination";
import { PanelResizeHandle, sayPlace } from "./panel-line";
import { classes } from "./part";
import { pressClass } from "./press";
import { ScrollArea } from "./scroll-area";
import { SearchField } from "./search-field";
import { Skeleton } from "./skeleton";
import { SkeletonGroup } from "./skeleton-shape";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";
import { watchSize } from "./together";
import { type UiTexts, useUiLocale, useUiText } from "./ui-text";
import { useTimeZone } from "./use-time-zone";
import { useJoinedRef } from "./use-joined-ref";
import "./data-table.css";

export type { DataTableColumn, DataTableSort } from "./data-rows";

const texts: UiTexts<
  | "search"
  | "columns"
  | "selectAll"
  | "selectRow"
  | "selected"
  | "clear"
  | "empty"
  | "range"
  | "sort"
  | "unsorted"
  | "width"
> = {
  ja: {
    search: "テーブルを検索",
    columns: "表示列",
    selectAll: "このページのすべての行を選択",
    selectRow: "{name}を選択",
    selected: "{count}件を選択中",
    clear: "選択を解除",
    empty: "該当する行がありません",
    range: "{total}件中{from}〜{to}件",
    sort: "並べ替え",
    unsorted: "元の順序",
    width: "{column}の幅",
  },
  zh: {
    search: "搜索表格",
    columns: "显示列",
    selectAll: "选择本页所有行",
    selectRow: "选择 {name}",
    selected: "已选 {count} 项",
    clear: "清除选择",
    empty: "找不到符合条件的数据",
    range: "第 {from} 至 {to} 行，共 {total} 行",
    sort: "排序方式",
    unsorted: "原始顺序",
    width: "{column} 的列宽",
  },
  "zh-Hant": {
    search: "搜尋表格",
    columns: "欄位",
    selectAll: "選取本頁所有列",
    selectRow: "選取 {name}",
    selected: "已選取 {count} 項",
    clear: "清除選取",
    empty: "找不到符合條件的資料",
    range: "第 {from} 至 {to} 列，共 {total} 列",
    sort: "排序依據",
    unsorted: "原始順序",
    width: "{column} 的欄寬",
  },
  ko: {
    search: "테이블 검색",
    columns: "열",
    selectAll: "이 페이지의 모든 행 선택",
    selectRow: "{name} 선택",
    selected: "{count}개 선택됨",
    clear: "선택 해제",
    empty: "표시할 항목이 없습니다",
    range: "전체 {total}개 중 {from}–{to}",
    sort: "정렬 기준",
    unsorted: "원래 순서",
    width: "{column} 너비",
  },
  fr: {
    search: "Rechercher dans le tableau",
    columns: "Colonnes",
    selectAll: "Sélectionner toutes les lignes de la page",
    selectRow: "Sélectionner {name}",
    selected: "Sélection : {count}",
    clear: "Effacer la sélection",
    empty: "Aucune ligne correspondante",
    range: "{from} à {to} sur {total}",
    sort: "Trier par",
    unsorted: "Ordre d’origine",
    width: "Largeur de {column}",
  },
  en: {
    search: "Search table",
    columns: "Columns",
    selectAll: "Select all rows on this page",
    selectRow: "Select {name}",
    selected: "{count} selected",
    clear: "Clear selection",
    empty: "No matching rows",
    range: "{from} to {to} of {total}",
    sort: "Sort by",
    unsorted: "Original order",
    width: "Width of {column}",
  },
};

const filled = (
  text: string,
  values: Readonly<Record<string, string | number>>,
) => text.replace(/\{(\w+)\}/g, (_, name: string) => `${values[name] ?? ""}`);

const leastColumn = 96;
const mostColumn = 640;
const normalColumn = 160;
const boxColumn = 44;
const glideMs = 260;

export interface DataTableProps<Row> extends Omit<
  ComponentProps<"div">,
  "children"
> {
  /** Ordered column definitions specifying keys, headers, cell renderers, and sort behavior. */
  readonly columns: readonly DataTableColumn<Row>[];
  /** Row records to display; when `rowCount` is set, contains only the current page slice. */
  readonly data: readonly Row[];
  /** Extracts a unique row key for selection and React rendering. Defaults to reading `id` on each row. */
  readonly getRowId?: (row: Row) => string;
  /** Displays a search input above the table. */
  readonly searchable?: boolean;
  /** Adds selection checkboxes to each row and reports changes via `onSelectedChange`. */
  readonly selectable?: boolean;
  /** Allows dragging column header borders to resize column widths. */
  readonly resizable?: boolean;
  /** Displays a menu to toggle individual column visibility. */
  readonly columnMenu?: boolean;
  /** Rows displayed per page. By default, all rows render on a single page. */
  readonly pageSize?: number;
  /** Total row count on the server, switching the table to manual pagination, sorting, and filtering over `data`. */
  readonly rowCount?: number;
  /** Shows skeleton rows while data is loading. */
  readonly loading?: boolean;
  /** Maximum table height in pixels, scrolling rows vertically beneath a sticky header. */
  readonly maxHeight?: number;
  /** Renders each row as a card below this container width, in pixels. Pass 0 to always keep a table. */
  readonly cardsBelow?: number;
  /**
   * Maps vertical mouse wheel scrolling to horizontal movement. Defaults to `false` so vertical page scrolling passes
   * smoothly over it.
   */
  readonly wheelSideways?: boolean;
  /** The controlled sort column and direction, or `null` to keep the order of `data`. */
  readonly sort?: DataTableSort | null;
  /** The initial sort column and direction, when uncontrolled. */
  readonly defaultSort?: DataTableSort;
  /** Called with the column and direction when the sort order changes, or `null` when cleared. */
  readonly onSortChange?: (sort: DataTableSort | null) => void;
  /** The controlled search query. */
  readonly query?: string;
  /** Called with the search text whenever it changes. */
  readonly onQueryChange?: (query: string) => void;
  /** The controlled current page, starting at 1. */
  readonly page?: number;
  /** Called with the 1-based page number to show. */
  readonly onPageChange?: (page: number) => void;
  /** The controlled IDs of the selected rows. */
  readonly selected?: readonly string[];
  /** Called with the IDs of all selected rows when selection changes. */
  readonly onSelectedChange?: (selected: readonly string[]) => void;
  /** Renders action buttons in the bar shown while rows are selected. Call `clear` to clear the selection. */
  readonly actions?: (
    selected: readonly string[],
    clear: () => void,
  ) => ReactNode;
  /** Content placed beside the search field, such as an extra filter. */
  readonly toolbar?: ReactNode;
  /** Content shown when there are no rows, such as an `EmptyState`. */
  readonly empty?: ReactNode;
  /** The time zone, such as `Asia/Tokyo`. Defaults to the reader's own, which is unknown during server rendering. */
  readonly timeZone?: string;
}

function useOwn<Value>(
  given: Value | undefined,
  first: Value,
  onChange: ((value: Value) => void) | undefined,
): readonly [Value, (value: Value) => void] {
  const [own, setOwn] = useState(first);
  const change = (next: Value) => {
    setOwn(next);
    onChange?.(next);
  };
  return [given === undefined ? own : given, change];
}

function useNarrow(
  root: RefObject<HTMLElement | null>,
  below: number,
): boolean {
  const [isNarrow, setIsNarrow] = useState(false);
  useLayoutEffect(() => {
    const own = root.current;
    if (own === null) return undefined;
    const measure = () => {
      if (own.clientWidth > 0) setIsNarrow(own.clientWidth < below);
      return undefined;
    };
    measure();
    const size = watchSize(measure);
    size.observe(own);
    return () => size.disconnect();
  }, [root, below]);
  return isNarrow;
}

const liveRows = (root: HTMLElement) =>
  root.querySelectorAll<HTMLElement>(
    ".ui-content-transition__layer:not([data-away]) [data-row]",
  );

// The rows of a page go to their new places, so one sees where a row has gone. What comes from another page fades in.
function useRowGlide(
  root: RefObject<HTMLElement | null>,
  rows: unknown,
  place: string,
) {
  const last = useRef<{ place: string; tops: Map<string, number> }>(undefined);
  useLayoutEffect(() => {
    const own = root.current;
    if (own === null) return;
    const before = last.current;
    const tops = new Map<string, number>();
    const elements = [...liveRows(own)];
    for (const element of elements)
      tops.set(element.dataset["row"] ?? "", element.offsetTop);
    last.current = { place, tops };
    if (before === undefined || before.place !== place || still()) return;
    const timing = {
      duration: glideMs,
      easing: getComputedStyle(own).getPropertyValue("--ease-arrive") || "ease",
    };
    for (const element of elements) {
      const id = element.dataset["row"] ?? "";
      const was = before.tops.get(id);
      const by = (was ?? 0) - (tops.get(id) ?? 0);
      if (was === undefined)
        element.animate([{ opacity: 0 }, { opacity: 1 }], timing);
      else if (by !== 0)
        element.animate(
          [{ transform: `translateY(${by}px)` }, { transform: "none" }],
          timing,
        );
    }
  }, [root, rows, place]);
}

// A short last page and a search leave the room of a whole one, so the buttons below stay under the pointer.
function useKeptHeight(
  root: RefObject<HTMLElement | null>,
  isWhole: boolean,
  form: string,
): number | undefined {
  const [kept, setKept] = useState<{ form: string; height: number }>();
  useLayoutEffect(() => {
    const layer = root.current?.querySelector<HTMLElement>(
      ".ui-content-transition__layer:not([data-away], [data-skeleton]) > *",
    );
    if (!isWhole || !layer) return;
    const height = layer.offsetHeight;
    setKept((now) =>
      now?.form === form && now.height === height ? now : { form, height },
    );
  }, [root, isWhole, form]);
  return kept?.form === form ? kept.height : undefined;
}

type Widths = Readonly<Record<string, number>>;

export function DataTable<Row>({
  columns,
  data,
  getRowId = (row) => String((row as { readonly id?: unknown }).id),
  searchable = false,
  selectable = false,
  resizable = false,
  columnMenu = false,
  pageSize,
  rowCount,
  loading = false,
  maxHeight,
  cardsBelow = 560,
  wheelSideways,
  sort: givenSort,
  defaultSort,
  onSortChange,
  query: givenQuery,
  onQueryChange,
  page: givenPage,
  onPageChange,
  selected: givenSelected,
  onSelectedChange,
  actions,
  toolbar,
  empty,
  className,
  onClickCapture,
  onKeyDownCapture,
  onMouseDown,
  timeZone: givenZone,
  ref,
  ...rest
}: DataTableProps<Row>) {
  const text = useUiText(texts);
  const locale = useUiLocale();
  const { timeZone, waits } = useTimeZone(givenZone);
  const root = useRef<HTMLDivElement>(null);
  const isNarrow = useNarrow(root, cardsBelow);
  const [sort, setSort] = useOwn<DataTableSort | null>(
    givenSort,
    defaultSort ?? null,
    onSortChange,
  );
  const [query, setQuery] = useOwn(givenQuery, "", onQueryChange);
  const [wantedPage, setPage] = useOwn(givenPage, 1, onPageChange);
  const [selected, setSelected] = useOwn<readonly string[]>(
    givenSelected,
    [],
    onSelectedChange,
  );
  const [hidden, setHidden] = useState<ReadonlySet<string>>(new Set());
  const [widths, setWidths] = useState<Widths>({});
  const lastChosen = useRef<string>(undefined);
  const isShiftHeld = useRef(false);

  const isServer = rowCount !== undefined;
  const found = useMemo(
    () =>
      isServer
        ? data
        : sortRows(
            searchRows(data, columns, query),
            columns,
            sort ?? undefined,
            locale,
          ),
    [isServer, data, columns, query, sort, locale],
  );
  const total = rowCount ?? found.length;
  const size = pageSize ?? Math.max(total, 1);
  const pageCount = Math.max(1, Math.ceil(total / size));
  const page = clampPage(wantedPage, pageCount);
  const start = (page - 1) * size;
  const rows = useMemo(
    () => (isServer ? data : found.slice(start, start + size)),
    [isServer, data, found, start, size],
  );
  const ids = rows.map(getRowId);
  const chosen = useMemo(() => new Set(selected), [selected]);
  const chosenHere = ids.filter((id) => chosen.has(id)).length;
  const shown = columns.filter(
    ({ id, primary }) => primary === true || !hidden.has(id),
  );
  const primary = columns.find((column) => column.primary) ?? columns[0];
  const form = isNarrow ? "cards" : "table";
  const hasPages = pageSize !== undefined && (isServer || data.length > size);

  useRowGlide(root, rows, `${form} ${page}`);
  const kept = useKeptHeight(
    root,
    hasPages && !loading && rows.length === size,
    `${form} ${shown.length}`,
  );

  const sortBy = (column: DataTableColumn<Row>) => {
    setSort(nextSort(column, sort ?? undefined) ?? null);
    setPage(1);
  };
  const clear = () => setSelected([]);
  const choose = (id: string, isChosen: boolean) => {
    const from = isShiftHeld.current ? lastChosen.current : undefined;
    setSelected([...chooseRows(chosen, ids, id, isChosen, from)]);
    lastChosen.current = id;
  };
  const chooseAll = (isChosen: boolean) => {
    const next = new Set(chosen);
    for (const id of ids)
      if (isChosen) next.add(id);
      else next.delete(id);
    setSelected([...next]);
  };
  const holdShift = (event: { readonly shiftKey: boolean }) => {
    isShiftHeld.current = event.shiftKey;
  };

  const nameOf = (row: Row) =>
    primary === undefined ? "" : String(valueOf(row, primary) ?? "");
  const drawn = (row: Row, column: DataTableColumn<Row>): ReactNode => {
    if (column.cell !== undefined) return column.cell(row);
    const value = valueOf(row, column);
    if (typeof value === "number") return value.toLocaleString(locale);
    if (!(value instanceof Date)) return String(value ?? "");
    return (
      <time
        dateTime={value.toISOString()}
        className="ui-local-time"
        data-waits={waits}
      >
        {value.toLocaleDateString(locale, { timeZone })}
      </time>
    );
  };
  const box = (row: Row, id: string) => (
    <Checkbox
      label={filled(text.selectRow, { name: nameOf(row) })}
      checked={chosen.has(id)}
      onCheckedChange={(isChosen) => choose(id, isChosen)}
    />
  );
  const boxForAll = (
    <Checkbox
      label={text.selectAll}
      checked={ids.length > 0 && chosenHere === ids.length}
      indeterminate={chosenHere > 0 && chosenHere < ids.length}
      disabled={ids.length === 0}
      onCheckedChange={chooseAll}
    />
  );

  const last = shown.at(-1);
  const widthOf = ({ id, size: own }: DataTableColumn<Row>) =>
    widths[id] ?? own;
  const leastOf = (column: DataTableColumn<Row> | undefined) =>
    column?.size ?? column?.minSize ?? leastColumn;
  const least = shown.reduce(
    (sum, column) =>
      sum +
      ((column === last ? undefined : widths[column.id]) ?? leastOf(column)),
    selectable ? boxColumn : 0,
  );

  const tableOf = (body: ReactNode) => (
    <Table fixed className="ui-data-table__table" style={{ minWidth: least }}>
      <colgroup>
        {selectable && <col style={{ width: boxColumn }} />}
        {shown.map((column) => (
          <col
            key={column.id}
            data-column={column.id}
            style={{ width: column === last ? undefined : widthOf(column) }}
          />
        ))}
      </colgroup>
      <TableHeader>
        <TableRow>
          {selectable && (
            <TableHead className="ui-data-table__box">{boxForAll}</TableHead>
          )}
          {shown.map((column) => (
            <TableHead
              key={column.id}
              data-column={column.id}
              numeric={column.numeric}
              aria-sort={
                sort?.id === column.id
                  ? sort.desc
                    ? "descending"
                    : "ascending"
                  : undefined
              }
            >
              {column.enableSorting === false ? (
                column.header
              ) : (
                <SortButton
                  sort={sort?.id === column.id ? sort : undefined}
                  startsDown={column.numeric === true}
                  onClick={() => sortBy(column)}
                >
                  {column.header}
                </SortButton>
              )}
              {resizable && column !== last && (
                <WidthLine
                  label={filled(text.width, { column: column.header })}
                  id={column.id}
                  width={widthOf(column)}
                  normal={column.size ?? normalColumn}
                  least={column.minSize ?? leastColumn}
                  beside={(selectable ? boxColumn : 0) + leastOf(last)}
                  onChange={setWidths}
                />
              )}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>{body}</TableBody>
    </Table>
  );

  const nothing = empty ?? text.empty;
  const content = isNarrow ? (
    <div className="ui-data-table__cards" role="list">
      {rows.map((row, index) => {
        const id = ids[index] ?? "";
        return (
          <div
            key={id}
            role="listitem"
            data-row={id}
            data-chosen={chosen.has(id) || undefined}
            className="ui-data-table__card ui-lined"
          >
            <div className="ui-data-table__title">
              {selectable && box(row, id)}
              {primary !== undefined && drawn(row, primary)}
            </div>
            <dl className="ui-data-table__pairs">
              {shown
                .filter((column) => column !== primary)
                .map((column) => (
                  <div key={column.id}>
                    <dt>{column.header}</dt>
                    <dd data-numeric={column.numeric || undefined}>
                      {drawn(row, column)}
                    </dd>
                  </div>
                ))}
            </dl>
          </div>
        );
      })}
      {rows.length === 0 && (
        <div className="ui-data-table__empty">{nothing}</div>
      )}
    </div>
  ) : (
    tableOf(
      rows.length === 0 ? (
        <TableRow>
          <TableCell
            className="ui-data-table__empty"
            colSpan={shown.length + (selectable ? 1 : 0)}
          >
            {nothing}
          </TableCell>
        </TableRow>
      ) : (
        rows.map((row, index) => {
          const id = ids[index] ?? "";
          return (
            <TableRow
              key={id}
              data-row={id}
              data-chosen={chosen.has(id) || undefined}
            >
              {selectable && (
                <TableCell className="ui-data-table__box">
                  {box(row, id)}
                </TableCell>
              )}
              {shown.map((column) =>
                column === primary ? (
                  <TableHead key={column.id} scope="row">
                    {drawn(row, column)}
                  </TableHead>
                ) : (
                  <TableCell key={column.id} numeric={column.numeric}>
                    {drawn(row, column)}
                  </TableCell>
                ),
              )}
            </TableRow>
          );
        })
      ),
    )
  );

  const waiting = Array.from(
    { length: pageSize ?? Math.max(rows.length, 5) },
    (_, index) => index,
  );
  const skeleton = (
    <SkeletonGroup>
      {isNarrow ? (
        <div className="ui-data-table__cards">
          {waiting.map((row) => (
            <div key={row} className="ui-data-table__card ui-lined">
              <div className="ui-data-table__title">
                <Skeleton width="48%" line="var(--leading-body)" />
              </div>
              <dl className="ui-data-table__pairs">
                {shown.slice(1).map(({ id }) => (
                  <div key={id}>
                    <Skeleton width="28%" line="var(--leading-note)" />
                    <Skeleton width="34%" line="var(--leading-note)" />
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      ) : (
        tableOf(
          waiting.map((row) => (
            <TableRow key={row}>
              {selectable && <TableCell />}
              {shown.map(({ id, numeric }, column) => (
                <TableCell key={id} numeric={numeric}>
                  <Skeleton
                    width={`${48 + ((row * 3 + column * 5) % 4) * 9}%`}
                  />
                </TableCell>
              ))}
            </TableRow>
          )),
        )
      )}
    </SkeletonGroup>
  );

  const sortable = columns.filter(
    ({ enableSorting }) => enableSorting !== false,
  );
  const hideable = columns.filter(
    ({ enableHiding, primary: isPrimary }) =>
      enableHiding !== false && isPrimary !== true,
  );
  const isChoosing = selectable && selected.length > 0;
  const hasTools =
    searchable || columnMenu || toolbar !== undefined || isNarrow;

  return (
    <div
      ref={useJoinedRef(root, ref)}
      className={classes("ui-data-table", className)}
      data-form={form}
      data-choosing={isChoosing || undefined}
      onClickCapture={(event) => {
        holdShift(event);
        onClickCapture?.(event);
      }}
      onMouseDown={(event) => {
        onMouseDown?.(event);
        // With Shift the browser would mark the text between the two boxes.
        if (event.shiftKey && (event.target as Element).closest(".ui-checkbox"))
          event.preventDefault();
      }}
      onKeyDownCapture={(event) => {
        holdShift(event);
        onKeyDownCapture?.(event);
      }}
      {...rest}
    >
      {selectable && (
        <div className="ui-data-table__bar">
          <ActionBar framed open={isChoosing}>
            <ActionBarText role="status">
              {filled(text.selected, { count: selected.length })}
            </ActionBarText>
            {actions?.(selected, clear)}
            <IconButton label={text.clear} tone="plain" onClick={clear}>
              <Icon icon={X} />
            </IconButton>
          </ActionBar>
        </div>
      )}
      {searchable && (
        <span className="ui-spoken" role="status">
          {!loading && total === 0 && query.trim() !== "" && nothing}
        </span>
      )}
      {(hasTools || selectable) && (
        <div className="ui-data-table__tools">
          {searchable && (
            <SearchField
              size="regular"
              label={text.search}
              value={query}
              onValueChange={(next) => {
                setQuery(next);
                setPage(1);
              }}
            />
          )}
          {toolbar}
          <div className="ui-data-table__views">
            {isNarrow && sortable.length > 0 && (
              <Menu>
                <MenuTrigger
                  render={
                    <IconButton label={text.sort} tone="ghost">
                      <Icon icon={ArrowUpDown} />
                    </IconButton>
                  }
                />
                <MenuContent align="end" label={text.sort}>
                  <MenuCheckboxItem
                    checked={sort === null}
                    onCheckedChange={() => {
                      setSort(null);
                      setPage(1);
                    }}
                  >
                    {text.unsorted}
                  </MenuCheckboxItem>
                  {sortable.map((column) => (
                    <MenuCheckboxItem
                      key={column.id}
                      checked={sort?.id === column.id}
                      closeOnClick={false}
                      onCheckedChange={() => sortBy(column)}
                    >
                      {column.header}
                      <SortArrow
                        sort={sort?.id === column.id ? sort : undefined}
                        startsDown={column.numeric === true}
                      />
                    </MenuCheckboxItem>
                  ))}
                </MenuContent>
              </Menu>
            )}
            {columnMenu && (
              <Menu>
                <MenuTrigger
                  render={
                    isNarrow ? (
                      <IconButton label={text.columns} tone="ghost">
                        <Icon icon={Columns3} />
                      </IconButton>
                    ) : (
                      <Button tone="ghost" leading={<Icon icon={Columns3} />}>
                        {text.columns}
                      </Button>
                    )
                  }
                />
                <MenuContent align="end" label={text.columns}>
                  {hideable.map(({ id, header }) => (
                    <MenuCheckboxItem
                      key={id}
                      checked={!hidden.has(id)}
                      closeOnClick={false}
                      onCheckedChange={(isShown) => {
                        const next = new Set(hidden);
                        if (isShown) next.delete(id);
                        else next.add(id);
                        setHidden(next);
                      }}
                    >
                      {header}
                    </MenuCheckboxItem>
                  ))}
                </MenuContent>
              </Menu>
            )}
          </div>
        </div>
      )}
      <ScrollArea
        key={form}
        horizontal={!isNarrow}
        wheelSideways={wheelSideways}
        className={classes("ui-data-table__scroll", !isNarrow && "ui-lined")}
        data-sticky={maxHeight === undefined ? undefined : ""}
        style={{ maxHeight }}
      >
        <ContentTransition
          value={page}
          loading={loading}
          skeleton={skeleton}
          animateHeight={false}
          style={{ minHeight: kept }}
        >
          {content}
        </ContentTransition>
      </ScrollArea>
      {hasPages && (
        <div className="ui-data-table__foot">
          <span className="ui-data-table__range" role="status">
            {total > 0 &&
              filled(text.range, {
                from: start + 1,
                to: Math.min(start + size, total),
                total: total.toLocaleString(locale),
              })}
          </span>
          <Pagination
            page={page}
            pageCount={pageCount}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}

interface SortArrowProps {
  readonly sort: DataTableSort | undefined;
  readonly startsDown: boolean;
}

const SortArrow = ({ sort, startsDown }: SortArrowProps) => (
  <span
    className="ui-data-table__arrow"
    data-on={sort !== undefined || undefined}
    data-down={(sort?.desc ?? startsDown) || undefined}
  >
    <Icon icon={ArrowUp} size={14} />
  </span>
);

interface SortButtonProps extends SortArrowProps {
  readonly onClick: () => void;
  readonly children: ReactNode;
}

const SortButton = ({ onClick, children, ...arrow }: SortButtonProps) => (
  <button
    type="button"
    className={`ui-data-table__sort ui-hover-fade ${pressClass}`}
    onClick={onClick}
  >
    <span>{children}</span>
    <SortArrow {...arrow} />
  </button>
);

interface WidthLineProps {
  readonly label: string;
  readonly id: string;
  readonly width: number | undefined;
  readonly normal: number;
  readonly least: number;
  // What the box of the row and the last column take at the least.
  readonly beside: number;
  readonly onChange: (change: (now: Widths) => Widths) => void;
}

const headsOf = (table: HTMLTableElement) =>
  [...table.querySelectorAll<HTMLElement>("th[data-column]")].slice(0, -1);

const setWidth = (table: HTMLTableElement, id: string, px: number) =>
  table
    .querySelector<HTMLElement>(`col[data-column="${CSS.escape(id)}"]`)
    ?.style.setProperty("width", `${px}px`);

// The line at the end of a head. While it is drawn nothing renders: its column is written to, and the others keep the
// widths they had when it was taken.
function WidthLine(props: WidthLineProps) {
  const { label, id, width, normal, least } = props;
  const line = useRef<HTMLDivElement>(null);
  const latest = useRef(props);
  const held = useRef<Record<string, number>>(undefined);
  useLayoutEffect(() => {
    latest.current = props;
  });
  const [hand] = useState<() => LineHand>(() => {
    let made: LineHand | undefined;
    let aim = 0;
    const table = () => line.current?.closest("table") ?? undefined;
    const place = () => ({
      size: made?.isMoving()
        ? aim
        : (line.current?.parentElement?.offsetWidth ?? 0),
      folded: undefined,
    });
    const limits = () => ({ least: latest.current.least, most: mostColumn });
    const take = (own: HTMLTableElement) => {
      const widths: Record<string, number> = {};
      for (const head of headsOf(own))
        widths[head.dataset["column"] ?? ""] = head.offsetWidth;
      for (const [each, px] of Object.entries(widths)) setWidth(own, each, px);
      return widths;
    };
    const show = (size: number) => {
      const own = table();
      if (own === undefined || line.current === null) return;
      const widths = (held.current ??= take(own));
      widths[latest.current.id] = size;
      const sum = Object.values(widths).reduce((all, each) => all + each, 0);
      setWidth(own, latest.current.id, size);
      own.style.minWidth = `${sum + latest.current.beside}px`;
      sayPlace(line.current, limits(), { size, folded: undefined });
    };
    const settle = ({ size }: { readonly size: number }) => {
      const own = table();
      aim = size;
      if (own === undefined) return;
      const widths = {
        ...(held.current ?? take(own)),
        [latest.current.id]: size,
      };
      held.current = undefined;
      latest.current.onChange((now) => ({ ...now, ...widths }));
    };
    const back = () => latest.current.normal;
    return () =>
      (made ??= lineHand({
        place,
        limits,
        normal: back,
        opened: back,
        show,
        settle,
      }));
  });
  return (
    <PanelResizeHandle
      ref={line}
      aria-label={label}
      aria-valuemin={least}
      aria-valuemax={mostColumn}
      aria-valuenow={Math.round(width ?? normal)}
      data-width-of={id}
      className="ui-data-table__line"
      hand={hand}
    />
  );
}
