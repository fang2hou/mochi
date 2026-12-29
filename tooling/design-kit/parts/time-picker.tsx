import { TimePicker } from "../../../registry/ui/time-picker";
import { describePart, yesOrNo } from "../description";

const ignore = () => undefined;
const range = { start: "09:00", end: "10:00" };
const none = { start: "", end: "" };

// A slot of the end column, which also says how long it takes. Those of the start column are drawn in their place.
const slot = ".ui-time-sheet__end .ui-time-column__slot";

// A file has no box that is scrolled: only what would be in view stands in the columns, from their first slot.
const inView = `
  [data-cell] .ui-time-column .ui-scroll-area { flex: 1; }
  [data-cell] .ui-time-column .ui-scroll-area__fade { display: none; }
  [data-cell] .ui-time-sheet__start .ui-time-column__slot:not([data-index="34"], [data-index="35"], [data-index="36"], [data-index="37"], [data-index="38"], [data-index="39"]),
  [data-cell] .ui-time-sheet__end .ui-time-column__slot:nth-of-type(n + 7) { display: none !important; }`;

export default describePart(
  {
    component: "TimePicker",
    code: '<TimePicker label="{label}" value={value} onValueChange={setValue} />',
    root: ".ui-date-trigger",
    variants: {
      filled: yesOrNo,
      state: ["rest", "hover", "open", "focus", "disabled"],
    },
    marks: ({ state }): Record<string, string> =>
      state === "open" ? { "data-popup-open": "" } : {},
    width: 160,
    about: "A field that opens the times of a day, for one of them.",
    render: ({ filled, state }) => (
      <TimePicker
        label="Start time"
        value={filled === "true" ? "09:30" : ""}
        onValueChange={ignore}
        disabled={state === "disabled"}
        locale="en-US"
      />
    ),
    layers: {
      ".ui-date-trigger": { width: "fixed" },
      ".ui-date-trigger__value[data-placeholder]": { text: "placeholder" },
      ".ui-date-trigger__value:not([data-placeholder])": { text: "value" },
      ".ui-date-trigger > .ui-icon": { name: "icon" },
    },
  },
  {
    component: "TimePickerRange",
    code: '<TimePicker mode="range" label="{label}" value={range} onValueChange={setRange} />',
    root: ".ui-time-field",
    variants: {
      filled: yesOrNo,
      asks: ["none", "start", "end"],
      state: ["rest", "hover", "disabled"],
    },
    omit: ({ asks, state }) => asks !== "none" && state !== "rest",
    width: 220,
    about:
      "A start and an end in one field. The one that is asked for has a ground, and the columns stand open below.",
    marks: ({ asks }): Record<string, string> =>
      asks === undefined || asks === "none"
        ? {}
        : { "data-popup-open": "", "data-asks": asks },
    sheet: `
  [data-asks="start"] .ui-time-field__half:first-child,
  [data-asks="end"] .ui-time-field__half:last-child { background: var(--color-accent-tint); color: var(--color-on-accent-tint); }`,
    render: ({ filled, state }) => (
      <TimePicker
        mode="range"
        label="Meeting"
        value={filled === "true" ? range : none}
        onValueChange={ignore}
        disabled={state === "disabled"}
        locale="en-US"
      />
    ),
    layers: {
      ".ui-time-field": { width: "fixed" },
      ".ui-time-field__half, .ui-time-field__to, .ui-time-field__time": {
        width: "fixed",
      },
      ".ui-time-field__half:first-child .ui-time-field__time": {
        text: "start",
      },
      ".ui-time-field__half:last-child .ui-time-field__time": { text: "end" },
      ".ui-time-field .ui-icon": { name: "icon" },
    },
  },
  {
    component: "TimeSlot",
    code: '<TimePicker mode="range" inline label="{label}" value={range} onValueChange={setRange} />',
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
      <TimePicker
        mode="range"
        inline
        label="Meeting"
        value={range}
        onValueChange={ignore}
        locale="en-US"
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
    component: "TimePickerInline",
    code: '<TimePicker mode="range" inline label="{label}" value={range} onValueChange={setRange} />',
    root: ".ui-time-sheet",
    variants: {},
    restsAfter: 300,
    sheet: inView,
    about:
      "The columns of a range, as the field opens them and as they stand open in a page.",
    render: () => (
      <TimePicker
        mode="range"
        inline
        label="Meeting"
        value={range}
        onValueChange={ignore}
        locale="en-US"
      />
    ),
    layers: {
      ".ui-time-sheet": { width: "fixed", height: "fixed" },
      ".ui-time-column .ui-scroll-area": { height: "fill" },
      ".ui-time-column .ui-scroll-area__viewport": { height: "fill" },
      ".ui-time-sheet__start .ui-time-column__name": { text: "start" },
      ".ui-time-sheet__end .ui-time-column__name": { text: "end" },
    },
  },
);
