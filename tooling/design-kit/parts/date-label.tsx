import { DateLabel, WeekdayBadge } from "../../../registry/ui/date-label";
import { describePart } from "../description";

const sizes = ["regular", "small"] as const;
type Size = (typeof sizes)[number];

// Noon, so that no time zone moves the day.
const friday = new Date(2027, 2, 12, 12).getTime();

const sizeOf = (element: Element) =>
  element.querySelector(".ui-weekday-badge--small") === null &&
  !element.matches(".ui-weekday-badge--small")
    ? "regular"
    : "small";

export default describePart(
  {
    component: "WeekdayBadge",
    code: "<WeekdayBadge weekday={weekday} size={size} />",
    root: ".ui-weekday-badge",
    variants: { size: sizes },
    recognise: (element) => ({ size: sizeOf(element) }),
    // Its letters are centred by the grid, which the file says in the text.
    sheet: "[data-cell] .ui-weekday-badge { text-align: center; }",
    render: ({ size }) => (
      <WeekdayBadge weekday={5} size={size as Size} locale="en-US" />
    ),
    layers: {
      ".ui-weekday-badge": { width: "fixed", height: "fixed", text: "weekday" },
    },
  },
  {
    component: "DateLabel",
    code: "<DateLabel at={at} size={size} />",
    root: ".ui-date-label",
    variants: { size: sizes },
    recognise: (element) => ({ size: sizeOf(element) }),
    render: ({ size }) => (
      <DateLabel at={friday} size={size as Size} locale="en-US" />
    ),
    layers: { ".ui-date-label__date": { text: "date" } },
  },
);
