import { Calendar } from "../../../registry/ui/calendar";
import { describePart, pressStates, yesOrNo } from "../description";

const ignore = () => undefined;

// A month that is past, so that no build marks a day as today by itself. Its first day is a Monday.
const month = "2026-06";

export default describePart(
  {
    component: "CalendarDay",
    code: "<Calendar value={value} onValueChange={setValue} />",
    root: ".ui-calendar__day",
    variants: {
      kind: ["default", "chosen", "today", "off", "within", "taken"],
      state: pressStates,
    },
    target: ".ui-calendar__day[data-day='1']",
    marks: ({ kind }): Record<string, string> =>
      kind === "today"
        ? { "aria-current": "date" }
        : kind === "off"
          ? { "data-red": "" }
          : {},
    omit: ({ kind, state }) =>
      state === "disabled" && (kind === "within" || kind === "taken"),
    recognise: (element) => ({
      kind: element.hasAttribute("data-within")
        ? "within"
        : element.hasAttribute("aria-disabled")
          ? "taken"
          : element.getAttribute("aria-pressed") === "true"
            ? "chosen"
            : element.hasAttribute("aria-current")
              ? "today"
              : element.hasAttribute("data-red")
                ? "off"
                : "default",
    }),
    render: ({ kind, state }) =>
      kind === "within" ? (
        <Calendar
          mode="range"
          value={{ from: "2026-05-30", to: `${month}-03` }}
          onValueChange={ignore}
          locale="en-US"
        />
      ) : (
        <Calendar
          unavailable={
            kind === "taken" ? (day) => day === `${month}-01` : undefined
          }
          value={kind === "chosen" ? `${month}-01` : `${month}-15`}
          min={state === "disabled" ? `${month}-10` : undefined}
          onValueChange={ignore}
          locale="en-US"
        />
      ),
    layers: {
      ".ui-calendar__day": { width: "fixed", height: "fixed", text: "day" },
    },
  },
  {
    component: "Calendar",
    code: "<Calendar value={value} onValueChange={setValue} />",
    root: ".ui-calendar",
    variants: {},
    about: "A month to pick a day from.",
    sheet:
      "[data-cell] .ui-calendar__weekday { display: block !important; text-align: center; }",
    render: () => (
      <Calendar value={`${month}-17`} onValueChange={ignore} locale="en-US" />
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
  {
    component: "RangeCalendar",
    code: '<Calendar mode="range" value={value} onValueChange={setValue} />',
    root: ".ui-calendar[data-mode='range']",
    variants: { priced: yesOrNo },
    width: 700,
    about: "Two months to pick a first and a last day from.",
    // The names leave the room of the buttons, which lie over them on the page.
    sheet: `
      [data-cell] .ui-calendar__weekday { display: block !important; text-align: center; }
      [data-cell] .ui-icon-button + .ui-calendar__title { margin-inline-start: 44px; padding-inline-end: 44px; }
      [data-cell] .ui-calendar__title:has(+ .ui-icon-button) { margin-inline-end: 44px; padding-inline-start: 44px; }`,
    render: ({ priced }) => (
      <Calendar
        mode="range"
        value={{ from: `${month}-17`, to: `${month}-26` }}
        onValueChange={ignore}
        dayNote={priced === "true" ? () => "$129" : undefined}
        locale="en-US"
      />
    ),
    layers: {
      ".ui-calendar__days": { name: "days", height: "fixed" },
      ".ui-calendar__day": { width: "fixed", height: "fixed" },
      "[data-noted] .ui-calendar__day": { inPlace: true },
      ".ui-calendar__weekday": { width: "fixed" },
    },
  },
);
