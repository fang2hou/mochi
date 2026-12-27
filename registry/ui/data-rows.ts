import type { ReactNode } from "react";
import { matchesText } from "./text-match";

export type DataTableValue =
  string | number | boolean | Date | null | undefined;

export interface DataTableColumn<Row> {
  readonly id: string;
  readonly header: string;
  // What is sorted, searched and shown. Without it the field of the row with the name of the column.
  readonly accessorFn?: (row: Row) => DataTableValue;
  // Draws the cell, where the value alone does not do.
  readonly cell?: (row: Row) => ReactNode;
  // Figures line up at the end, and the largest come first.
  readonly numeric?: boolean;
  // The name of the row: the heading of its card, always shown, and what its check box is called.
  readonly primary?: boolean;
  readonly enableSorting?: boolean;
  readonly enableHiding?: boolean;
  // Widths in pixels. The last column takes what is left.
  readonly size?: number;
  readonly minSize?: number;
}

export interface DataTableSort {
  readonly id: string;
  readonly desc: boolean;
}

export const valueOf = <Row>(
  row: Row,
  { id, accessorFn }: DataTableColumn<Row>,
): DataTableValue =>
  accessorFn === undefined
    ? (row as Readonly<Record<string, DataTableValue>>)[id]
    : accessorFn(row);

const isEmpty = (value: DataTableValue) =>
  value === null || value === undefined || value === "";

// What is empty stays at the end in both directions, and equals keep the order they had.
export function sortRows<Row>(
  rows: readonly Row[],
  columns: readonly DataTableColumn<Row>[],
  sort: DataTableSort | undefined,
  locale: string,
): readonly Row[] {
  const column = columns.find(({ id }) => id === sort?.id);
  if (column === undefined || sort === undefined) return rows;
  const { compare } = new Intl.Collator(locale, { numeric: true });
  const sign = sort.desc ? -1 : 1;
  return rows
    .map((row) => ({ row, value: valueOf(row, column) }))
    .toSorted((one, other) => {
      if (isEmpty(one.value) || isEmpty(other.value))
        return Number(isEmpty(one.value)) - Number(isEmpty(other.value));
      return typeof one.value === "string" || typeof other.value === "string"
        ? sign * compare(String(one.value), String(other.value))
        : sign * (Number(one.value) - Number(other.value));
    })
    .map(({ row }) => row);
}

export const searchRows = <Row>(
  rows: readonly Row[],
  columns: readonly DataTableColumn<Row>[],
  query: string,
): readonly Row[] =>
  query.trim() === ""
    ? rows
    : rows.filter((row) =>
        matchesText(
          query,
          columns.flatMap((column) => {
            const value = valueOf(row, column);
            return typeof value === "string" || typeof value === "number"
              ? [String(value)]
              : [];
          }),
        ),
      );

// One press after another: the direction one looks for first, the other one, and the order the rows came in.
export function nextSort<Row>(
  { id, numeric = false }: DataTableColumn<Row>,
  sort: DataTableSort | undefined,
): DataTableSort | undefined {
  if (sort?.id !== id) return { id, desc: numeric };
  return sort.desc === numeric ? { id, desc: !numeric } : undefined;
}

// With Shift all rows from the one pressed last become what this one becomes.
export function chooseRows(
  chosen: ReadonlySet<string>,
  ids: readonly string[],
  id: string,
  isChosen: boolean,
  from?: string,
): ReadonlySet<string> {
  const ends = [ids.indexOf(from ?? id), ids.indexOf(id)].map((at) =>
    at < 0 ? ids.indexOf(id) : at,
  );
  const next = new Set(chosen);
  for (const each of ids.slice(Math.min(...ends), Math.max(...ends) + 1))
    if (isChosen) next.add(each);
    else next.delete(each);
  return next;
}
