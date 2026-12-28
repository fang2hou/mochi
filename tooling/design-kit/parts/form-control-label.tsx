import { Checkbox } from "../../../registry/ui/checkbox";
import { FormControlLabel } from "../../../registry/ui/form-control-label";
import { Radio, RadioGroup } from "../../../registry/ui/radio-group";
import { Switch } from "../../../registry/ui/switch";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "FormControlLabel",
  page: "radio-group",
  code: '<FormControlLabel control={…}{card ? " card" : ""}>{children}</FormControlLabel>',
  root: ".ui-form-control-label",
  variants: {
    control: ["radio", "checkbox", "switch"],
    checked: yesOrNo,
    card: yesOrNo,
    state: ["rest", "hover", "disabled"],
  },
  rows: ["control", "card"],
  about:
    "A control with its words. All of it answers the press; a card is for a few weighty options.",
  recognise: (element) => ({
    control:
      element.querySelector(".ui-switch") !== null
        ? "switch"
        : element.querySelector(".ui-checkbox") !== null
          ? "checkbox"
          : "radio",
    checked: String(element.querySelector("[data-checked]") !== null),
    card: String(element.matches(".ui-form-control-label--card")),
    state:
      element.querySelector("[data-disabled]") === null ? "rest" : "disabled",
  }),
  render: ({ control, checked, card, state }) => {
    const isChecked = checked === "true";
    const isDisabled = state === "disabled";
    return (
      <RadioGroup value={isChecked ? "a" : ""}>
        <FormControlLabel
          card={card === "true"}
          description="Every Monday at nine"
          {...(card === "true" && { style: { width: 280 } })}
          control={
            control === "radio" ? (
              <Radio value="a" disabled={isDisabled} />
            ) : control === "checkbox" ? (
              <Checkbox checked={isChecked} disabled={isDisabled} />
            ) : (
              <Switch checked={isChecked} disabled={isDisabled} />
            )
          }
        >
          Weekly summary
        </FormControlLabel>
      </RadioGroup>
    );
  },
  layers: {
    ".ui-form-control-label__label": { text: "children" },
    ".ui-form-control-label__description": {
      text: "description",
      shown: "description",
    },
  },
});
