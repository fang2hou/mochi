import { DatePicker } from "../../../registry/ui/date-picker";
import { describePart, yesOrNo } from "../description";

const ignore = () => undefined;

export default describePart({
  component: "DatePicker",
  code: '<DatePicker label="{label}" value={value} onValueChange={setValue} />',
  root: ".ui-date-trigger",
  variants: {
    filled: yesOrNo,
    state: ["rest", "hover", "open", "focus", "disabled"],
  },
  marks: ({ state }): Record<string, string> =>
    state === "open" ? { "data-popup-open": "" } : {},
  width: 200,
  about: "A field that opens a Calendar.",
  render: ({ filled, state }) => (
    <DatePicker
      label="Due date"
      value={filled === "true" ? "2027-03-12" : ""}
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
