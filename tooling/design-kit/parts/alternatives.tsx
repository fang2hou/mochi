import { Alternatives } from "../../../registry/ui/alternatives";
import { describePart, yesOrNo } from "../description";

const items = [
  {
    value: "morning",
    label: "08:14 train",
    note: "Arrives 10:52",
    reason: "Leaves room before the meeting",
    recommended: true,
  },
  {
    value: "later",
    label: "09:02 train",
    note: "Arrives 11:40",
    differences: ["+48 min"],
  },
  { value: "bus", label: "07:30 coach", gone: "Sold out" },
];

export default describePart(
  {
    component: "Alternative",
    code: '<Alternatives label="Trains" items={items} />',
    root: ".ui-alternatives__item",
    variants: {
      chosen: yesOrNo,
      state: ["rest", "hover", "pressed", "focus", "gone"],
    },
    omit: ({ chosen, state }) => chosen === "true" && state === "gone",
    width: 340,
    restsAfter: 900,
    sheet: `
    [data-cell] .ui-alternatives__item:not([data-lone]) {
      position: relative;
      display: flex !important;
      flex-direction: column;
      padding-inline-end: calc(var(--space-6) + var(--space-4) + 16px) !important;
    }
    [data-cell] .ui-alternatives__check {
      position: absolute;
      inset-block: 0;
      margin-block: auto;
      inset-inline-end: var(--space-6);
      width: 16px;
      height: 16px;
    }`,
    isOnDesk: () => true,
    recognise: (element) => ({
      chosen: String(element.matches("[data-checked]")),
      state: element.hasAttribute("data-gone") ? "gone" : "rest",
    }),
    render: ({ chosen, state }) => (
      <Alternatives
        label="Trains"
        value={chosen === "true" ? "morning" : null}
        items={[
          {
            ...items[0]!,
            differences: ["+48 min"],
            gone: state === "gone" ? "Sold out" : undefined,
          },
        ]}
      />
    ),
    layers: {
      ".ui-alternatives__item": { width: "fixed" },
      ".ui-alternatives__label": { text: "label" },
      ".ui-alternatives__note": { text: "note", shown: "note" },
      ".ui-alternatives__reason > span > span": { text: "reason" },
      ".ui-alternatives__reason": { shown: "show reason" },
      ".ui-alternatives__differences": { shown: "differences" },
      ".ui-alternatives__differences > :first-child": { text: "difference" },
      ".ui-alternatives__badge": { shown: "badge" },
    },
  },
  {
    component: "Alternatives",
    code: '<Alternatives label="Trains" items={items} />',
    root: ".ui-alternatives",
    variants: {},
    width: 340,
    isOnDesk: () => true,
    sheet: `
    [data-cell] .ui-alternatives { flex-direction: column; flex-wrap: nowrap; }
    [data-cell] .ui-alternatives__item { flex: none; }`,
    render: () => (
      <Alternatives label="Trains" items={items} defaultValue="morning" />
    ),
    layers: {
      ".ui-alternatives": { slot: "items" },
    },
  },
);
