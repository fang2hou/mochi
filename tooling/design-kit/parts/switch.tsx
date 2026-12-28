import { Switch } from "../../../registry/ui/switch";
import { describePart, pressStates, yesOrNo } from "../description";

export default describePart({
  component: "Switch",
  code: '<Switch label="…" size={size}{checked ? " checked" : ""} />',
  root: ".ui-switch",
  keepsSize: true,
  variants: {
    size: ["regular", "small"],
    checked: yesOrNo,
    state: pressStates,
  },
  render: ({ size, checked, state }) => (
    <Switch
      label="Reminders"
      size={size as "regular" | "small"}
      checked={checked === "true"}
      disabled={state === "disabled"}
    />
  ),
});
