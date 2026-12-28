import {
  TransitCard,
  TransitTopUp,
  TransitTrips,
} from "../../../registry/ui/transit-card";
import { describePart } from "../description";

const ignore = () => undefined;
const day = Date.UTC(2027, 0, 20, 8, 30);

export default describePart(
  {
    component: "TransitCard",
    code: '<TransitCard balance={24.5} currency="USD" trip={{ from: "…", to: "…" }} />',
    root: ".ui-transit-card",
    variants: { trip: ["resting", "riding", "there"] },
    width: 280,
    restsAfter: 900,
    sheet: `
    [data-cell] * { transition: none !important; }
    [data-cell] .ui-card-face__side { box-shadow: var(--shadow-floating) !important; }
    [data-cell] .ui-card-face[data-size="mini"] .ui-card-face__side { box-shadow: none !important; }
    [data-cell] .ui-transit-card__head { font-size: var(--text-label) !important; line-height: var(--leading-label) !important; }
    [data-cell] .ui-transit-card__label { font-size: var(--text-tiny) !important; line-height: var(--leading-tiny) !important; }
    [data-cell] .ui-transit-card__amount { font-size: var(--text-figure) !important; line-height: var(--leading-figure) !important; }
    [data-cell] .ui-transit-card__station { font-size: var(--text-tiny) !important; line-height: var(--leading-tiny) !important; }`,
    recognise: (element) => ({
      trip: element.getAttribute("data-state") ?? "resting",
    }),
    render: ({ trip }) => (
      <TransitCard
        balance={24.5}
        currency="USD"
        locale="en-US"
        trip={
          trip === "resting"
            ? undefined
            : {
                from: "Harbor Street",
                to: trip === "there" ? "Mill Lane" : undefined,
              }
        }
      />
    ),
    layers: {
      ".ui-transit-card__name": { text: "name" },
      ".ui-transit-card__label": { text: "label" },
      ".ui-transit-card__amount": { text: "balance" },
      ".ui-transit-card__station[data-stop='from'] > *": { text: "from" },
      ".ui-transit-card__station[data-stop='to'] > *": { text: "to" },
      ".ui-transit-card__rider": {
        name: "rider",
        drawing: true,
        width: "fixed",
        height: "fixed",
      },
    },
  },
  {
    component: "TransitTrips",
    code: '<TransitTrips currency="USD" entries={entries} />',
    root: ".ui-transit-trips",
    variants: {},
    width: 360,
    isOnDesk: () => true,
    render: () => (
      <TransitTrips
        currency="USD"
        locale="en-US"
        entries={[
          {
            id: "1",
            kind: "ride",
            from: "Harbor Street",
            to: "Mill Lane",
            at: day,
            amount: -2.4,
          },
          { id: "2", kind: "top-up", at: day - 86_400_000, amount: 20 },
          {
            id: "3",
            kind: "shop",
            from: "Station kiosk",
            at: day - 172_800_000,
            amount: -3.1,
          },
        ]}
      />
    ),
    layers: {
      ".ui-transit-trips": { slot: "children" },
      ".ui-list__item": { inPlace: true },
    },
  },
  {
    component: "TransitTopUp",
    code: '<TransitTopUp sums={[5, 10, 20]} value={10} onValueChange={setValue} balance={24.5} currency="USD" />',
    root: ".ui-transit-top-up",
    variants: {},
    width: 360,
    sheet: "[data-cell] .ui-amount-choice__sum { text-align: center; }",
    render: () => (
      <TransitTopUp
        sums={[5, 10, 20, 50]}
        value={10}
        onValueChange={ignore}
        balance={24.5}
        most={60}
        currency="USD"
        locale="en-US"
      />
    ),
    layers: { ".ui-transit-top-up__after strong > *": { text: "after" } },
  },
);
