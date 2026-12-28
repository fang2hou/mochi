import { ArrowDown, ArrowUp } from "lucide-react";
import { Button } from "../../../registry/ui/button";
import { Checkbox } from "../../../registry/ui/checkbox";
import { DataTable } from "../../../registry/ui/data-table";
import { Icon } from "../../../registry/ui/icon";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../registry/ui/table";
import { describePart, yesOrNo } from "../description";

interface Bill {
  readonly id: string;
  readonly vendor: string;
  readonly due: string;
  readonly amount: string;
}

const bills: readonly Bill[] = [
  {
    id: "1",
    vendor: "Alder Office Supply",
    due: "Mar 14",
    amount: "$318.50",
  },
  { id: "2", vendor: "Harbor Logistics", due: "Mar 20", amount: "$2,075.00" },
  { id: "3", vendor: "Northwind Trading", due: "Mar 12", amount: "$1,240.00" },
  { id: "4", vendor: "Cedar Print Shop", due: "Mar 28", amount: "$86.00" },
];

const columns = [
  { id: "vendor", header: "Vendor", primary: true },
  { id: "due", header: "Due" },
  { id: "amount", header: "Amount", numeric: true },
];

const ignore = () => undefined;

const part = { inPlace: true } as const;

// The same pixels without a margin below nothing and without room that only one side names.
const edges = `
  [data-cell] .ui-data-table__table .ui-table__head:not(.ui-data-table__box):has(> .ui-data-table__sort) {
    padding-inline: calc(var(--data-edge) - var(--space-3)) !important;
  }
  [data-cell] .ui-data-table__sort {
    margin-inline: 0 !important;
  }
  [data-cell] .ui-data-table__table .ui-data-table__box {
    padding-inline: var(--data-edge) var(--space-4) !important;
  }`;

export default describePart(
  {
    component: "DataTableHead",
    code: "<DataTable columns={[{ id, header, numeric }]} />",
    root: ".ui-data-table__table .ui-table__header .ui-table__head:not(.ui-data-table__box)",
    variants: {
      sort: ["none", "ascending", "descending"],
      numeric: yesOrNo,
      state: ["rest", "hover"],
    },
    width: 180,
    // A cell of a table by itself is as wide as the table; a row holds its button at the same place.
    sheet: `${edges}
      [data-cell] > .ui-data-table .ui-table__head:has(> .ui-data-table__sort) {
        display: flex !important;
        align-items: center;
      }
      [data-cell] > .ui-data-table .ui-table__head[data-numeric] {
        justify-content: flex-end;
      }
      /* The same order as the reversed row of the part, said by the elements themselves. */
      [data-cell] > .ui-data-table .ui-table__head[data-numeric] > .ui-data-table__sort {
        flex-direction: row;
      }`,
    target: ".ui-data-table__sort",
    recognise: (element) => ({
      sort: element.getAttribute("aria-sort") ?? "none",
      numeric: String(element.hasAttribute("data-numeric")),
    }),
    render: ({ sort, numeric }) => (
      <div className="ui-data-table" data-form="table">
        <Table className="ui-data-table__table">
          <TableHeader>
            <TableRow>
              <TableHead
                numeric={numeric === "true"}
                aria-sort={
                  sort === "none"
                    ? undefined
                    : (sort as "ascending" | "descending")
                }
              >
                <button
                  type="button"
                  className="ui-data-table__sort ui-hover-fade ui-press"
                >
                  {numeric !== "true" && <span>Amount</span>}
                  {/* An arrow turned round, as the part has it, looks like this one. */}
                  <span
                    className="ui-data-table__arrow"
                    data-on={sort === "none" ? undefined : ""}
                  >
                    <Icon
                      icon={sort === "descending" ? ArrowDown : ArrowUp}
                      size={14}
                    />
                  </span>
                  {numeric === "true" && <span>Amount</span>}
                </button>
              </TableHead>
            </TableRow>
          </TableHeader>
        </Table>
      </div>
    ),
    layers: {
      ".ui-table__head": { width: "fixed" },
      ".ui-data-table__sort > :not(.ui-data-table__arrow)": {
        text: "children",
      },
      ".ui-data-table__arrow": { name: "arrow", unseen: true },
    },
  },
  {
    component: "DataTableRow",
    code: "<DataTable columns={columns} data={rows} selectable />",
    root: ".ui-data-table__table .ui-table__body .ui-table__row[data-row]",
    variants: { chosen: yesOrNo, last: yesOrNo, state: ["rest", "hover"] },
    omit: ({ chosen, state }) => chosen === "true" && state === "hover",
    width: 638,
    sheet: edges,
    recognise: (element) => ({
      chosen: String(element.hasAttribute("data-chosen")),
      last: String(element.nextElementSibling === null),
    }),
    render: ({ chosen, last }) => (
      <div className="ui-data-table" data-form="table">
        <Table fixed className="ui-data-table__table">
          <colgroup>
            <col style={{ width: 44 }} />
            <col />
            <col />
            <col />
          </colgroup>
          <TableBody>
            <TableRow data-row="1" data-chosen={chosen === "true" || undefined}>
              <TableCell className="ui-data-table__box">
                <Checkbox
                  label="Select Harbor Logistics"
                  checked={chosen === "true"}
                  onCheckedChange={ignore}
                />
              </TableCell>
              <TableHead scope="row">Harbor Logistics</TableHead>
              <TableCell>Mar 20</TableCell>
              <TableCell numeric>$2,075.00</TableCell>
            </TableRow>
            {last === "false" && <TableRow />}
          </TableBody>
        </Table>
      </div>
    ),
    layers: {
      ".ui-table__row": { width: "fixed" },
      ".ui-table__head, .ui-table__cell": part,
      "th.ui-table__head": { text: "first", inPlace: true },
      "td.ui-table__cell:nth-child(3)": { text: "second", inPlace: true },
      "td.ui-table__cell:nth-child(4)": { text: "third", inPlace: true },
    },
  },
  {
    component: "DataTableCard",
    code: "<DataTable columns={columns} data={rows} cardsBelow={560} />",
    root: ".ui-data-table__card",
    variants: { chosen: yesOrNo },
    width: 320,
    recognise: (element) => ({
      chosen: String(element.hasAttribute("data-chosen")),
    }),
    render: ({ chosen }) => (
      <div className="ui-data-table" data-form="cards">
        <div
          className="ui-data-table__card ui-lined"
          data-chosen={chosen === "true" || undefined}
        >
          <div className="ui-data-table__title">
            <Checkbox
              label="Select Harbor Logistics"
              checked={chosen === "true"}
              onCheckedChange={ignore}
            />
            Harbor Logistics
          </div>
          <dl className="ui-data-table__pairs">
            <div>
              <dt>Due</dt>
              <dd>Mar 20</dd>
            </div>
            <div>
              <dt>Amount</dt>
              <dd data-numeric="">$2,075.00</dd>
            </div>
          </dl>
        </div>
      </div>
    ),
    layers: {
      ".ui-data-table__card": { width: "fixed" },
      ".ui-data-table__title": { text: "title" },
      ".ui-data-table__pairs > div:first-child > dt": { text: "first name" },
      ".ui-data-table__pairs > div:first-child > dd": { text: "first value" },
      ".ui-data-table__pairs > div:last-child > dt": { text: "second name" },
      ".ui-data-table__pairs > div:last-child > dd": { text: "second value" },
    },
  },
  {
    component: "DataTable",
    code: "<DataTable columns={columns} data={rows} searchable selectable pageSize={3} actions={actions} />",
    root: ".ui-data-table",
    variants: {
      form: ["table", "cards"],
      choosing: yesOrNo,
      loading: yesOrNo,
    },
    omit: ({ choosing, loading }) => choosing === "true" && loading === "true",
    restsAfter: 900,
    // The bar takes no room of its own, which a row cannot say by a margin below nothing.
    sheet: `${edges}
      [data-cell] .ui-data-table__bar {
        position: absolute !important;
        inset: 0 0 auto 0 !important;
        margin: 0 !important;
      }
      /* The same places, said without a margin that takes the room, which the field would get. */
      [data-cell] .ui-data-table__tools {
        justify-content: space-between;
      }
      [data-cell] .ui-data-table__views {
        margin-inline-start: 0 !important;
      }`,
    recognise: (element) => ({
      form: element.getAttribute("data-form") ?? "table",
      choosing: String(element.hasAttribute("data-choosing")),
    }),
    render: ({ form, choosing, loading }) => (
      <div style={{ width: form === "cards" ? 360 : 640 }}>
        <DataTable
          columns={columns}
          data={bills}
          searchable
          selectable
          pageSize={3}
          loading={loading === "true"}
          defaultSort={{ id: "vendor", desc: false }}
          selected={choosing === "true" ? ["2"] : []}
          actions={() => <Button tone="ghost">Archive</Button>}
        />
      </div>
    ),
    layers: {
      ".ui-data-table": { width: "fixed" },
      ".ui-data-table__cards, .ui-table__body": {
        name: "rows",
        slot: "rows",
      },
      ".ui-table__header .ui-table__head.ui-data-table__box": part,
      // A table of its own, the pages of this table and what the bar says: an instance would bring others.
      ".ui-data-table__table, .ui-data-table__foot > .ui-pagination, .ui-segmented, .ui-data-table__bar > .ui-action-bar":
        part,
      "colgroup, .ui-pagination__wish, .ui-selection-indicator": { skip: true },
      ".ui-pagination__row > .ui-pagination__slot": { width: "fixed" },
      "[data-skeleton] .ui-data-table__card": part,
      "[data-skeleton] .ui-table__cell": part,
      ".ui-skeleton": { width: "fixed" },
      ".ui-data-table__tools": { unseen: true },
      // An instance would end in a sign that the empty field does not show.
      ".ui-data-table__tools > .ui-search-field": {
        inPlace: true,
        width: "fixed",
      },
      ".ui-data-table__views": { unseen: true },
    },
  },
);
