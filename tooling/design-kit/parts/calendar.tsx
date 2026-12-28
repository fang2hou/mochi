import { Calendar } from "../../../registry/ui/calendar";
import { describePart, pressStates } from "../description";

const ignore = () => undefined;

// A month that is past, so that no build marks a day as today by itself. Its first day is a Monday.
const month = "2026-06";

export default describePart(
  {
    component: "CalendarDay",
    code: "<Calendar value={value} onChange={setValue} />",
    root: ".ui-calendar__day",
    variants: {
      kind: ["default", "chosen", "today", "off"],
      state: pressStates,
    },
    target: ".ui-calendar__day[data-day='1']",
    marks: ({ kind }): Record<string, string> =>
      kind === "today"
        ? { "aria-current": "date" }
        : kind === "off"
          ? { "data-red": "" }
          : {},
    recognise: (element) => ({
      kind:
        element.getAttribute("aria-pressed") === "true"
          ? "chosen"
          : element.hasAttribute("aria-current")
            ? "today"
            : element.hasAttribute("data-red")
              ? "off"
              : "default",
    }),
    render: ({ kind, state }) => (
      <Calendar
        value={kind === "chosen" ? `${month}-01` : `${month}-15`}
        min={state === "disabled" ? `${month}-10` : undefined}
        onChange={ignore}
        locale="en-US"
      />
    ),
    layers: {
      ".ui-calendar__day": { width: "fixed", height: "fixed", text: "day" },
    },
  },
  {
    component: "Calendar",
    code: "<Calendar value={value} onChange={setValue} />",
    root: ".ui-calendar",
    variants: {},
    about: "A month to pick a day from.",
    sheet:
      "[data-cell] .ui-calendar__weekday { display: block !important; text-align: center; }",
    render: () => (
      <Calendar value={`${month}-17`} onChange={ignore} locale="en-US" />
    ),
    layers: {
      ".ui-calendar__title": { text: "month" },
      ".ui-calendar__days": {
        name: "days",
        slot: "days",
        height: "fixed",
      },
      ".ui-calendar__day": { width: "fixed" },
      ".ui-calendar__weekday": { width: "fixed" },
    },
  },
);
