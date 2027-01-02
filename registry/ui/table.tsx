import type { ComponentProps } from "react";
import { classes } from "./part";
import "./table.css";

export interface TableProps extends ComponentProps<"table"> {
  /** Fixes column widths regardless of cell content so incoming data never shifts the layout. */
  readonly fixed?: boolean;
}

export function Table({ fixed = false, className, ...rest }: TableProps) {
  return (
    <table
      className={classes("ui-table", className)}
      data-fixed={fixed || undefined}
      {...rest}
    />
  );
}

export function TableCaption({
  className,
  ...rest
}: ComponentProps<"caption">) {
  return (
    <caption className={classes("ui-table__caption", className)} {...rest} />
  );
}

export function TableHeader({ className, ...rest }: ComponentProps<"thead">) {
  return <thead className={classes("ui-table__header", className)} {...rest} />;
}

export function TableBody({ className, ...rest }: ComponentProps<"tbody">) {
  return <tbody className={classes("ui-table__body", className)} {...rest} />;
}

export function TableFooter({ className, ...rest }: ComponentProps<"tfoot">) {
  return <tfoot className={classes("ui-table__footer", className)} {...rest} />;
}

interface TableRowProps extends ComponentProps<"tr"> {
  /** Highlights the row with a background color, such as for selected or newly added items. */
  readonly highlighted?: boolean;
}

export function TableRow({
  highlighted = false,
  className,
  ...rest
}: TableRowProps) {
  return (
    <tr
      className={classes("ui-table__row", className)}
      data-highlighted={highlighted || undefined}
      {...rest}
    />
  );
}

interface CellProps {
  /** Right-aligns numbers with tabular figures so digits line up vertically. */
  readonly numeric?: boolean;
}

export function TableHead({
  numeric = false,
  scope = "col",
  className,
  ...rest
}: ComponentProps<"th"> & CellProps) {
  return (
    <th
      scope={scope}
      className={classes(
        "ui-table__head",
        scope === "col" && "ui-word",
        className,
      )}
      data-numeric={numeric || undefined}
      {...rest}
    />
  );
}

export function TableCell({
  numeric = false,
  className,
  ...rest
}: ComponentProps<"td"> & CellProps) {
  return (
    <td
      className={classes("ui-table__cell", className)}
      data-numeric={numeric || undefined}
      {...rest}
    />
  );
}
