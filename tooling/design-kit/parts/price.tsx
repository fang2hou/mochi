import { Price } from "../../../registry/ui/price";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "Price",
  code: '<Price amount={68} currency="USD" size="{size}" />',
  root: ".ui-price:not(.ui-order-summary__sum)",
  variants: { size: ["regular", "small", "large"], reduced: yesOrNo },
  render: ({ size, reduced }) => (
    <Price
      size={size as "small" | "regular" | "large"}
      amount="$68"
      before={reduced === "true" ? "$85" : undefined}
      per="per month"
    />
  ),
  layers: {
    ".ui-price__amount": { text: "amount" },
    ".ui-price > .ui-price__word": { text: "per", shown: "per" },
    ".ui-price__earlier s": { text: "before" },
  },
});
