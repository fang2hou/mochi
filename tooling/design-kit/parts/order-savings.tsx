import { Gift, Star } from "lucide-react";
import { Icon } from "../../../registry/ui/icon";
import {
  OrderSaving,
  OrderSavings,
  PointsAmount,
} from "../../../registry/ui/order-savings";
import { describePart, yesOrNo } from "../description";

const ignore = () => undefined;

export default describePart(
  {
    component: "PointsAmount",
    code: "<PointsAmount value={points} onValueChange={setPoints} left={left} balance={balance} />",
    root: ".ui-points-amount",
    variants: {},
    // As wide as a slider of its own, so the thumb of the instance stands where it does here.
    width: 280,
    about: "How many points to use: typed, dragged or all at once.",
    render: () => (
      <PointsAmount
        value={750}
        onValueChange={ignore}
        left={1500}
        balance={1800}
        worth={1}
        step={100}
        unit="points"
        allLabel="Use max points"
      />
    ),
    layers: {
      ".ui-points-amount": { width: "fixed" },
      ".ui-slider__fill": { width: "fixed" },
    },
  },
  {
    component: "OrderSaving",
    code: "<OrderSaving mark={mark} name={name} note={note} off={off} left={left} used={used} onUsedChange={setUsed} />",
    root: ".ui-order-saving",
    variants: {
      used: yesOrNo,
      state: ["rest", "hover", "pressed", "disabled"],
    },
    width: 440,
    target: ".ui-order-saving__head",
    marks: ({ state }): Record<string, string> =>
      state === "pressed" ? { "data-held": "" } : {},
    recognise: (element) => ({
      used: String(element.hasAttribute("data-used")),
    }),
    render: ({ used, state }) => (
      <OrderSavings total={4800} left={3600} currency="USD" locale="en">
        <OrderSaving
          mark={<Icon icon={Gift} size={20} />}
          name="Gift card"
          note="$12.00 on the card"
          off={used === "true" ? 1200 : 0}
          left={3600}
          used={used === "true"}
          onUsedChange={ignore}
          disabled={state === "disabled"}
        />
      </OrderSavings>
    ),
    layers: {
      ".ui-order-saving": { width: "fixed", height: "fixed" },
      ".ui-order-saving__name": { text: "name" },
      ".ui-order-saving__note": { text: "note", shown: "note" },
      ".ui-order-saving__mark .ui-icon": { name: "mark", swap: "mark" },
      ".ui-order-saving__off": { text: "taken off" },
      ".ui-order-saving__left": { text: "left" },
    },
  },
  {
    component: "OrderSavings",
    code: '<OrderSavings total={total} left={left} currency="{currency}">…</OrderSavings>',
    root: ".ui-order-savings",
    variants: {},
    width: 440,
    restsAfter: 800,
    // Said as a least height too: a layer takes the line of its text style.
    sheet: `
      [data-cell] .ui-order-savings__line {
        min-height: var(--leading-title);
        align-items: center !important;
      }`,
    about:
      "What lowers the sum of an order, one row after another, between the total and what is left to pay.",
    render: () => (
      <OrderSavings total={4800} left={3100} currency="USD" locale="en">
        <OrderSaving
          mark={<Icon icon={Gift} size={20} />}
          name="Gift card"
          note="$12.00 on the card"
          off={1200}
          left={3600}
          used
          onUsedChange={ignore}
        />
        <OrderSaving
          mark={<Icon icon={Star} size={20} />}
          name="Points"
          note="1,800 points"
          off={500}
          left={3100}
          used
          onUsedChange={ignore}
        />
      </OrderSavings>
    ),
    layers: {
      ".ui-order-savings": { width: "fixed" },
      ".ui-order-savings__total": { text: "total" },
      ".ui-order-savings__pay": { text: "left to pay" },
      ".ui-order-savings__rows": { name: "rows", slot: "children" },
      ".ui-order-saving": { height: "fixed" },
    },
  },
);
