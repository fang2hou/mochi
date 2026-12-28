import { Inbox } from "lucide-react";
import { SegmentedControl } from "../../../registry/ui/segmented-control";
import { describePart, yesOrNo } from "../description";

const sizes = ["regular", "large", "compact"] as const;
type Size = (typeof sizes)[number];
const ignore = () => undefined;

const sizeOf = (element: Element) =>
  sizes.find((size) => element.closest(`.ui-segmented--${size}`) !== null) ??
  "regular";

export default describePart(
  {
    component: "SegmentedOption",
    code: '{ value: "…", label: "{label}" }',
    root: ".ui-segmented__item",
    variants: {
      size: sizes,
      selected: yesOrNo,
      state: ["rest", "hover", "pressed", "focus", "disabled"],
    },
    target: ".ui-segmented__item:not(:last-child)",
    isOnDesk: () => true,
    recognise: (element) => ({
      size: sizeOf(element),
      selected: String(element.matches("[data-checked]")),
    }),
    render: ({ size, selected, state }) => (
      <SegmentedControl
        label="View"
        size={size as Size}
        widths="own"
        value={selected === "true" ? "open" : "done"}
        onValueChange={ignore}
        options={[
          {
            value: "open",
            label: "Open",
            icon: Inbox,
            count: 12,
            disabled: state === "disabled",
          },
          { value: "done", label: "Done" },
        ]}
      />
    ),
    layers: {
      ".ui-segmented__item": { width: "hug", height: "fixed" },
      ".ui-segmented__item[data-checked]": {
        groundOf: ".ui-selection-indicator",
      },
      ".ui-bold-room": { text: "label" },
      ".ui-segmented__count": { text: "count", shown: "count" },
      ".ui-icon": { name: "icon", shown: "icon" },
    },
  },
  {
    component: "SegmentedControl",
    code: '<SegmentedControl label="…" size={size} options={[…]} value={value} onValueChange={setValue} />',
    root: ".ui-segmented",
    variants: { size: sizes, state: ["rest", "disabled"] },
    about:
      "Two to five views of the same thing, one of them chosen. Its options fill it evenly: give it the width that the longest name asks for, or the width of its place.",
    render: ({ size, state }) => (
      <SegmentedControl
        label="Period"
        size={size as Size}
        disabled={state === "disabled"}
        value="week"
        onValueChange={ignore}
        options={[
          { value: "day", label: "Day" },
          { value: "week", label: "Week" },
          { value: "month", label: "Month" },
        ]}
      />
    ),
    layers: {
      ".ui-segmented": { width: "fixed" },
      ".ui-segmented__row": {
        name: "options",
        slot: "options",
        width: "fill",
        height: "fill",
      },
      ".ui-segmented__row > .ui-segmented__item": { width: "fill" },
      ".ui-selection-indicator": { skip: true },
    },
  },
);
