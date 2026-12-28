import { Comparison } from "../../../registry/ui/comparison";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "Comparison",
  code: '<Comparison label="Desks" items={items} rows={rows} />',
  root: ".ui-comparison",
  variants: { current: yesOrNo },
  width: 440,
  render: ({ current }) => (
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
  },
});
