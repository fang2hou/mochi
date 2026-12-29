import { TimeRangePicker } from "../../../registry/ui/time-range-picker";
import { describePart, yesOrNo } from "../description";

const ignore = () => undefined;
const range = {
  start: new Date(2027, 2, 12, 9).getTime(),
  end: new Date(2027, 2, 12, 10).getTime(),
};

// A slot of the end column, which also says how long it takes. Those of the start column are drawn in their place.
const slot = ".ui-time-column--end .ui-time-column__slot";

// A file has no box that is scrolled: only what would be in view stands in the columns, from their first slot.
const inView = `
  [data-cell] .ui-time-column .ui-scroll-area { flex: 1; }
  [data-cell] .ui-time-column--start .ui-time-column__slot:not([data-index="34"], [data-index="35"], [data-index="36"], [data-index="37"], [data-index="38"], [data-index="39"]),
  [data-cell] .ui-time-column--end .ui-time-column__slot:nth-of-type(n + 7) { display: none !important; }`;

export default describePart(
  {
    component: "TimeSlot",
    code: "<TimeRangePicker value={range} onValueChange={setRange} />",
    root: ".ui-time-column__slot:has(> .ui-time-column__detail)",
    variants: {
      chosen: yesOrNo,
      state: ["rest", "hover", "pressed", "focus"],
    },
    target: `${slot}[data-index="0"]`,
    recognise: (element) => ({
      chosen: element.getAttribute("aria-selected") ?? "false",
    }),
    marks: ({ chosen }) => ({ "aria-selected": chosen ?? "false" }),
    render: () => (
      <TimeRangePicker
        value={range}
        onValueChange={ignore}
        unselected
        locale="en-US"
        style={{ height: 240 }}
      />
    ),
    sheet: `${inView}
  [data-cell] .ui-time-column__slot { align-items: center !important; }`,
    layers: {
      ".ui-time-column__slot": { width: "fixed", height: "fixed" },
      ".ui-time-column__slot > span:first-child": { text: "time" },
      ".ui-time-column__detail": { text: "length", shown: "length" },
    },
  },
  {
    component: "TimeRangePicker",
    code: "<TimeRangePicker value={range} onValueChange={setRange} />",
    root: ".ui-time-range",
    variants: {},
    restsAfter: 300,
    sheet: inView,
    about: "A start and an end, each from a column that scrolls.",
    render: () => (
      <TimeRangePicker
        value={range}
        onValueChange={ignore}
        locale="en-US"
        style={{ height: 240 }}
      />
    ),
    layers: {
      ".ui-time-range": { width: "fixed", height: "fixed" },
      ".ui-time-column .ui-scroll-area": { height: "fill" },
      ".ui-time-column .ui-scroll-area__viewport": { height: "fill" },
      ".ui-time-column--start .ui-time-column__name": { text: "start" },
      ".ui-time-column--end .ui-time-column__name": { text: "end" },
    },
  },
);
