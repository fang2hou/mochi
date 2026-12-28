import { Comparison } from "../../../registry/ui/comparison";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "Comparison",
  code: '<Comparison label="Desks" items={items} rows={rows} />',
  root: ".ui-comparison",
  variants: { current: yesOrNo, groups: yesOrNo },
  width: 440,
  // Nothing here stands to the left of its part, so the ground of the line that opens the rest is left out and its sign
  // begins 4 px later than on the page.
  sheet: `
    [data-cell] .ui-comparison__sign {
      display: flex;
      justify-content: center;
      align-items: center;
    }
    [data-cell] .ui-comparison .ui-collapsible__trigger {
      width: 100%;
      margin-inline: 0;
      padding-inline: 0;
      gap: var(--space-2);
    }
    [data-cell] .ui-comparison .ui-collapsible__chevron,
    [data-cell] .ui-comparison .ui-collapsible__label {
      margin-inline: 0 !important;
      translate: none;
    }`,
  render: ({ current, groups }) => (
    <Comparison
      label="Desks"
      current={current === "true" ? "oak" : undefined}
      items={[
        { id: "oak", label: "Oak desk" },
        { id: "birch", label: "Birch desk" },
      ]}
      rows={[
        {
          id: "width",
          label: "Width",
          group: groups === "true" ? "Size" : undefined,
          values: { oak: "140 cm", birch: "120 cm" },
          best: "oak",
        },
        {
          id: "price",
          label: "Price",
          values: { oak: "$320", birch: "$240" },
          best: "birch",
        },
        { id: "load", label: "Load", values: { oak: "60 kg" } },
        {
          id: "drawer",
          label: "Drawer",
          group: groups === "true" ? "Comes with it" : undefined,
          values: { oak: true, birch: false },
        },
        {
          id: "warranty",
          label: "Warranty",
          values: { oak: "2 years", birch: "2 years" },
        },
      ]}
    />
  ),
  layers: {
    ".ui-comparison": { width: "fixed" },
    ".ui-comparison > .ui-collapsible": { inPlace: true },
    ".ui-comparison .ui-collapsible__trigger": { inPlace: true },
  },
});
