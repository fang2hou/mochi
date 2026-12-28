import { NotebookPen } from "lucide-react";
import { Icon } from "../../../registry/ui/icon";
import { OrderSummary } from "../../../registry/ui/order-summary";
import { describePart, yesOrNo } from "../description";

const picture = <Icon icon={NotebookPen} size={20} />;

const items = [
  {
    id: "1",
    name: "Desk lamp",
    note: "Sage green",
    picture,
    amount: "$42.00",
  },
  { id: "2", name: "Notebook", note: "Two of them", amount: "$14.00" },
];

export default describePart(
  {
    component: "OrderItem",
    code: "<OrderSummary items={items} total={total} />",
    root: ".ui-order-summary__items > li",
    variants: {},
    width: 360,
    render: () => <OrderSummary items={[items[0]!]} total="$42.00" />,
    layers: {
      ".ui-order-summary__picture": { name: "picture", shown: "picture" },
      ".ui-order-summary__lines > strong": { text: "name" },
      ".ui-order-summary__note": { text: "note", shown: "note" },
      ".ui-order-summary__amount": { text: "amount" },
    },
  },
  {
    component: "OrderSummary",
    code: "<OrderSummary items={items} parts={parts} total={total} />",
    root: ".ui-order-summary",
    variants: { changed: yesOrNo },
    width: 360,
    render: ({ changed }) => (
      <OrderSummary
        items={items}
        parts={[
          ["Shipping", "$4.00"],
          ["Member discount", "−$6.00"],
        ]}
        total={changed === "true" ? "$54.00" : "$60.00"}
        before={changed === "true" ? "$60.00" : undefined}
        note="You earn 54 points"
      />
    ),
    layers: {
      ".ui-order-summary__items": { slot: "items" },
      ".ui-order-summary__parts": { name: "parts" },
      ".ui-order-summary__total dd > .ui-text-morph": { text: "total" },
      ".ui-order-summary__before": { text: "before" },
      "p.ui-order-summary__note": { text: "footnote", shown: "footnote" },
    },
  },
);
