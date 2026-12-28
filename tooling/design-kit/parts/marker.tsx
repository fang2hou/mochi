import { Clock } from "lucide-react";
import { Marker } from "../../../registry/ui/marker";
import type { StateTone } from "../../../registry/ui/state-sign";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "Marker",
  code: '<Marker{line ? " line" : ""} icon={icon}>{children}</Marker>',
  root: ".ui-marker",
  variants: {
    line: yesOrNo,
    tone: ["none", "info", "success", "warning", "danger"],
  },
  width: 400,
  recognise: (element) => ({
    line: String(element.matches(".ui-marker--line")),
    tone:
      element.querySelector(".ui-state-sign")?.getAttribute("data-tone") ??
      "none",
  }),
  render: ({ line, tone }) => (
    <Marker
      line={line === "true"}
      {...(tone === "none" ? { icon: Clock } : { tone: tone as StateTone })}
    >
      Meeting moved to Friday
    </Marker>
  ),
  layers: {
    ".ui-marker": { width: "fixed" },
    ".ui-marker__leading > .ui-icon": { name: "icon", swap: "icon" },
    ".ui-marker__text > span": { text: "children" },
  },
});
