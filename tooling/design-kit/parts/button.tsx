import { Plus } from "lucide-react";
import {
  Button,
  type ButtonSize,
  type ButtonTone,
  IconButton,
  type IconButtonTone,
} from "../../../registry/ui/button";
import { Icon } from "../../../registry/ui/icon";
import { describePart, pressStates } from "../description";

const sizes = ["regular", "small", "compact", "tiny"] as const;
const iconSizes = { regular: 16, small: 16, compact: 16, tiny: 14 } as const;

export default describePart(
  {
    component: "Button",
    code: "<Button tone={tone} size={size}>{children}</Button>",
    root: ".ui-button:not(.ui-suggestion)",
    variants: {
      tone: [
        "primary",
        "secondary",
        "ghost",
        "quiet",
        "plain",
        "surface",
        "ai",
        "danger",
        "danger-soft",
        "danger-tint",
        "warning",
        "warning-soft",
      ] satisfies readonly ButtonTone[],
      size: sizes,
      state: pressStates,
    },
    rows: ["size", "tone"],
    isOnDesk: ({ tone }) => tone === "surface",
    render: ({ tone, size, state }) => {
      const icon = <Icon icon={Plus} size={iconSizes[size as ButtonSize]} />;
      return (
        <Button
          tone={tone as ButtonTone}
          size={size as ButtonSize}
          disabled={state === "disabled"}
          leading={icon}
          trailing={icon}
        >
          Create invoice
        </Button>
      );
    },
    layers: {
      ".ui-shortened": { text: "children" },
      ".ui-icon:first-child": { shown: "leading" },
      ".ui-icon:last-child": { shown: "trailing" },
    },
  },
  {
    component: "IconButton",
    code: '<IconButton label="…" tone={tone} size={size}><Icon icon={…} /></IconButton>',
    root: ".ui-icon-button",
    variants: {
      tone: [
        "quiet",
        "plain",
        "ghost",
        "secondary",
        "primary",
        "danger",
        "success",
      ] satisfies readonly IconButtonTone[],
      size: sizes,
      state: [...pressStates, "chosen"],
    },
    rows: ["size", "tone"],
    render: ({ tone, size, state }) => (
      <IconButton
        label="Add"
        tone={tone as IconButtonTone}
        size={size as ButtonSize}
        disabled={state === "disabled"}
        aria-pressed={state === "chosen" ? true : undefined}
        tooltip={false}
      >
        <Icon icon={Plus} size={iconSizes[size as ButtonSize]} />
      </IconButton>
    ),
    layers: { ".ui-icon": { name: "icon", swap: "children" } },
  },
);
