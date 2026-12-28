import { Checkbox } from "../../../registry/ui/checkbox";
import { describePart, pressStates, yesOrNo } from "../description";

export default describePart({
  component: "Checkbox",
  code: '<Checkbox label="…"{checked ? " checked" : ""}{indeterminate ? " indeterminate" : ""} />',
  root: ".ui-checkbox",
  variants: {
    checked: yesOrNo,
    indeterminate: yesOrNo,
    state: [...pressStates, "invalid"],
  },
  omit: ({ checked, indeterminate, state }) =>
    indeterminate === "true"
      ? checked === "true" || state === "invalid"
      : checked === "true" && state === "invalid",
  marks: ({ state }): Record<string, string> =>
    state === "invalid" ? { "data-invalid": "" } : {},
  render: ({ checked, indeterminate, state }) => (
    <Checkbox
      label="Receipts"
      checked={checked === "true"}
      indeterminate={indeterminate === "true"}
      disabled={state === "disabled"}
    />
  ),
});
