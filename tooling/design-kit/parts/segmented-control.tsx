import { CalendarDays, CalendarRange, Inbox, Sun } from "lucide-react";
import { SegmentedControl } from "../../../registry/ui/segmented-control";
import type { SegmentShortening } from "../../../registry/ui/segment-forms";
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
      selected: String(element.matches("[data-checked], [data-active]")),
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
      ".ui-segmented__item:is([data-checked], [data-active])": {
        groundOf: ".ui-selection-indicator",
      },
      ".ui-bold-room": { text: "label", shown: "label" },
      ".ui-segmented__count": { text: "count", shown: "count" },
      ".ui-icon": { name: "icon", shown: "icon" },
    },
  },
  {
    component: "SegmentedControl",
    code: '<SegmentedControl label="…" size={size}{fill ? " fill" : ""} shorten={shorten} options={[…]} value={value} onValueChange={setValue} />',
    root: ".ui-segmented",
    variants: {
      size: sizes,
      fill: yesOrNo,
      shorten: [
        "never",
        "others",
        "all",
      ] satisfies readonly SegmentShortening[],
      state: ["rest", "disabled"],
    },
    omit: ({ fill, shorten, state }) =>
      [fill === "true", shorten !== "never", state === "disabled"].filter(
        Boolean,
      ).length > 1,
    rows: ["size"],
    restsAfter: 800,
    width: 360,
    about:
      "Two to five views of the same thing, one of them chosen. Its options fill it evenly: give it the width that the longest name asks for, or the width of its place.",
    render: ({ size, fill, shorten, state }) => (
      <SegmentedControl
        label="Period"
        size={size as Size}
        fill={fill === "true"}
        shorten={shorten as SegmentShortening}
        disabled={state === "disabled"}
        value="week"
        onValueChange={ignore}
        options={
          shorten === "never"
            ? [
                { value: "day", label: "Day" },
                { value: "week", label: "Week" },
                { value: "month", label: "Month" },
              ]
            : [
                { value: "day", label: "Day", short: Sun },
                { value: "week", label: "Week", short: CalendarRange },
                { value: "month", label: "Month", short: CalendarDays },
              ]
        }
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
      ".ui-segmented:has(> [data-shorten])": { width: "hug" },
      "[data-shorten]": { width: "hug" },
      "[data-shorten] > .ui-segmented__item": { width: "fixed" },
      ".ui-selection-indicator": { skip: true },
    },
  },
);
