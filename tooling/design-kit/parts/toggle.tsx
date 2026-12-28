import { Star } from "lucide-react";
import { Icon } from "../../../registry/ui/icon";
import {
  Toggle,
  type ToggleSize,
  type ToggleTone,
} from "../../../registry/ui/toggle";
import { describePart, pressStates, yesOrNo } from "../description";

export default describePart({
  component: "Toggle",
  code: '<Toggle tone="{tone}" size="{size}"{pressed ? " pressed" : ""}>{children}</Toggle>',
  root: ".ui-toggle",
  variants: {
    tone: ["outline", "quiet", "plain"] satisfies readonly ToggleTone[],
    size: [
      "regular",
      "small",
      "compact",
      "tiny",
    ] satisfies readonly ToggleSize[],
    pressed: yesOrNo,
    iconOnly: yesOrNo,
    state: pressStates,
  },
  // The states of the smaller sizes are those of the regular one.
  omit: ({ size, state }) =>
    size !== "regular" && state !== "rest" && state !== "disabled",
  rows: ["size", "tone", "iconOnly"],
  recognise: (element) => ({
    pressed: String(element.matches("[data-pressed]")),
    iconOnly: String(element.matches(".ui-toggle--icon")),
  }),
  render: ({ tone, size, pressed, iconOnly, state }) => {
    const look = {
      tone: tone as ToggleTone,
      size: size as ToggleSize,
      pressed: pressed === "true",
      disabled: state === "disabled",
    };
    const icon = <Icon icon={Star} size={size === "tiny" ? 14 : 16} />;
    return iconOnly === "true" ? (
      <Toggle label="Favorite" {...look}>
        {icon}
      </Toggle>
    ) : (
      <Toggle leading={icon} count={4} {...look}>
        Favorite
      </Toggle>
    );
  },
  layers: {
    ".ui-toggle__label": { text: "children" },
    ".ui-toggle__count": { text: "count", shown: "count" },
    ".ui-toggle:not(.ui-toggle--icon) > .ui-icon": { shown: "leading" },
    ".ui-toggle--icon > .ui-icon": { name: "icon", swap: "leading icon" },
  },
});
