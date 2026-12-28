import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../registry/ui/table";
import { describePart, yesOrNo } from "../description";

const places = ["first", "other", "numeric"] as const;

const placeOf = (element: Element) =>
  element.hasAttribute("data-numeric")
    ? "numeric"
    : element.previousElementSibling === null
      ? "first"
      : "other";

const bills = [
  ["Northwind Trading", "Mar 12", "$1,240.00"],
  ["Alder Office Supply", "Mar 14", "$318.50"],
  ["Harbor Logistics", "Mar 20", "$2,075.00"],
] as const;

export default describePart(
  {
    component: "TableHead",
    code: "<TableHead>{children}</TableHead>",
    root: ".ui-table__head",
    variants: { place: places },
    width: 160,
    recognise: (element) => ({ place: placeOf(element) }),
    render: ({ place }) => (
      <Table>
        <TableHeader>
          <TableRow>
            {place === "other" && <template />}
            <TableHead numeric={place === "numeric"}>Vendor</TableHead>
          </TableRow>
        </TableHeader>
      </Table>
    ),
    layers: { ".ui-table__head": { width: "fixed", text: "children" } },
  },
  {
    component: "TableCell",
    code: "<TableCell>{children}</TableCell>",
    root: ".ui-table__cell",
    variants: { place: places, last: yesOrNo },
    width: 160,
    recognise: (element) => ({
      place: placeOf(element),
      last: String(element.parentElement?.nextElementSibling === null),
    }),
    render: ({ place, last }) => (
      <Table>
        <TableBody>
          <TableRow>
            {place === "other" && <template />}
            <TableCell numeric={place === "numeric"}>
              {place === "numeric" ? "$318.50" : "Mar 14"}
            </TableCell>
          </TableRow>
          {last === "false" && <TableRow />}
        </TableBody>
      </Table>
    ),
    layers: { ".ui-table__cell": { width: "fixed", text: "children" } },
  },
  {
    component: "Table",
    code: "<Table><TableHeader>…</TableHeader><TableBody>…</TableBody></Table>",
    root: ".ui-table",
    variants: {},
    width: 480,
    about:
      "Rows of cells. The first column takes the room there is, and the others keep their widths. Copy a row to add one.",
    render: () => (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Vendor</TableHead>
            <TableHead>Due</TableHead>
            <TableHead numeric>Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bills.map(([vendor, due, amount]) => (
            <TableRow key={vendor}>
              <TableCell>{vendor}</TableCell>
              <TableCell>{due}</TableCell>
              <TableCell numeric>{amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    ),
    layers: { ".ui-table__body": { name: "rows", slot: "rows" } },
  },
);
