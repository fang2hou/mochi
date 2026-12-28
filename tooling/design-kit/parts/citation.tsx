import { InlineCitation, SourceList } from "../../../registry/ui/citation";
import { describePart, pressStates } from "../description";

const sources = [
  { title: "Lease agreement", place: "Page 4", href: "#lease" },
  { title: "Supplier quote", place: "Page 1", href: "#quote" },
];

const states = pressStates.filter((each) => each !== "disabled");

export default describePart(
  {
    component: "InlineCitation",
    code: "<InlineCitation number={number} source={source} />",
    root: ".ui-inline-citation",
    variants: { state: states },
    render: () => <InlineCitation number={1} source={sources[0]!} />,
    layers: { ".ui-inline-citation": { text: "number" } },
  },
  {
    component: "SourceListItem",
    page: "citation",
    code: "<SourceList sources={sources} />",
    root: ".ui-source-list__row",
    variants: { state: ["rest", "hover", "focus"] },
    width: 320,
    // The heading comes in by the 6 px the rows reach out, and the two lines of a wide page stand in a row.
    sheet: `
    [data-cell] .ui-source-list__row { margin-inline: 0; }
    [data-cell] .ui-source-list > .ui-label { padding-inline-start: 6px; }
    [data-cell] .ui-source-list__lines { display: flex; flex-direction: row; align-items: baseline; gap: var(--space-4); }`,
    render: () => <SourceList sources={sources.slice(0, 1)} />,
    layers: {
      ".ui-source-list__row": { width: "fixed" },
      ".ui-source-list__number": { text: "number" },
      ".ui-source-list__title": { text: "title" },
      ".ui-source-list__place": { text: "place" },
    },
  },
  {
    component: "SourceList",
    code: "<SourceList sources={sources} />",
    root: ".ui-source-list",
    variants: {},
    width: 320,
    // The heading comes in by the 6 px the rows reach out, and the two lines of a wide page stand in a row.
    sheet: `
    [data-cell] .ui-source-list__row { margin-inline: 0; }
    [data-cell] .ui-source-list > .ui-label { padding-inline-start: 6px; }
    [data-cell] .ui-source-list__lines { display: flex; flex-direction: row; align-items: baseline; gap: var(--space-4); }`,
    render: () => <SourceList sources={sources} />,
    layers: {
      ".ui-source-list": { width: "fixed" },
      ".ui-source-list > .ui-label": { text: "label" },
      ".ui-source-list__items": { name: "sources", slot: "sources" },
    },
  },
);
