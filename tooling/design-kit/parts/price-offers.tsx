import { PriceOffers } from "../../../registry/ui/price-offers";
import { describePart, yesOrNo } from "../description";

const write = (amount: number) => (amount < 0 ? `−$${-amount}` : `$${amount}`);

const offers = [
  {
    value: "lamp",
    shop: "Lantern Home",
    price: 42,
    parts: [{ label: "Shipping", amount: 4 }],
    note: "Arrives tomorrow",
  },
  {
    value: "market",
    shop: "Market Hall",
    price: 39,
    parts: [{ label: "Shipping", amount: 9 }],
    note: "Arrives Friday",
  },
  {
    value: "corner",
    shop: "Corner Goods",
    price: 45,
    gone: "Sold out",
  },
];

const stateOf = (element: Element) =>
  element.hasAttribute("data-gone") ? "gone" : "rest";

export default describePart(
  {
    component: "PriceOffer",
    code: '<PriceOffers label="…" offers={offers} format={format} />',
    root: ".ui-price-offers__item",
    variants: {
      chosen: yesOrNo,
      state: ["rest", "hover", "pressed", "focus", "gone"],
    },
    omit: ({ chosen, state }) => chosen === "true" && state === "gone",
    width: 360,
    isOnDesk: () => true,
    sheet:
      "[data-cell] .ui-price-offers__item[data-gone] .ui-price-offers__more { flex-direction: column; }",
    recognise: (element) => ({
      chosen: String(element.matches("[data-checked]")),
      state: stateOf(element),
    }),
    render: ({ chosen, state }) => (
      <PriceOffers
        label="Desk lamp"
        format={write}
        value={chosen === "true" ? "lamp" : ""}
        offers={[
          state === "gone" ? { ...offers[0]!, gone: "Sold out" } : offers[0]!,
        ]}
      />
    ),
    layers: {
      ".ui-price-offers__item": { width: "fixed" },
      ".ui-price-offers__shop": { text: "shop" },
      ".ui-price-offers__more": { height: "hug" },
      ".ui-price-offers__more > span": { height: "hug" },
      ".ui-price-offers__parts > span": { height: "hug" },
      ".ui-badge": { shown: "badge" },
      ".ui-price-offers__parts > span:nth-child(1)": { text: "item" },
      ".ui-price-offers__parts > span:nth-child(2)": {
        text: "added",
        shown: "added",
      },
      ".ui-price-offers__more > span:last-child:not(.ui-price-offers__parts)": {
        text: "note",
        shown: "note",
      },
      ".ui-price-offers__end": { text: "total" },
    },
  },
  {
    component: "PriceOffers",
    code: '<PriceOffers label="…" offers={offers} format={format} />',
    root: ".ui-price-offers",
    variants: {},
    width: 360,
    isOnDesk: () => true,
    render: () => (
      <PriceOffers label="Desk lamp" format={write} offers={offers} />
    ),
    layers: { ".ui-price-offers": { slot: "offers" } },
  },
);
