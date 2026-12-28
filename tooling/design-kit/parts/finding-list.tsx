import { FindingList } from "../../../registry/ui/finding-list";
import { describePart, yesOrNo } from "../description";

const findings = [
  { id: "1", kind: "Wish", text: "A quiet room for calls", place: "p. 2" },
  {
    id: "2",
    kind: "Limit",
    text: "Budget stays under $4,000",
    place: "12:40",
    plays: true,
  },
  { id: "3", kind: "Open", text: "Who orders the chairs?", open: true },
];
const ignore = () => undefined;

export default describePart(
  {
    component: "Finding",
    code: '<FindingList label="Findings" findings={findings} onSelect={show} />',
    root: ".ui-finding-list__item",
    variants: {
      current: yesOrNo,
      state: ["rest", "hover", "pressed", "focus"],
      open: yesOrNo,
    },
    width: 360,
    target: ".ui-finding-list__row",
    recognise: (element) => ({
      current: String(element.querySelector("[aria-pressed='true']") !== null),
      open: String(element.querySelector("[data-open]") !== null),
    }),
    sheet:
      "[data-cell] .ui-finding-list__kind { min-width: 40px; white-space: nowrap; }",
    render: ({ current, open }) => (
      <FindingList
        label="Findings"
        findings={[{ ...findings[1]!, open: open === "true" }]}
        current={current === "true" ? "2" : ""}
        onSelect={ignore}
      />
    ),
    layers: {
      ".ui-finding-list__item": { width: "fixed" },
      ".ui-finding-list__kind": { text: "kind", shown: "show kind" },
      ".ui-finding-list__text": { text: "text" },
      ".ui-finding-list__place": { shown: "show place", text: "place" },
      ".ui-finding-list__place > .ui-icon": { shown: "plays" },
    },
  },
  {
    component: "FindingList",
    code: '<FindingList label="Findings" findings={findings} onSelect={show} />',
    root: ".ui-finding-list",
    variants: {},
    width: 360,
    sheet:
      "[data-cell] .ui-finding-list__kind { min-width: 40px; white-space: nowrap; }",
    render: () => (
      <FindingList
        label="Findings"
        findings={findings}
        current="2"
        onSelect={ignore}
      />
    ),
    layers: { ".ui-finding-list": { slot: "findings" } },
  },
);
