import { Tag } from "lucide-react";
import { Chip, type ChipTone } from "../../../registry/ui/chip";
import { Icon } from "../../../registry/ui/icon";
import { describePart } from "../description";

export default describePart({
  component: "Chip",
  code: "<Chip tone={tone}>{children}</Chip>",
  root: ".ui-chip",
  variants: {
    tone: [
      "neutral",
      "quiet",
      "accent",
      "danger",
      "warning",
      "success",
      "ai",
      "white",
    ] satisfies readonly ChipTone[],
  },
  isOnDesk: ({ tone }) => tone === "white",
  render: ({ tone }) => (
    <Chip
      tone={tone as ChipTone}
      leading={<Icon icon={Tag} size={14} />}
      trailing={<Icon icon={Tag} size={14} />}
    >
      Contracts
    </Chip>
  ),
  layers: {
    ".ui-shortened": { text: "children" },
    ".ui-icon:first-child": { shown: "leading" },
    ".ui-icon:last-child": { shown: "trailing" },
  },
});
