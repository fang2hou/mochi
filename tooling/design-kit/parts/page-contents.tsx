import { PageContents } from "../../../registry/ui/page-contents";
import { describePart } from "../description";

const items = [
  { id: "before", label: "Before you travel" },
  { id: "booking", label: "Booking" },
  { id: "hotels", label: "Hotels", level: 2 },
  { id: "receipts", label: "Receipts" },
] as const;

export default describePart({
  component: "PageContents",
  code: '<PageContents items={[{ id: "…", label: "…" }]} />',
  root: ".ui-page-contents",
  variants: { form: ["list", "line"] },
  width: 220,
  restsAfter: 600,
  // The room for the soft ground reaches out of the list and the line out of the text, which the file has no margin for.
  sheet:
    "[data-cell] h3 { position: absolute; opacity: 0; } [data-cell] .ui-page-contents .ui-page-contents__scroll, [data-cell] .ui-page-contents .ui-page-contents__view { margin-inline: 0 !important; } [data-cell] .ui-page-contents__line { margin-inline: 0 !important; } [data-cell] .ui-page-contents--line { padding-block: 0 !important; } [data-cell] .ui-page-contents--line::before { content: none !important; }",
  about:
    "The headings of a long page with the one being read marked. In a narrow window it is one line that opens the list.",
  render: ({ form }) => (
    <>
      <h3 id={`${form}-before`}>Before you travel</h3>
      <PageContents
        items={items.map((item) => ({ ...item, id: `${form}-${item.id}` }))}
        breakpoint={form === "list" ? 0 : 100_000}
      />
    </>
  ),
  layers: {
    ".ui-page-contents": { width: "fixed" },
    ".ui-page-contents__name": { text: "current" },
    ".ui-list-highlight--spare, .ui-list-highlight--hover": { skip: true },
    ".ui-list-highlight": { name: "ground of the chosen" },
  },
});
