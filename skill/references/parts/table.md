# table

Records compared column by column.

Not for: rows that open something (`list`).

```sh
npx @fang2hou/mochi@latest add table
```

Files: `table.tsx`, `table.css`. Comes with: `part`.

## Components

- `Table`: plus the props of `<table>`
  - `fixed?: boolean`: Fixes column widths regardless of cell content so incoming data never shifts the layout.
- `TableCaption`: plus the props of `<caption>`
- `TableHeader`: plus the props of `<thead>`
- `TableBody`: plus the props of `<tbody>`
- `TableFooter`: plus the props of `<tfoot>`
- `TableRow`: plus the props of `<tr>`
  - `highlighted?: boolean`: Highlights the row with a background color, such as for selected or newly added items.
- `TableHead`: plus the props of `<th>`
  - `numeric?: boolean`: Right-aligns numbers with tabular figures so digits line up vertically.
- `TableCell`: plus the props of `<td>`
  - `numeric?: boolean`: Right-aligns numbers with tabular figures so digits line up vertically.

## Sample

```tsx
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Role</TableHead>
      <TableHead>Location</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableHead scope="row">Maya Collins</TableHead>
      <TableCell>Sales</TableCell>
      <TableCell>Boston</TableCell>
    </TableRow>
    <TableRow>
      <TableHead scope="row">James Porter</TableHead>
      <TableCell>Engineering</TableCell>
      <TableCell>Chicago</TableCell>
    </TableRow>
    <TableRow>
      <TableHead scope="row">Priya Shah</TableHead>
      <TableCell>Finance</TableCell>
      <TableCell>Denver</TableCell>
    </TableRow>
  </TableBody>
</Table>;
```
