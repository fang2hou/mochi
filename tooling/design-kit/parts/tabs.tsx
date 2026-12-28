import { Tabs, TabsList, TabsPanel, TabsTab } from "../../../registry/ui/tabs";
import { describePart, yesOrNo } from "../description";

const sizes = ["regular", "large", "compact"] as const;

export default describePart({
  component: "Tabs",
  code: '<Tabs><TabsList label="…" size={size}{fill ? " fill" : ""}>…</TabsList><TabsPanel>…</TabsPanel></Tabs>',
  root: ".ui-tabs",
  variants: { size: sizes, fill: yesOrNo },
  width: 360,
  about:
    "Two to five pages of one thing. A tab is a SegmentedOption, and what belongs to the chosen one lies in the slot below.",
  render: ({ size, fill }) => (
    <Tabs defaultValue="open">
      <TabsList
        label="Invoices"
        size={size as (typeof sizes)[number]}
        fill={fill === "true"}
      >
        <TabsTab value="open">Open</TabsTab>
        <TabsTab value="paid">Paid</TabsTab>
        <TabsTab value="drafts">Drafts</TabsTab>
      </TabsList>
      <TabsPanel value="open">Three invoices are due this week.</TabsPanel>
      <TabsPanel value="paid">Paid</TabsPanel>
      <TabsPanel value="drafts">Drafts</TabsPanel>
    </Tabs>
  ),
  layers: {
    ".ui-tabs": { width: "fixed" },
    ".ui-segmented": { name: "list", inPlace: true, width: "fixed" },
    ".ui-segmented--fill": { width: "fill" },
    ".ui-segmented__row": {
      name: "tabs",
      slot: "tabs",
      width: "fill",
      height: "fill",
    },
    ".ui-segmented__row > .ui-segmented__item": { width: "fill" },
    ".ui-selection-indicator": { skip: true },
    ".ui-tabs__panel": { name: "panel", slot: "children" },
  },
});
