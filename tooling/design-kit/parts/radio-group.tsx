import { Radio, RadioGroup } from "../../../registry/ui/radio-group";
import { describePart, pressStates, yesOrNo } from "../description";

export default describePart({
  component: "Radio",
  code: '<Radio value="…" />',
  root: ".ui-radio",
  variants: { checked: yesOrNo, state: [...pressStates, "invalid"] },
  omit: ({ checked, state }) => checked === "true" && state === "invalid",
  marks: ({ state }): Record<string, string> =>
    state === "invalid" ? { "data-invalid": "" } : {},
  recognise: (element) => ({
    checked: String(element.matches("[data-checked]")),
  }),
  render: ({ checked, state }) => (
    <RadioGroup value={checked === "true" ? "a" : ""}>
      <Radio value="a" label="Weekly" disabled={state === "disabled"} />
    </RadioGroup>
  ),
});
