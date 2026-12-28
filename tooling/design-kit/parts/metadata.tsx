import {
  DescriptionList,
  InlineCounts,
  InlineMeta,
} from "../../../registry/ui/metadata";
import { describePart, yesOrNo } from "../description";

export default describePart(
  {
    component: "InlineMeta",
    code: '<InlineMeta items={["…", "…"]} />',
    root: ".ui-inline-meta",
    variants: { uniform: yesOrNo },
    recognise: (element) => ({
      uniform: String(element.matches(".ui-inline-meta--uniform")),
    }),
    render: ({ uniform }) => (
      <InlineMeta
        uniform={uniform === "true"}
        items={["Harbor Logistics", "Due Mar 20", "$2,075.00"]}
      />
    ),
    layers: {
      ".ui-inline-meta__item:nth-child(1)": { text: "first" },
      ".ui-inline-meta__item:nth-child(2)": { text: "second", shown: "second" },
      ".ui-inline-meta__item:nth-child(3)": { text: "third", shown: "third" },
    },
  },
  {
    component: "InlineCounts",
    code: '<InlineCounts items={[["…", 3]]} />',
    root: ".ui-inline-counts",
    variants: {},
    render: () => (
      <InlineCounts
        items={[
          ["Open", 12],
          ["Paid", 48],
        ]}
      />
    ),
  },
  {
    component: "DescriptionList",
    code: '<DescriptionList items={[["…", "…"]]} />',
    root: ".ui-description-list",
    variants: { layout: ["columns", "stacked"] },
    width: 280,
    render: ({ layout }) => (
      <DescriptionList
        layout={layout === "stacked" ? "stacked" : "columns"}
        items={[
          ["Vendor", "Harbor Logistics"],
          ["Due", "March 20"],
          ["Amount", "$2,075.00"],
        ]}
      />
    ),
    layers: { ".ui-description-list": { slot: "items" } },
  },
);
