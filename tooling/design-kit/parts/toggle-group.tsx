import { Bold, Italic, Underline } from "lucide-react";
import { Icon } from "../../../registry/ui/icon";
import { Toggle } from "../../../registry/ui/toggle";
import { ToggleGroup } from "../../../registry/ui/toggle-group";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "ToggleGroup",
  code: '<ToggleGroup label="{label}"{joined ? " joined" : ""}>…</ToggleGroup>',
  root: ".ui-toggle-group",
  variants: { joined: yesOrNo },
  about:
    "Several toggles that belong together, apart on their own or joined on one ground.",
  recognise: (element) => ({
    joined: String(element.matches(".ui-toggle-group--joined")),
  }),
  render: ({ joined }) => (
    <ToggleGroup label="Format" joined={joined === "true"} value={["bold"]}>
      {(
        [
          ["bold", "Bold", Bold],
          ["italic", "Italic", Italic],
          ["underline", "Underline", Underline],
        ] as const
      ).map(([value, name, icon]) => (
        <Toggle key={value} value={value} label={name}>
          <Icon icon={icon} />
        </Toggle>
      ))}
    </ToggleGroup>
  ),
  layers: {
    ".ui-toggle-group": { slot: "children" },
    ".ui-toggle-group--joined > .ui-toggle": { inPlace: true },
  },
});
