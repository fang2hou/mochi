import { Clock } from "lucide-react";
import { Badge, type BadgeTone } from "../../../registry/ui/badge";
import { Icon } from "../../../registry/ui/icon";
import { describePart } from "../description";

export default describePart({
  component: "Badge",
  code: "<Badge tone={tone} size={size}>{children}</Badge>",
  root: ".ui-badge",
  variants: {
    tone: [
      "neutral",
      "info",
      "success",
      "warning",
      "danger",
      "ai",
    ] satisfies readonly BadgeTone[],
    size: ["regular", "row"],
    leading: ["point", "icon", "none"],
  },
  rows: ["size", "tone"],
  recognise: (element) => ({
    tone: /ui-state--(\S+)/.exec(element.className)?.[1] ?? "neutral",
    leading: element.matches(".ui-badge--pointed")
      ? "point"
      : element.querySelector(".ui-icon") === null
        ? "none"
        : "icon",
  }),
  render: ({ tone, size, leading }) => (
    <Badge
      tone={tone as BadgeTone}
      size={size as "regular" | "row"}
      leading={
        leading === "point" ? undefined : leading === "none" ? null : (
          <Icon icon={Clock} size={size === "row" ? 14 : 12} />
        )
      }
    >
      In review
    </Badge>
  ),
  layers: {
    ".ui-shortened": { text: "children" },
    ".ui-icon": { name: "icon", swap: "leading icon" },
  },
});
