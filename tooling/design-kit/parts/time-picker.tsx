import { TimePicker } from "../../../registry/ui/time-picker";
import { describePart, yesOrNo } from "../description";

const ignore = () => undefined;

export default describePart({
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
});
